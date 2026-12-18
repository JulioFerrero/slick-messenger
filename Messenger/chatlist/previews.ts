import { type Preview, toPreview } from './format.ts';

type Api = {
  userAPI: <T = any>(method: string, params?: Record<string, string>, options?: { signal?: AbortSignal }) => Promise<T>;
  storage: { get<T>(key: string, fallback: T): Promise<T>; set(key: string, value: unknown): Promise<boolean> };
  signal: AbortSignal;
};

const STORAGE_KEY = 'previews';
const MAX_STORED = 300;

const newer = (a: string, b: string | undefined) => !b || Number(a) > Number(b);

/** Last message per conversation, from a cache, Slack's API and live events. */
export class PreviewStore {
  private map = new Map<string, Preview>();
  private listeners = new Set<() => void>();
  private version = 0;
  private saveTimer: ReturnType<typeof setTimeout> | undefined;
  private fetching = new Set<string>();
  private queue: string[] = [];
  private draining = false;

  constructor(
    private readonly api: Api,
    private readonly userName: (id: string) => string | undefined,
  ) {}

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  getVersion = () => this.version;

  get(id: string): Preview | undefined {
    return this.map.get(id);
  }

  async load() {
    const stored = await this.api.storage.get<Record<string, Preview>>(STORAGE_KEY, {});
    if (this.api.signal.aborted) return;
    for (const [id, preview] of Object.entries(stored)) if (!this.map.has(id)) this.map.set(id, preview);
    this.changed(false);
  }

  /** Takes a message if it is newer than what we have. */
  offer(channelId: string, msg: Record<string, unknown> | undefined, force = false) {
    if (!msg) return;
    const preview = toPreview(msg, this.userName);
    if (!preview) return;
    const current = this.map.get(channelId);
    if (!force && current && !newer(preview.ts, current.ts)) return;
    if (current && current.ts === preview.ts && current.text === preview.text) return;
    this.map.set(channelId, preview);
    this.changed(true);
  }

  async fetchDms() {
    let cursor = '';
    for (let page = 0; page < 5 && !this.api.signal.aborted; page++) {
      const res = await this.api.userAPI<{
        ims?: Array<{ id: string; message?: Record<string, unknown> }>;
        mpims?: Array<{ id: string; message?: Record<string, unknown> }>;
        response_metadata?: { next_cursor?: string };
      }>('client.dms', { count: '100', ...(cursor ? { cursor } : {}) }, { signal: this.api.signal });
      for (const item of [...(res.ims ?? []), ...(res.mpims ?? [])]) this.offer(item.id, item.message);
      cursor = res.response_metadata?.next_cursor ?? '';
      if (!cursor) break;
    }
  }

  /** Fetches the newest message of conversations whose latest ts we don't have yet. */
  want(ids: Array<{ id: string; latest?: string }>) {
    for (const { id, latest } of ids) {
      const current = this.map.get(id);
      if (current && (!latest || !newer(latest, current.ts))) continue;
      if (this.fetching.has(id)) continue;
      this.fetching.add(id);
      this.queue.push(id);
    }
    void this.drain();
  }

  private async drain() {
    if (this.draining) return;
    this.draining = true;
    try {
      while (this.queue.length && !this.api.signal.aborted) {
        const id = this.queue.shift()!;
        try {
          const res = await this.api.userAPI<{ messages?: Array<Record<string, unknown>> }>(
            'conversations.history',
            { channel: id, limit: '3' },
            { signal: this.api.signal },
          );
          const msg = res.messages?.find((m) => toPreview(m, this.userName));
          this.offer(id, msg);
        } catch {
          // Leave it without a preview; the next live message fills it in.
        }
        await new Promise((resolve) => setTimeout(resolve, 350));
      }
    } finally {
      this.draining = false;
    }
  }

  private changed(persist: boolean) {
    this.version++;
    for (const listener of this.listeners) listener();
    if (!persist) return;
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => void this.save(), 2000);
  }

  private async save() {
    if (this.api.signal.aborted) return;
    const entries = [...this.map.entries()].sort((a, b) => Number(b[1].ts) - Number(a[1].ts)).slice(0, MAX_STORED);
    await this.api.storage.set(STORAGE_KEY, Object.fromEntries(entries));
  }

  dispose() {
    clearTimeout(this.saveTimer);
    this.listeners.clear();
    this.queue = [];
  }
}
