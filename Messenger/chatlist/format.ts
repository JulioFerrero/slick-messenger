export type Preview = {
  ts: string;
  text: string;
  user?: string;
  botName?: string;
};

type RawMessage = {
  ts?: unknown;
  text?: unknown;
  user?: unknown;
  username?: unknown;
  subtype?: unknown;
  thread_ts?: unknown;
  bot_profile?: { name?: unknown } | null;
  files?: Array<{ name?: unknown; title?: unknown; mimetype?: unknown } | string> | null;
  attachments?: Array<{ fallback?: unknown; pretext?: unknown; title?: unknown; text?: unknown }> | null;
};

const EMOJI: Record<string, string> = {
  '+1': '👍',
  thumbsup: '👍',
  '-1': '👎',
  joy: '😂',
  rolling_on_the_floor_laughing: '🤣',
  smile: '😄',
  slightly_smiling_face: '🙂',
  sweat_smile: '😅',
  laughing: '😆',
  wink: '😉',
  thinking_face: '🤔',
  ok_hand: '👌',
  pray: '🙏',
  raised_hands: '🙌',
  clap: '👏',
  muscle: '💪',
  eyes: '👀',
  rocket: '🚀',
  tada: '🎉',
  fire: '🔥',
  heart: '❤️',
  white_check_mark: '✅',
  heavy_check_mark: '✔️',
  x: '❌',
  warning: '⚠️',
  sob: '😭',
  facepalm: '🤦',
  wave: '👋',
};

/** Slack mrkdwn to one plain line, the way a chat list shows it. */
export function plainText(raw: string, userName: (id: string) => string | undefined): string {
  return raw
    .replace(/<@([UW][A-Z0-9]+)(?:\|([^>]*))?>/g, (_m, id: string, label?: string) => `@${label || userName(id) || id}`)
    .replace(/<#[CG][A-Z0-9]+\|([^>]*)>/g, '#$1')
    .replace(/<!subteam\^[A-Z0-9]+(?:\|([^>]*))?>/g, (_m, label?: string) => label || '@group')
    .replace(/<!(here|channel|everyone)(?:\|[^>]*)?>/g, '@$1')
    .replace(/<!date\^[^|>]*\|([^>]*)>/g, '$1')
    .replace(/<((?:https?|mailto):[^|>]+)\|([^>]+)>/g, '$2')
    .replace(/<(?:https?:\/\/|mailto:)([^>]+)>/g, '$1')
    .replace(/:([a-z0-9_+-]+)(?:::skin-tone-\d)?:/g, (m, name: string) => EMOJI[name] ?? m)
    .replace(/(^|[\s(])[*_~]+([^*_~\n]+?)[*_~]+(?=$|[\s).,!?:;])/g, '$1$2')
    .replace(/```+|`/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Returns undefined for messages a chat list should skip (thread replies, joins it can't describe). */
export function toPreview(msg: RawMessage, userName: (id: string) => string | undefined): Preview | undefined {
  if (typeof msg.ts !== 'string') return undefined;
  const subtype = typeof msg.subtype === 'string' ? msg.subtype : '';
  if (typeof msg.thread_ts === 'string' && msg.thread_ts !== msg.ts && subtype !== 'thread_broadcast') return undefined;
  if (subtype === 'message_changed' || subtype === 'message_deleted' || subtype === 'message_replied') return undefined;

  let text = typeof msg.text === 'string' ? plainText(msg.text, userName) : '';
  if (!text && Array.isArray(msg.files) && msg.files.length) {
    const file = msg.files[0];
    const name = typeof file === 'object' && file ? String(file.title || file.name || '') : '';
    const image = typeof file === 'object' && file && String(file.mimetype || '').startsWith('image/');
    text = `${image ? '🖼' : '📎'} ${name}`.trim();
  }
  if (!text && Array.isArray(msg.attachments) && msg.attachments.length) {
    const a = msg.attachments[0];
    const raw = [a.pretext, a.title, a.text, a.fallback].find((v) => typeof v === 'string' && v.trim());
    if (typeof raw === 'string') text = plainText(raw, userName);
  }
  const botName =
    typeof msg.bot_profile?.name === 'string'
      ? msg.bot_profile.name
      : typeof msg.username === 'string'
        ? msg.username
        : undefined;
  return {
    ts: msg.ts,
    text,
    ...(typeof msg.user === 'string' ? { user: msg.user } : {}),
    ...(botName ? { botName } : {}),
  };
}

const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

/** "10:02" today, a weekday this week, a short date before that. */
export function listTime(ts: string, now: Date, locale?: string): string {
  const date = new Date(Number(ts) * 1000);
  if (Number.isNaN(date.getTime())) return '';
  if (sameDay(date, now)) return date.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
  if (sameDay(date, new Date(now.getTime() - 86_400_000)))
    return new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
      .format(-1, 'day')
      .replace(/^./, (c) => c.toUpperCase());
  const days = (now.getTime() - date.getTime()) / 86_400_000;
  if (days < 6.5) return date.toLocaleDateString(locale, { weekday: 'short' }).replace(/^./, (c) => c.toUpperCase());
  return date.toLocaleDateString(locale, { day: '2-digit', month: '2-digit', year: '2-digit' });
}

export function fold(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

export function initials(title: string): string {
  const words = title
    .replace(/^[#@]/, '')
    .split(/[\s\-_.]+/)
    .filter(Boolean);
  if (!words.length) return '?';
  const first = [...words[0]][0] ?? '';
  const second = words.length > 1 ? ([...words[1]][0] ?? '') : '';
  return (first + second).toUpperCase();
}

export function hashIndex(id: string, size: number): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return Math.abs(h) % size;
}
