import { type Preview, hashIndex, initials, listTime, toPreview } from './format.ts';
import { ballUri, nameSeed } from '../ball.ts';
import type { PreviewStore } from './previews.ts';

type Redux = {
  useReduxState<T>(selector: (state: any) => T): T | undefined;
  dispatchThunk(name: string, ...args: any[]): Promise<any>;
};

export type ChatListDeps = {
  redux: Redux;
  previews: PreviewStore;
  selfId: () => string | undefined;
  /** Chats without a picture get a 3D ball with their initials instead of a flat tile. */
  balls: boolean;
  /** Slack's own icon component, so our buttons use Slack's icon set. */
  slackIcon?: () => React.ComponentType<{ name: string; size?: string }> | undefined;
};

type Kind = 'dm' | 'group' | 'channel';
type Folder = 'all' | 'unread' | 'dms' | 'channels';

type Row = {
  id: string;
  kind: Kind;
  title: string;
  latest: number;
  preview?: Preview;
  sender?: string;
  unread: number;
  mentions: number;
  muted: boolean;
  isPrivate: boolean;
  online: boolean;
  images: string[];
};

const keysOf = (slice: any): string[] => {
  if (!slice || typeof slice !== 'object') return [];
  const proto = Object.getPrototypeOf(slice);
  const own = Object.keys(slice);
  return proto && proto !== Object.prototype ? [...new Set([...own, ...Object.keys(proto)])] : own;
};

const ES = {
  all: 'Todos',
  unread: 'No leídos',
  dms: 'Directos',
  channels: 'Canales',
  search: 'Buscar',
  compose: 'Nuevo mensaje',
  you: 'Tú',
  threads: 'Hilos',
  drafts: 'Borradores y enviados',
  empty: 'Nada por aquí',
};
const EN: typeof ES = {
  all: 'All',
  unread: 'Unread',
  dms: 'Direct',
  channels: 'Channels',
  search: 'Search',
  compose: 'New message',
  you: 'You',
  threads: 'Threads',
  drafts: 'Drafts & sent',
  empty: 'Nothing here',
};

// Slack sets <html lang> after boot, so read it when drawing.
const locale = () => document.documentElement.lang || navigator.language;
export const strings = () => (/^es/i.test(locale()) ? ES : EN);
const FOLDERS: Folder[] = ['all', 'unread', 'dms', 'channels'];

const memberName = (m: any): string | undefined =>
  m?.profile?.display_name || m?.profile?.real_name || m?.real_name || m?.name || undefined;
const firstName = (m: any): string | undefined =>
  m?.profile?.first_name || (memberName(m) ? String(memberName(m)).split(' ')[0] : undefined);
const avatar = (m: any): string | undefined => m?.profile?.image_72 || m?.profile?.image_48 || undefined;

// Fallbacks for when Slack's icon component can't be found; keys are Slack's icon names.
const ICONS: Record<string, string> = {
  compose:
    'M17.3 3.3a1.8 1.8 0 0 1 2.55 0l.85.85a1.8 1.8 0 0 1 0 2.55l-8.6 8.6a1 1 0 0 1-.47.27l-3.4.85a.6.6 0 0 1-.73-.73l.85-3.4a1 1 0 0 1 .27-.47l8.68-8.52Zm1.48 1.06a.3.3 0 0 0-.42 0l-8.5 8.5-.45 1.78 1.78-.45 8.5-8.5a.3.3 0 0 0 0-.42l-.91-.91ZM4 6.75A1.75 1.75 0 0 1 5.75 5H11a.75.75 0 0 1 0 1.5H5.75a.25.25 0 0 0-.25.25v11.5c0 .14.11.25.25.25h11.5a.25.25 0 0 0 .25-.25V13a.75.75 0 0 1 1.5 0v5.25A1.75 1.75 0 0 1 17.25 20H5.75A1.75 1.75 0 0 1 4 18.25V6.75Z',
  threads:
    'M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H9.6l-3.9 3.4A1 1 0 0 1 4 18.65V5.5Zm2.5-1a1 1 0 0 0-1 1v12.05l3.4-2.97a1 1 0 0 1 .66-.24h7.94a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-11Z',
  'paper-plane':
    'M3.4 3.3a.75.75 0 0 1 .82-.12l16.5 8a.75.75 0 0 1 0 1.36l-16.5 8a.75.75 0 0 1-1.04-.9L5.6 12 3.18 4.36a.75.75 0 0 1 .22-1.06ZM6.95 12.75l-1.9 6.03L18.04 12 5.05 5.22l1.9 6.03H13a.75.75 0 0 1 0 1.5H6.95Z',
  lock: 'M12 3a4 4 0 0 0-4 4v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a4 4 0 0 0-4-4Zm2.5 6h-5V7a2.5 2.5 0 0 1 5 0v2Z',
  'notifications-off':
    'M12 4a1 1 0 0 0-1.6-.8L6.7 6H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h2.7l3.7 2.8A1 1 0 0 0 12 20V4Zm4.3 4.3a1 1 0 0 1 1.4 0L19 9.6l1.3-1.3a1 1 0 1 1 1.4 1.4L20.4 11l1.3 1.3a1 1 0 0 1-1.4 1.4L19 12.4l-1.3 1.3a1 1 0 0 1-1.4-1.4l1.3-1.3-1.3-1.3a1 1 0 0 1 0-1.4Z',
};

const Icon = ({ d, size = 18 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d={d} />
  </svg>
);

const currentTeam = () => location.pathname.split('/')[2] ?? '';

export function createChatList({ redux, previews, selfId, balls, slackIcon }: ChatListDeps) {
  function Glyph({ name, size }: { name: string; size: number }) {
    const Native = slackIcon?.();
    if (Native) return <Native name={name} size={String(size)} />;
    return <Icon d={ICONS[name] ?? ''} size={size} />;
  }

  function Avatar({ row }: { row: Row }) {
    const [broken, setBroken] = React.useState(false);
    if (row.kind === 'group' && row.images.length >= 2 && !broken) {
      return (
        <div className="slick-cl__avatar slick-cl__avatar--pair">
          <img src={row.images[0]} alt="" loading="lazy" onError={() => setBroken(true)} />
          <img src={row.images[1]} alt="" loading="lazy" onError={() => setBroken(true)} />
        </div>
      );
    }
    if (row.kind === 'dm' && row.images[0] && !broken) {
      return (
        <div className="slick-cl__avatar">
          <img src={row.images[0]} alt="" loading="lazy" onError={() => setBroken(true)} />
          {row.online ? <span className="slick-cl__online" /> : null}
        </div>
      );
    }
    if (balls) {
      return (
        <div className="slick-cl__avatar">
          <img src={ballUri(nameSeed(row.title) || row.id, initials(row.title))} alt="" />
        </div>
      );
    }
    return (
      <div className={`slick-cl__avatar slick-cl__avatar--tile slick-cl__tile${hashIndex(row.id, 7)}`}>
        {initials(row.title)}
      </div>
    );
  }

  function ChatRow({ row, active, now }: { row: Row; active: boolean; now: Date }) {
    const open = () => {
      void redux.dispatchThunk('handleDeepLink', { uri: `slack://channel?team=${currentTeam()}&id=${row.id}` });
    };
    const unread = row.unread > 0 || row.mentions > 0;
    const classes = ['slick-cl__row', active && 'slick-cl__row--active', unread && 'slick-cl__row--unread']
      .filter(Boolean)
      .join(' ');
    const badge = row.mentions > 0 && row.kind === 'channel' ? '@' : row.unread || row.mentions;
    return (
      <div
        className={classes}
        role="button"
        tabIndex={0}
        data-slick-cl-id={row.id}
        onClick={open}
        onKeyDown={(e: React.KeyboardEvent) => {
          if (e.key === 'Enter') open();
        }}
      >
        <Avatar row={row} />
        <div className="slick-cl__name">
          {row.isPrivate ? <Glyph name="lock" size={16} /> : null}
          <span>{row.title}</span>
          {row.muted ? <Glyph name="notifications-off" size={16} /> : null}
        </div>
        <div className="slick-cl__time">{row.latest ? listTime(String(row.latest), now, locale()) : ''}</div>
        <div className="slick-cl__preview">
          {row.sender ? <span className="slick-cl__sender">{row.sender}: </span> : null}
          {row.preview?.text ?? ''}
        </div>
        {unread && badge ? (
          <div className={`slick-cl__badge${row.muted && !row.mentions ? ' slick-cl__badge--muted' : ''}`}>
            {typeof badge === 'number' && badge > 99 ? '99+' : badge}
          </div>
        ) : null}
      </div>
    );
  }

  function ChatList() {
    const channels = redux.useReduxState((s) => s.channels);
    const counts = redux.useReduxState((s) => s.filteredUnreadChannelCounts);
    const latests = redux.useReduxState((s) => s.channelLatests);
    const muted = redux.useReduxState((s) => s.mutedChannels);
    const members = redux.useReduxState((s) => s.members);
    const presence = redux.useReduxState((s) => s.presence);
    const messages = redux.useReduxState((s) => s.messages);
    const path = redux.useReduxState(() => location.pathname) ?? '';
    const version = React.useSyncExternalStore(previews.subscribe, previews.getVersion);
    const [folder, setFolder] = React.useState<Folder>('all');
    const [minute, setMinute] = React.useState(() => Math.floor(Date.now() / 60_000));

    React.useEffect(() => {
      const timer = setInterval(() => setMinute(Math.floor(Date.now() / 60_000)), 30_000);
      return () => clearInterval(timer);
    }, []);

    const self = selfId();
    const T = strings();
    const rows = React.useMemo(() => {
      const out: Row[] = [];
      for (const id of keysOf(channels)) {
        const c = channels?.[id];
        if (!c || c.is_archived || c.isNonExistent || c.isUnknown) continue;
        let kind: Kind;
        if (c.is_im) {
          if (!c.is_open) continue;
          if (members?.[c.user]?.deleted) continue;
          kind = 'dm';
        } else if (c.is_mpim) {
          if (!c.is_open) continue;
          kind = 'group';
        } else if ((c.is_channel || c.is_group) && c.is_member) {
          kind = 'channel';
        } else continue;

        const others: string[] = Array.isArray(c.members) ? c.members.filter((m: string) => m !== self) : [];
        const title =
          kind === 'dm'
            ? (memberName(members?.[c.user]) ?? (c.user === 'USLACKBOT' ? 'Slackbot' : c.user))
            : kind === 'group' && !c.properties?.has_custom_mpdm_name
              ? others.map((m) => firstName(members?.[m]) ?? m).join(', ') || c.name
              : c.name;

        const latestTs: string | undefined = latests?.[id];
        let preview = previews.get(id);
        const loaded = latestTs ? messages?.[id]?.[latestTs] : undefined;
        if (loaded && (!preview || Number(latestTs) > Number(preview.ts))) {
          preview = toPreview(loaded, (uid) => memberName(members?.[uid])) ?? preview;
        }
        const latest = Math.max(Number(latestTs) || 0, Number(preview?.ts) || 0);

        let sender: string | undefined;
        if (preview?.user && preview.user === self) sender = T.you;
        else if (kind !== 'dm' && preview) sender = preview.user ? firstName(members?.[preview.user]) : preview.botName;

        const count = counts?.[id];
        out.push({
          id,
          kind,
          title: String(title || id),
          latest,
          preview,
          sender,
          unread: count?.unreadCnt ?? 0,
          mentions: count?.unreadHighlightCnt ?? 0,
          muted: !!muted?.[id]?.isMuted,
          isPrivate: kind === 'channel' && !!(c.is_private || c.is_group),
          online: kind === 'dm' && presence?.[c.user]?.presence === 'active',
          images:
            kind === 'dm'
              ? ([avatar(members?.[c.user])].filter(Boolean) as string[])
              : kind === 'group'
                ? (others.map((m) => avatar(members?.[m])).filter(Boolean) as string[]).slice(0, 2)
                : [],
        });
      }
      out.sort((a, b) => b.latest - a.latest || a.title.localeCompare(b.title));
      return out;
    }, [channels, counts, latests, muted, members, presence, messages, version, self, T]);

    React.useEffect(() => {
      previews.want(
        rows
          .filter((r) => !r.preview || (latests?.[r.id] && Number(latests[r.id]) > Number(r.preview.ts)))
          .map((r) => ({ id: r.id, latest: latests?.[r.id] })),
      );
    }, [rows]);

    const visible = React.useMemo(() => {
      return rows.filter((r) => {
        if (folder === 'unread') return r.unread > 0 || r.mentions > 0;
        if (folder === 'dms') return r.kind !== 'channel';
        if (folder === 'channels') return r.kind === 'channel';
        return true;
      });
    }, [rows, folder]);

    const activeId = path.match(/^\/client\/[^/]+\/([CDG][A-Z0-9]+)/)?.[1];
    const now = new Date(minute * 60_000);

    return (
      <div className="slick-cl">
        <div className="slick-cl__actions">
          <button
            className="slick-cl__icon"
            title={T.compose}
            onClick={() => void redux.dispatchThunk('openComposerPage', {})}
          >
            <Glyph name="compose" size={20} />
          </button>
          <button
            className="slick-cl__icon"
            title={T.threads}
            onClick={() => void redux.dispatchThunk('openThreadsView')}
          >
            <Glyph name="threads" size={20} />
          </button>
          <button
            className="slick-cl__icon"
            title={T.drafts}
            onClick={() => void redux.dispatchThunk('navigateToDrafts')}
          >
            <Glyph name="paper-plane" size={20} />
          </button>
        </div>
        <div className="slick-cl__folders" role="tablist">
          {FOLDERS.map((id) => (
            <button
              key={id}
              role="tab"
              aria-selected={folder === id}
              className={`slick-cl__folder${folder === id ? ' slick-cl__folder--on' : ''}`}
              onClick={() => setFolder(id)}
            >
              {T[id === 'dms' ? 'dms' : id]}
            </button>
          ))}
        </div>
        <div className="slick-cl__list">
          {visible.map((row) => (
            <ChatRow key={row.id} row={row} active={row.id === activeId} now={now} />
          ))}
          {visible.length === 0 ? <div className="slick-cl__empty">{T.empty}</div> : null}
        </div>
      </div>
    );
  }

  return ChatList;
}
