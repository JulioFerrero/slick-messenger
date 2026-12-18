import { ballUri, nameSeed } from './ball.ts';
import { initials } from './chatlist/format.ts';

type Api = {
  redux: {
    patchSlice(name: string, map: (key: string, entry: any) => any): () => void;
    refresh(): void;
    getRawState(): any;
  };
  storage: { get<T>(key: string, fallback: T): Promise<T>; set(key: string, value: unknown): Promise<boolean> };
};

const STORAGE_KEY = 'ballAvatars';
const IMAGE_KEYS = [
  'image_24',
  'image_32',
  'image_48',
  'image_72',
  'image_192',
  'image_512',
  'image_1024',
  'image_original',
];
// Pixels of Slack's avatars can't be read (no CORS), but their download size can: a flat letter picture is a few KB, a photo many times that.
const LETTER_192 = 6_000;
const PHOTO_192 = 12_000;
const LETTER_512 = 20_000;

/** Swaps the picture of people with no real photo (none, or a letter on a flat color) for Zilar's 3D ball. */
export class BallAvatars {
  private verdicts = new Map<string, boolean>();
  private seen = new Set<string>();
  private queue: Array<{ key: string; profile: any }> = [];
  private draining = false;
  private stopped = false;
  private sizes = new Map<string, (size: number) => void>();
  private observer: PerformanceObserver | undefined;
  private unpatch: (() => void) | undefined;
  private saveTimer: ReturnType<typeof setTimeout> | undefined;
  private refreshTimer: ReturnType<typeof setTimeout> | undefined;

  constructor(private api: Api) {}

  async start() {
    const stored = await this.api.storage.get<Record<string, boolean>>(STORAGE_KEY, {});
    if (this.stopped) return;
    for (const [key, ball] of Object.entries(stored)) this.verdicts.set(key, ball);
    this.observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const done = this.sizes.get(entry.name);
        if (!done) continue;
        this.sizes.delete(entry.name);
        done((entry as PerformanceResourceTiming).encodedBodySize);
      }
    });
    this.observer.observe({ type: 'resource' });
    this.unpatch = this.api.redux.patchSlice('members', (id, member) => this.map(id, member));
  }

  stop() {
    this.stopped = true;
    this.unpatch?.();
    this.observer?.disconnect();
    clearTimeout(this.saveTimer);
    clearTimeout(this.refreshTimer);
    this.sizes.clear();
    this.queue = [];
  }

  /** The ball for a member id, for components that build the avatar URL themselves. */
  uriFor(id: unknown): string | undefined {
    if (typeof id !== 'string' || !this.unpatch) return undefined;
    return this.ballFor(id, this.api.redux.getRawState()?.members?.[id]);
  }

  private map(id: string, member: any) {
    const uri = this.ballFor(id, member);
    if (!uri) return member;
    return { ...member, profile: { ...member.profile, ...Object.fromEntries(IMAGE_KEYS.map((key) => [key, uri])) } };
  }

  private ballFor(id: string, member: any): string | undefined {
    const profile = member?.profile;
    if (!profile || member.is_bot || member.is_app_user || member.deleted || id === 'USLACKBOT') return undefined;
    if (profile.is_custom_image !== false) {
      const key = `${id}:${profile.avatar_hash ?? ''}`;
      const verdict = this.verdicts.get(key);
      if (verdict === undefined) this.enqueue(key, profile);
      if (verdict !== true) return undefined;
    }
    const name = String(profile.real_name || profile.display_name || member.name || '');
    return ballUri(nameSeed(name) || id, initials(name));
  }

  private enqueue(key: string, profile: any) {
    if (this.seen.has(key) || typeof profile.image_192 !== 'string') return;
    this.seen.add(key);
    this.queue.push({ key, profile });
    void this.drain();
  }

  private async drain() {
    if (this.draining) return;
    this.draining = true;
    while (this.queue.length && !this.stopped) {
      const { key, profile } = this.queue.shift()!;
      const ball = await this.classify(profile);
      if (ball === undefined || this.stopped) continue;
      this.verdicts.set(key, ball);
      this.schedule('save');
      if (ball) this.schedule('refresh');
    }
    this.draining = false;
  }

  private async classify(profile: any): Promise<boolean | undefined> {
    const small = await this.size(profile.image_192);
    if (small === undefined) return undefined;
    if (small > PHOTO_192) return false;
    if (small >= LETTER_192) {
      if (typeof profile.image_512 !== 'string') return false;
      const big = await this.size(profile.image_512);
      if (big === undefined) return undefined;
      if (big >= LETTER_512) return false;
    }
    // Small drawings can be as light as a letter; letter pictures are generated as squares, uploads rarely are.
    return this.isSquare(profile.image_original);
  }

  private async isSquare(url: unknown): Promise<boolean | undefined> {
    if (typeof url !== 'string') return true;
    const image = new Image();
    image.src = url;
    try {
      await image.decode();
    } catch {
      return undefined;
    }
    return image.naturalWidth === image.naturalHeight;
  }

  /** Download size of a fresh copy: a cache hit reports no size, so the URL gets a marker. */
  private size(url: string): Promise<number | undefined> {
    const marked = `${url}${url.includes('?') ? '&' : '?'}msgr-ball`;
    return new Promise((resolve) => {
      const finish = (size: number | undefined) => {
        clearTimeout(timer);
        this.sizes.delete(marked);
        resolve(size || undefined);
      };
      const timer = setTimeout(() => finish(undefined), 15_000);
      this.sizes.set(marked, finish);
      const image = new Image();
      image.onerror = () => finish(undefined);
      image.src = marked;
    });
  }

  private schedule(what: 'save' | 'refresh') {
    if (what === 'save') {
      clearTimeout(this.saveTimer);
      this.saveTimer = setTimeout(
        () => void this.api.storage.set(STORAGE_KEY, Object.fromEntries(this.verdicts)),
        2_000,
      );
    } else {
      clearTimeout(this.refreshTimer);
      this.refreshTimer = setTimeout(() => this.api.redux.refresh(), 400);
    }
  }
}
