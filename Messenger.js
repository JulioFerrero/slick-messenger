// slick-plugin {"id":"Messenger","name":"Messenger","description":"Makes Slack look like a messaging app: chat bubbles, a slim rail and less wasted space."}
(globalThis.__slickPlugins ??= []).push((require) => {
var module = { exports: {} }, exports = module.exports;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// index.tsx
var index_exports = {};
__export(index_exports, {
  default: () => Messenger
});
module.exports = __toCommonJS(index_exports);
var import_slick = require("$slick");

// meta.ts
var id = "Messenger";
var pluginName = "Messenger";
var description = "Makes Slack look like a messaging app: chat bubbles, a slim rail and less wasted space.";
var category = "appearance";
var defaultEnabled = false;
var settings = {
  bubbles: {
    type: "boolean",
    label: "Chat bubbles",
    description: "Your messages on the right, everyone else on the left.",
    default: true
  },
  chatList: {
    type: "boolean",
    label: "Chat list sidebar",
    description: "One list of all your chats, newest first, with the last message under each name.",
    default: true
  },
  hideRail: {
    type: "boolean",
    label: "Hide the left rail",
    description: "Only Home stays. Your picture moves to the top left; Activity is Cmd+Shift+M.",
    default: true
  },
  slimRail: {
    type: "boolean",
    label: "Icon-only left rail",
    description: "Used when the rail is shown.",
    default: true
  },
  tabsOnHover: {
    type: "boolean",
    label: "Show channel tabs only on header hover",
    description: "Messages, Files, Canvas: the row appears when you point at the channel header.",
    default: true
  },
  roundComposer: {
    type: "boolean",
    label: "Rounded message box",
    default: true
  },
  wallpaper: {
    type: "boolean",
    label: "Patterned wallpaper",
    description: "A doodle pattern over a soft glow, behind the whole window.",
    default: true
  },
  ballAvatars: {
    type: "boolean",
    label: "3D balls for people without a photo",
    description: "People with no picture, or only a letter on a color, get a glossy ball in their own color.",
    default: true
  },
  glass: {
    type: "boolean",
    label: "Glass panels",
    description: "Floating, blurred chat list, header and message box, with round avatars.",
    default: true
  },
  hideTranslate: {
    type: "boolean",
    label: "Hide Translate under messages",
    default: true
  }
};

// chatlist/format.ts
var EMOJI = {
  "+1": "\u{1F44D}",
  thumbsup: "\u{1F44D}",
  "-1": "\u{1F44E}",
  joy: "\u{1F602}",
  rolling_on_the_floor_laughing: "\u{1F923}",
  smile: "\u{1F604}",
  slightly_smiling_face: "\u{1F642}",
  sweat_smile: "\u{1F605}",
  laughing: "\u{1F606}",
  wink: "\u{1F609}",
  thinking_face: "\u{1F914}",
  ok_hand: "\u{1F44C}",
  pray: "\u{1F64F}",
  raised_hands: "\u{1F64C}",
  clap: "\u{1F44F}",
  muscle: "\u{1F4AA}",
  eyes: "\u{1F440}",
  rocket: "\u{1F680}",
  tada: "\u{1F389}",
  fire: "\u{1F525}",
  heart: "\u2764\uFE0F",
  white_check_mark: "\u2705",
  heavy_check_mark: "\u2714\uFE0F",
  x: "\u274C",
  warning: "\u26A0\uFE0F",
  sob: "\u{1F62D}",
  facepalm: "\u{1F926}",
  wave: "\u{1F44B}"
};
function plainText(raw, userName) {
  return raw.replace(/<@([UW][A-Z0-9]+)(?:\|([^>]*))?>/g, (_m, id2, label) => `@${label || userName(id2) || id2}`).replace(/<#[CG][A-Z0-9]+\|([^>]*)>/g, "#$1").replace(/<!subteam\^[A-Z0-9]+(?:\|([^>]*))?>/g, (_m, label) => label || "@group").replace(/<!(here|channel|everyone)(?:\|[^>]*)?>/g, "@$1").replace(/<!date\^[^|>]*\|([^>]*)>/g, "$1").replace(/<((?:https?|mailto):[^|>]+)\|([^>]+)>/g, "$2").replace(/<(?:https?:\/\/|mailto:)([^>]+)>/g, "$1").replace(/:([a-z0-9_+-]+)(?:::skin-tone-\d)?:/g, (m, name) => EMOJI[name] ?? m).replace(/(^|[\s(])[*_~]+([^*_~\n]+?)[*_~]+(?=$|[\s).,!?:;])/g, "$1$2").replace(/```+|`/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
}
function toPreview(msg, userName) {
  if (typeof msg.ts !== "string") return void 0;
  const subtype = typeof msg.subtype === "string" ? msg.subtype : "";
  if (typeof msg.thread_ts === "string" && msg.thread_ts !== msg.ts && subtype !== "thread_broadcast") return void 0;
  if (subtype === "message_changed" || subtype === "message_deleted" || subtype === "message_replied") return void 0;
  let text = typeof msg.text === "string" ? plainText(msg.text, userName) : "";
  if (!text && Array.isArray(msg.files) && msg.files.length) {
    const file = msg.files[0];
    const name = typeof file === "object" && file ? String(file.title || file.name || "") : "";
    const image = typeof file === "object" && file && String(file.mimetype || "").startsWith("image/");
    text = `${image ? "\u{1F5BC}" : "\u{1F4CE}"} ${name}`.trim();
  }
  if (!text && Array.isArray(msg.attachments) && msg.attachments.length) {
    const a = msg.attachments[0];
    const raw = [a.pretext, a.title, a.text, a.fallback].find((v) => typeof v === "string" && v.trim());
    if (typeof raw === "string") text = plainText(raw, userName);
  }
  const botName = typeof msg.bot_profile?.name === "string" ? msg.bot_profile.name : typeof msg.username === "string" ? msg.username : void 0;
  return {
    ts: msg.ts,
    text,
    ...typeof msg.user === "string" ? { user: msg.user } : {},
    ...botName ? { botName } : {}
  };
}
var sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
function listTime(ts, now, locale2) {
  const date = new Date(Number(ts) * 1e3);
  if (Number.isNaN(date.getTime())) return "";
  if (sameDay(date, now)) return date.toLocaleTimeString(locale2, { hour: "2-digit", minute: "2-digit" });
  if (sameDay(date, new Date(now.getTime() - 864e5)))
    return new Intl.RelativeTimeFormat(locale2, { numeric: "auto" }).format(-1, "day").replace(/^./, (c) => c.toUpperCase());
  const days = (now.getTime() - date.getTime()) / 864e5;
  if (days < 6.5) return date.toLocaleDateString(locale2, { weekday: "short" }).replace(/^./, (c) => c.toUpperCase());
  return date.toLocaleDateString(locale2, { day: "2-digit", month: "2-digit", year: "2-digit" });
}
function initials(title) {
  const words = title.replace(/^[#@]/, "").split(/[\s\-_.]+/).filter(Boolean);
  if (!words.length) return "?";
  const first = [...words[0]][0] ?? "";
  const second = words.length > 1 ? [...words[1]][0] ?? "" : "";
  return (first + second).toUpperCase();
}
function hashIndex(id2, size) {
  let h = 0;
  for (let i = 0; i < id2.length; i++) h = h * 31 + id2.charCodeAt(i) | 0;
  return Math.abs(h) % size;
}

// ball.ts
function hashSeed(seed) {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}
function makeRandom(seed) {
  let state = seed === 0 ? 2654435769 : seed;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
}
function mix(value) {
  let h = value;
  h ^= h >>> 16;
  h = Math.imul(h, 2246822507);
  h ^= h >>> 13;
  h = Math.imul(h, 3266489909);
  h ^= h >>> 16;
  return h >>> 0;
}
var round = (value) => Math.round(value * 100) / 100;
var escapeXml = (text) => text.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
function ballSvg(seed, label = "") {
  const random = makeRandom(mix(hashSeed(seed)));
  const hue = Math.round(random() * 295 + 125) % 360;
  const rim = Math.round((hue + 30 + random() * 120) % 360);
  const angle = (210 + random() * 120) * Math.PI / 180;
  const distance = 0.38 + random() * 0.06;
  const lightX = round(50 + Math.cos(angle) * distance * 100);
  const lightY = round(50 + Math.sin(angle) * distance * 100);
  const backX = round(50 - Math.cos(angle) * 28);
  const backY = round(50 - Math.sin(angle) * 28);
  const id2 = `b${hashSeed(seed).toString(36).slice(0, 5)}`;
  return `<svg class="msgr-ball" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="${id2}-body" cx="${lightX}%" cy="${lightY}%" r="75%"><stop offset="0" stop-color="oklch(0.76 0.15 ${hue})"/><stop offset="0.55" stop-color="oklch(0.54 0.18 ${hue})"/><stop offset="1" stop-color="oklch(0.3 0.1 ${hue})"/></radialGradient><radialGradient id="${id2}-rim" cx="${backX}%" cy="${backY}%" r="55%"><stop offset="0.6" stop-color="oklch(0.78 0.14 ${rim})" stop-opacity="0"/><stop offset="1" stop-color="oklch(0.78 0.14 ${rim})" stop-opacity="0.55"/></radialGradient><radialGradient id="${id2}-gloss" cx="${lightX}%" cy="${lightY}%" r="12%"><stop offset="0" stop-color="#fff" stop-opacity="0.9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><filter id="${id2}-shade" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="1.5" stdDeviation="1.6" flood-color="#000" flood-opacity="0.5"/></filter></defs><circle cx="50" cy="50" r="50" fill="url(#${id2}-body)"/><circle cx="50" cy="50" r="50" fill="url(#${id2}-rim)"/><circle cx="50" cy="50" r="50" fill="url(#${id2}-gloss)"/>` + (label ? `<text x="50" y="52" text-anchor="middle" dominant-baseline="central" fill="#fff" filter="url(#${id2}-shade)" font-family="-apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif" font-weight="600" font-size="${Array.from(label).length > 1 ? 38 : 46}">${escapeXml(label)}</text>` : "") + `</svg>`;
}
var nameSeed = (name) => name.normalize("NFC").trim().replace(/\s+/g, " ").toLowerCase();
var uris = /* @__PURE__ */ new Map();
function ballUri(seed, label = "") {
  const key = `${seed}
${label}`;
  let uri = uris.get(key);
  if (!uri) {
    uri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(ballSvg(seed, label))}`;
    uris.set(key, uri);
  }
  return uri;
}

// chatlist/ChatList.tsx
var keysOf = (slice) => {
  if (!slice || typeof slice !== "object") return [];
  const proto = Object.getPrototypeOf(slice);
  const own = Object.keys(slice);
  return proto && proto !== Object.prototype ? [.../* @__PURE__ */ new Set([...own, ...Object.keys(proto)])] : own;
};
var ES = {
  all: "Todos",
  unread: "No le\xEDdos",
  dms: "Directos",
  channels: "Canales",
  search: "Buscar",
  compose: "Nuevo mensaje",
  you: "T\xFA",
  threads: "Hilos",
  drafts: "Borradores y enviados",
  empty: "Nada por aqu\xED"
};
var EN = {
  all: "All",
  unread: "Unread",
  dms: "Direct",
  channels: "Channels",
  search: "Search",
  compose: "New message",
  you: "You",
  threads: "Threads",
  drafts: "Drafts & sent",
  empty: "Nothing here"
};
var locale = () => document.documentElement.lang || navigator.language;
var strings = () => /^es/i.test(locale()) ? ES : EN;
var FOLDERS = ["all", "unread", "dms", "channels"];
var memberName = (m) => m?.profile?.display_name || m?.profile?.real_name || m?.real_name || m?.name || void 0;
var firstName = (m) => m?.profile?.first_name || (memberName(m) ? String(memberName(m)).split(" ")[0] : void 0);
var avatar = (m) => m?.profile?.image_72 || m?.profile?.image_48 || void 0;
var ICONS = {
  compose: "M17.3 3.3a1.8 1.8 0 0 1 2.55 0l.85.85a1.8 1.8 0 0 1 0 2.55l-8.6 8.6a1 1 0 0 1-.47.27l-3.4.85a.6.6 0 0 1-.73-.73l.85-3.4a1 1 0 0 1 .27-.47l8.68-8.52Zm1.48 1.06a.3.3 0 0 0-.42 0l-8.5 8.5-.45 1.78 1.78-.45 8.5-8.5a.3.3 0 0 0 0-.42l-.91-.91ZM4 6.75A1.75 1.75 0 0 1 5.75 5H11a.75.75 0 0 1 0 1.5H5.75a.25.25 0 0 0-.25.25v11.5c0 .14.11.25.25.25h11.5a.25.25 0 0 0 .25-.25V13a.75.75 0 0 1 1.5 0v5.25A1.75 1.75 0 0 1 17.25 20H5.75A1.75 1.75 0 0 1 4 18.25V6.75Z",
  threads: "M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H9.6l-3.9 3.4A1 1 0 0 1 4 18.65V5.5Zm2.5-1a1 1 0 0 0-1 1v12.05l3.4-2.97a1 1 0 0 1 .66-.24h7.94a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-11Z",
  "paper-plane": "M3.4 3.3a.75.75 0 0 1 .82-.12l16.5 8a.75.75 0 0 1 0 1.36l-16.5 8a.75.75 0 0 1-1.04-.9L5.6 12 3.18 4.36a.75.75 0 0 1 .22-1.06ZM6.95 12.75l-1.9 6.03L18.04 12 5.05 5.22l1.9 6.03H13a.75.75 0 0 1 0 1.5H6.95Z",
  lock: "M12 3a4 4 0 0 0-4 4v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a4 4 0 0 0-4-4Zm2.5 6h-5V7a2.5 2.5 0 0 1 5 0v2Z",
  "notifications-off": "M12 4a1 1 0 0 0-1.6-.8L6.7 6H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h2.7l3.7 2.8A1 1 0 0 0 12 20V4Zm4.3 4.3a1 1 0 0 1 1.4 0L19 9.6l1.3-1.3a1 1 0 1 1 1.4 1.4L20.4 11l1.3 1.3a1 1 0 0 1-1.4 1.4L19 12.4l-1.3 1.3a1 1 0 0 1-1.4-1.4l1.3-1.3-1.3-1.3a1 1 0 0 1 0-1.4Z"
};
var Icon = ({ d, size = 18 }) => /* @__PURE__ */ React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { fill: "currentColor", d }));
var currentTeam = () => location.pathname.split("/")[2] ?? "";
function createChatList({ redux, previews, selfId, balls, slackIcon }) {
  function Glyph({ name, size }) {
    const Native = slackIcon?.();
    if (Native) return /* @__PURE__ */ React.createElement(Native, { name, size: String(size) });
    return /* @__PURE__ */ React.createElement(Icon, { d: ICONS[name] ?? "", size });
  }
  function Avatar({ row }) {
    const [broken, setBroken] = React.useState(false);
    if (row.kind === "group" && row.images.length >= 2 && !broken) {
      return /* @__PURE__ */ React.createElement("div", { className: "slick-cl__avatar slick-cl__avatar--pair" }, /* @__PURE__ */ React.createElement("img", { src: row.images[0], alt: "", loading: "lazy", onError: () => setBroken(true) }), /* @__PURE__ */ React.createElement("img", { src: row.images[1], alt: "", loading: "lazy", onError: () => setBroken(true) }));
    }
    if (row.kind === "dm" && row.images[0] && !broken) {
      return /* @__PURE__ */ React.createElement("div", { className: "slick-cl__avatar" }, /* @__PURE__ */ React.createElement("img", { src: row.images[0], alt: "", loading: "lazy", onError: () => setBroken(true) }), row.online ? /* @__PURE__ */ React.createElement("span", { className: "slick-cl__online" }) : null);
    }
    if (balls) {
      return /* @__PURE__ */ React.createElement("div", { className: "slick-cl__avatar" }, /* @__PURE__ */ React.createElement("img", { src: ballUri(nameSeed(row.title) || row.id, initials(row.title)), alt: "" }));
    }
    return /* @__PURE__ */ React.createElement("div", { className: `slick-cl__avatar slick-cl__avatar--tile slick-cl__tile${hashIndex(row.id, 7)}` }, initials(row.title));
  }
  function ChatRow({ row, active, now }) {
    const open = () => {
      void redux.dispatchThunk("handleDeepLink", { uri: `slack://channel?team=${currentTeam()}&id=${row.id}` });
    };
    const unread = row.unread > 0 || row.mentions > 0;
    const classes = ["slick-cl__row", active && "slick-cl__row--active", unread && "slick-cl__row--unread"].filter(Boolean).join(" ");
    const badge = row.mentions > 0 && row.kind === "channel" ? "@" : row.unread || row.mentions;
    return /* @__PURE__ */ React.createElement(
      "div",
      {
        className: classes,
        role: "button",
        tabIndex: 0,
        "data-slick-cl-id": row.id,
        onClick: open,
        onKeyDown: (e) => {
          if (e.key === "Enter") open();
        }
      },
      /* @__PURE__ */ React.createElement(Avatar, { row }),
      /* @__PURE__ */ React.createElement("div", { className: "slick-cl__name" }, row.isPrivate ? /* @__PURE__ */ React.createElement(Glyph, { name: "lock", size: 16 }) : null, /* @__PURE__ */ React.createElement("span", null, row.title), row.muted ? /* @__PURE__ */ React.createElement(Glyph, { name: "notifications-off", size: 16 }) : null),
      /* @__PURE__ */ React.createElement("div", { className: "slick-cl__time" }, row.latest ? listTime(String(row.latest), now, locale()) : ""),
      /* @__PURE__ */ React.createElement("div", { className: "slick-cl__preview" }, row.sender ? /* @__PURE__ */ React.createElement("span", { className: "slick-cl__sender" }, row.sender, ": ") : null, row.preview?.text ?? ""),
      unread && badge ? /* @__PURE__ */ React.createElement("div", { className: `slick-cl__badge${row.muted && !row.mentions ? " slick-cl__badge--muted" : ""}` }, typeof badge === "number" && badge > 99 ? "99+" : badge) : null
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
    const path = redux.useReduxState(() => location.pathname) ?? "";
    const version = React.useSyncExternalStore(previews.subscribe, previews.getVersion);
    const [folder, setFolder] = React.useState("all");
    const [minute, setMinute] = React.useState(() => Math.floor(Date.now() / 6e4));
    React.useEffect(() => {
      const timer = setInterval(() => setMinute(Math.floor(Date.now() / 6e4)), 3e4);
      return () => clearInterval(timer);
    }, []);
    const self = selfId();
    const T = strings();
    const rows = React.useMemo(() => {
      const out = [];
      for (const id2 of keysOf(channels)) {
        const c = channels?.[id2];
        if (!c || c.is_archived || c.isNonExistent || c.isUnknown) continue;
        let kind;
        if (c.is_im) {
          if (!c.is_open) continue;
          if (members?.[c.user]?.deleted) continue;
          kind = "dm";
        } else if (c.is_mpim) {
          if (!c.is_open) continue;
          kind = "group";
        } else if ((c.is_channel || c.is_group) && c.is_member) {
          kind = "channel";
        } else continue;
        const others = Array.isArray(c.members) ? c.members.filter((m) => m !== self) : [];
        const title = kind === "dm" ? memberName(members?.[c.user]) ?? (c.user === "USLACKBOT" ? "Slackbot" : c.user) : kind === "group" && !c.properties?.has_custom_mpdm_name ? others.map((m) => firstName(members?.[m]) ?? m).join(", ") || c.name : c.name;
        const latestTs = latests?.[id2];
        let preview = previews.get(id2);
        const loaded = latestTs ? messages?.[id2]?.[latestTs] : void 0;
        if (loaded && (!preview || Number(latestTs) > Number(preview.ts))) {
          preview = toPreview(loaded, (uid) => memberName(members?.[uid])) ?? preview;
        }
        const latest = Math.max(Number(latestTs) || 0, Number(preview?.ts) || 0);
        let sender;
        if (preview?.user && preview.user === self) sender = T.you;
        else if (kind !== "dm" && preview) sender = preview.user ? firstName(members?.[preview.user]) : preview.botName;
        const count = counts?.[id2];
        out.push({
          id: id2,
          kind,
          title: String(title || id2),
          latest,
          preview,
          sender,
          unread: count?.unreadCnt ?? 0,
          mentions: count?.unreadHighlightCnt ?? 0,
          muted: !!muted?.[id2]?.isMuted,
          isPrivate: kind === "channel" && !!(c.is_private || c.is_group),
          online: kind === "dm" && presence?.[c.user]?.presence === "active",
          images: kind === "dm" ? [avatar(members?.[c.user])].filter(Boolean) : kind === "group" ? others.map((m) => avatar(members?.[m])).filter(Boolean).slice(0, 2) : []
        });
      }
      out.sort((a, b) => b.latest - a.latest || a.title.localeCompare(b.title));
      return out;
    }, [channels, counts, latests, muted, members, presence, messages, version, self, T]);
    React.useEffect(() => {
      previews.want(
        rows.filter((r) => !r.preview || latests?.[r.id] && Number(latests[r.id]) > Number(r.preview.ts)).map((r) => ({ id: r.id, latest: latests?.[r.id] }))
      );
    }, [rows]);
    const visible = React.useMemo(() => {
      return rows.filter((r) => {
        if (folder === "unread") return r.unread > 0 || r.mentions > 0;
        if (folder === "dms") return r.kind !== "channel";
        if (folder === "channels") return r.kind === "channel";
        return true;
      });
    }, [rows, folder]);
    const activeId = path.match(/^\/client\/[^/]+\/([CDG][A-Z0-9]+)/)?.[1];
    const now = new Date(minute * 6e4);
    return /* @__PURE__ */ React.createElement("div", { className: "slick-cl" }, /* @__PURE__ */ React.createElement("div", { className: "slick-cl__actions" }, /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "slick-cl__icon",
        title: T.compose,
        onClick: () => void redux.dispatchThunk("openComposerPage", {})
      },
      /* @__PURE__ */ React.createElement(Glyph, { name: "compose", size: 20 })
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "slick-cl__icon",
        title: T.threads,
        onClick: () => void redux.dispatchThunk("openThreadsView")
      },
      /* @__PURE__ */ React.createElement(Glyph, { name: "threads", size: 20 })
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "slick-cl__icon",
        title: T.drafts,
        onClick: () => void redux.dispatchThunk("navigateToDrafts")
      },
      /* @__PURE__ */ React.createElement(Glyph, { name: "paper-plane", size: 20 })
    )), /* @__PURE__ */ React.createElement("div", { className: "slick-cl__folders", role: "tablist" }, FOLDERS.map((id2) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: id2,
        role: "tab",
        "aria-selected": folder === id2,
        className: `slick-cl__folder${folder === id2 ? " slick-cl__folder--on" : ""}`,
        onClick: () => setFolder(id2)
      },
      T[id2 === "dms" ? "dms" : id2]
    ))), /* @__PURE__ */ React.createElement("div", { className: "slick-cl__list" }, visible.map((row) => /* @__PURE__ */ React.createElement(ChatRow, { key: row.id, row, active: row.id === activeId, now })), visible.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "slick-cl__empty" }, T.empty) : null));
  }
  return ChatList;
}

// glass.ts
var DOODLES = {
  bubble: '<path d="M-14-10h28a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H-2l-8 7v-7h-4a6 6 0 0 1-6-6v-10a6 6 0 0 1 6-6z"/>',
  heart: '<path d="M0 10C-14 1-12-9-5-9c3 0 5 3 5 4 0-1 2-4 5-4 7 0 9 10-5 19z"/>',
  star: '<path d="M0-12l3.5 7.2 7.9 1.1-5.7 5.6 1.4 7.9L0 6.1l-7.1 3.7 1.4-7.9-5.7-5.6 7.9-1.1z"/>',
  plane: '<path d="M-13-2L13-11 5 12 0 2zM0 2l13-13"/>',
  cloud: '<path d="M-10 7a6 6 0 0 1 0-12 8 8 0 0 1 15-2 6 6 0 0 1 5 14z"/>',
  cup: '<path d="M-10-4h16v8a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7zM6-1h3a3.5 3.5 0 0 1 0 7H6M-6-12c-2 2 2 3 0 5M0-12c-2 2 2 3 0 5"/>',
  note: '<path d="M-4 8v-18l12-3v18M-4 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M8 5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0"/>',
  bolt: '<path d="M3-13L-7 2h7l-3 11L7-2H0z"/>',
  smile: '<circle r="11"/><path d="M-4-4v2M4-4v2M-6 3a7 7 0 0 0 12 0"/>',
  code: '<path d="M-6-8l-7 8 7 8M6-8l7 8-7 8M3-10l-6 20"/>',
  moon: '<path d="M4-11a11 11 0 1 0 8 16 9 9 0 0 1-8-16z"/>',
  planet: '<circle r="7"/><path d="M-9 6c-6 3-8 6-6 7 3 2 14-3 22-9s10-10 7-11c-2-1-5 0-8 2"/>',
  at: '<path d="M5 0a5 5 0 1 1-10 0 5 5 0 1 1 10 0v2a3 3 0 0 0 6 0v-2a11 11 0 1 0-4 8.5"/>',
  hash: '<path d="M-4-10l-2 20M5-10l-2 20M-10-4h20M-11 4h20"/>',
  bell: '<path d="M-8 6v-7a8 8 0 0 1 16 0v7l2 3h-20zM-2 12a2 2 0 0 0 4 0M0-9v-2"/>',
  checks: '<path d="M-12 0l4 4 8-9M-3 2l2 2 8-9"/>',
  sparkle: '<path d="M0-9c1 7 2 8 9 9-7 1-8 2-9 9-1-7-2-8-9-9 7-1 8-2 9-9z"/>',
  mail: '<path d="M-11-7h22v14h-22zM-11-7l11 8 11-8"/>',
  clip: '<path d="M5-6l-9 9a3 3 0 0 0 4 4l10-10a5 5 0 0 0-7-7l-10 10a7 7 0 0 0 10 10l8-8"/>',
  bulb: '<path d="M-5 6a8 8 0 1 1 10 0v4h-10zM-4 13h8"/>',
  plus: '<path d="M0-4v8M-4 0h8"/>'
};
var PLACES = [
  ["bubble", 40, 36, -12, 1],
  ["star", 118, 24, 14, 0.9],
  ["cup", 196, 48, 8, 1],
  ["note", 276, 30, -10, 1],
  ["sparkle", 338, 70, 0, 0.7],
  ["plane", 84, 104, -18, 1.05],
  ["hash", 158, 118, 10, 0.95],
  ["moon", 236, 122, -20, 1],
  ["heart", 312, 140, 12, 0.95],
  ["code", 30, 176, 6, 0.95],
  ["bell", 110, 196, -8, 1],
  ["plus", 176, 178, 0, 0.9],
  ["smile", 214, 214, 10, 0.95],
  ["clip", 292, 226, -30, 1],
  ["checks", 52, 262, -6, 1.05],
  ["cloud", 140, 282, 4, 1.1],
  ["at", 228, 300, -12, 0.95],
  ["bolt", 314, 312, 16, 1],
  ["mail", 34, 336, 8, 0.9],
  ["bulb", 112, 344, -10, 0.95],
  ["planet", 186, 352, 20, 0.95],
  ["sparkle", 268, 262, 0, 0.55],
  ["star", 344, 360 - 140, -8, 0.6]
];
var tile = (stroke) => {
  const shapes = PLACES.map(
    ([name, x, y, rot, scale]) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})">${DOODLES[name]}</g>`
  ).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360" fill="none" stroke="${stroke}" stroke-opacity="0.5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${shapes}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};
var ACCENT = "var(--dt_color-theme-base-pry)";
var LIGHT = "body:not(.sk-client-theme--dark)";
var GLASS_FILTER_ID = "slick-msgr-glass";
var glassFilterSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="${GLASS_FILTER_ID}" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="2.2" result="blur"/><feColorMatrix in="blur" type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="r"/><feOffset in="r" dx="-3" dy="-1" result="rs0"/><feMerge result="rs"><feMergeNode in="r"/><feMergeNode in="rs0"/></feMerge><feColorMatrix in="blur" type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" result="g"/><feColorMatrix in="blur" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0" result="b"/><feOffset in="b" dx="3" dy="1" result="bs0"/><feMerge result="bs"><feMergeNode in="b"/><feMergeNode in="bs0"/></feMerge><feBlend in="rs" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="bs" mode="screen"/></filter></svg>`;
var SURFACE = "var(--msgr-surface)";
var BACKDROP = `url(#${GLASS_FILTER_ID}) saturate(1.8) brightness(1.06)`;
var EDGES = "var(--msgr-edges)";
var LIFT = "var(--msgr-lift)";
var GLASS = `
    background: ${SURFACE} !important;
    -webkit-backdrop-filter: ${BACKDROP};
    backdrop-filter: ${BACKDROP};
    box-shadow: ${LIFT}, ${EDGES};
`;
var glassPanel = (selector, margin) => `
  ${selector} {
    position: relative;
    isolation: isolate;
    margin: ${margin};
    border-radius: 26px;
    overflow: hidden;
    background: transparent !important;
    box-shadow: ${LIFT};
  }
  ${selector}::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: ${SURFACE};
    -webkit-backdrop-filter: ${BACKDROP};
    backdrop-filter: ${BACKDROP};
    box-shadow: ${EDGES};
    pointer-events: none;
  }
`;
var COLUMN = "980px";
var modeCss = `
  body {
    /* Text on the accent: white on a dark accent, black on a light one (Slack themes can be either). */
    --msgr-on-accent: oklch(from ${ACCENT} clamp(0, (0.7 - l) * 1000, 1) 0 0);
    --msgr-on-accent-dim: oklch(from ${ACCENT} clamp(0, (0.7 - l) * 1000, 1) 0 0 / 0.68);
    --msgr-ink: 255 255 255;
    --msgr-surface: color-mix(in srgb, var(--dt_color-base-ter) 62%, transparent);
    --msgr-edges: inset 0 1px 0 rgb(255 255 255 / 0.1), inset 0 0 0 1px rgb(255 255 255 / 0.07);
    --msgr-lift: 0 4px 20px -4px rgb(0 0 0 / 0.48);
    --msgr-bubble-shadow: inset 0 1px 0 rgb(255 255 255 / 0.08), 0 1px 2px rgb(0 0 0 / 0.25);
    --msgr-wall: color-mix(in srgb, color-mix(in srgb, var(--dt_color-base-pry) 70%, #000) 93%, ${ACCENT});
    --msgr-doodles: ${tile("#ffffff")};
    --msgr-glow-a: 30%;
    --msgr-glow-b: 22%;
  }
  ${LIGHT} {
    --msgr-ink: 0 0 0;
    --msgr-surface: color-mix(in srgb, var(--dt_color-base-pry) 84%, transparent);
    --msgr-edges: inset 0 1px 0 rgb(255 255 255 / 0.7), inset 0 0 0 1px rgb(0 0 0 / 0.07);
    --msgr-lift: 0 4px 20px -4px rgb(20 24 36 / 0.16);
    --msgr-bubble-shadow: 0 1px 2px rgb(20 24 36 / 0.12);
    --msgr-wall: color-mix(in srgb, color-mix(in srgb, var(--dt_color-base-sec) 60%, #fff) 96%, ${ACCENT});
    --msgr-doodles: ${tile("#000000")};
    --msgr-glow-a: 16%;
    --msgr-glow-b: 12%;
  }
`;
var wallpaperCss = `
  .p-theme_background:not(.p-theme_background--contained) {
    background:
      var(--msgr-doodles) 0 0 / 360px 360px repeat,
      radial-gradient(1100px 760px at 12% 8%, color-mix(in srgb, var(--msgr-glow-1, ${ACCENT}) var(--msgr-glow-a), transparent), transparent 62%),
      radial-gradient(1000px 900px at 92% 96%, color-mix(in srgb, var(--msgr-glow-2, color-mix(in oklab, ${ACCENT} 55%, #d0306a)) var(--msgr-glow-b), transparent), transparent 60%),
      var(--msgr-wall) !important;
    background-blend-mode: soft-light, normal, normal, normal !important;
  }
  html .p-theme_background::after { background: transparent !important; }
  /* Slack dims the background of an unfocused window; on a light wallpaper that reads as grey. */
  .p-window--blurred .p-theme_background:not(#slick-none) { filter: none; }
  /* Slack lifts its light-mode panels with shadows that read as grey bands over the wallpaper. */
  .p-ia4_client .p-client_workspace__layout:not(#slick-none) { box-shadow: none; }
  .p-ia4_client .p-view_contents--primary:not(:has(.p-home_header--activity_inbox)) { box-shadow: none; }
  /* The top bar is see-through, so in light mode its ink is dark instead of Slack's white-on-theme. */
  ${LIGHT} .p-ia4_top_nav,
  ${LIGHT} .slick-cl__actions {
    --dt_color-theme-content-inv-pry: var(--dt_color-content-pry);
    --dt_color-theme-surf-inv-pry: rgb(0 0 0 / 0.07);
    --dt_color-theme-surf-inv-pry-hover: rgb(0 0 0 / 0.05);
    --dt_color-theme-surf-inv-sec: rgb(0 0 0 / 0.04);
  }
  .p-client_workspace__tabpanel { background: transparent !important; border-color: transparent !important; }
  .p-view_contents--primary,
  .p-view_contents--primary .p-message_pane,
  .p-view_contents--primary .p-view_header--primary-background,
  .p-workspace__primary_view_footer--float { background: transparent !important; }
  .p-message_pane .c-scrollbar__hider,
  .p-message_pane .c-message_list { background: transparent !important; }
  .p-message_pane .c-scrollbar__hider::before { display: none !important; }
`;
var glassCss = `
  ${glassPanel(".p-view_contents--sidebar", "4px 6px 8px 4px")}
  .p-view_contents--primary .p-view_header.p-view_header--primary-background {
    ${GLASS}
    box-sizing: border-box;
    width: calc(100% - 24px) !important;
    max-width: ${COLUMN};
    margin: 6px auto 4px;
    left: 0;
    right: 0;
    border-radius: 999px;
    border: 0 !important;
  }
  .p-view_contents--primary .p-view_header { border-bottom: 0 !important; }
  .p-view_contents--primary [data-qa='channel_tab_bar']:not(#slick-none) {
    ${GLASS}
    box-sizing: border-box;
    left: 0;
    right: 0;
    width: calc(100% - 24px) !important;
    max-width: ${COLUMN};
    margin-inline: auto;
    padding: 4px 8px;
    border-radius: 999px;
  }
  .p-view_contents--primary [data-qa='channel_tab_bar'] [role='tab']:not(#slick-none) {
    height: 30px;
    padding: 0 10px;
    border-radius: 10px;
    box-shadow: none !important;
  }
  .p-view_contents--primary [data-qa='channel_tab_bar'] [role='tab'][aria-selected='true']:not(#slick-none) {
    background: rgb(var(--msgr-ink) / 0.1) !important;
  }
  .p-message_pane .slick-msgr-row { max-width: ${COLUMN}; margin-inline: auto; }
  .p-message_pane_input_inner { max-width: ${COLUMN}; margin-inline: auto; }
  .p-message_pane_input_inner .p-message_input__input_container_unstyled:not(#slick-none) { ${GLASS} border: 0 !important; }

  .p-message_pane {
    --msgr-own: linear-gradient(160deg, color-mix(in srgb, ${ACCENT} 92%, #fff), color-mix(in srgb, ${ACCENT} 78%, #000)) !important;
    --msgr-other: color-mix(in srgb, var(--dt_color-base-ter) 80%, transparent) !important;
  }
  ${LIGHT} .p-message_pane { --msgr-other: var(--dt_color-base-pry) !important; }
  .p-message_pane .slick-msgr-row .c-message_kit__gutter__right {
    box-shadow: var(--msgr-bubble-shadow);
  }
  .p-message_pane .slick-msgr-own .c-message_kit__gutter__right { color: var(--msgr-on-accent); --msgr-own-fg: var(--msgr-on-accent); --msgr-time: var(--msgr-on-accent-dim); }
  .p-message_pane { --msgr-own-tail: color-mix(in srgb, ${ACCENT} 78%, #000); }
  .p-message_pane .slick-msgr-own .c-timestamp__label { color: var(--msgr-on-accent-dim) !important; }
  .p-message_pane .c-message_kit__avatar img,
  .p-message_pane .c-message_kit__avatar .c-base_icon { border-radius: 50% !important; }

  .p-window--blurred .p-ia4_client .p-ia4_top_nav:not(#slick-none) { opacity: 1; }
  .p-top_nav__search__container:not(#slick-none) {
    ${GLASS}
    border: 0 !important;
    border-radius: 999px !important;
  }
  .p-view_header .c-avatar img,
  .p-view_header .c-base_icon--image,
  .p-view_header .c-base_icon__width_only_container,
  .p-message_pane .c-message_kit__avatar .c-base_icon__width_only_container {
    border-radius: 50% !important;
    background: transparent !important;
  }
  .p-view_header .p-view_header__actions,
  .p-view_header .c-button--outline { background: transparent !important; }
  ${glassPanel(".p-view_contents--secondary", "4px 4px 8px 6px")}
  ${glassPanel(".p-view_contents--primary:has(.p-home_header--activity_inbox)", "4px 6px 8px 6px")}
  .p-view_contents--secondary .p-flexpane_header,
  .p-view_contents--secondary .c-virtual_list__item,
  .p-view_contents--secondary .c-message_kit__background:not(.c-message_kit__background--highlighted),
  .p-view_contents--secondary .p-threads_footer__input_container,
  .p-view_contents--secondary .p-threads_footer__input:not(#slick-none) { background: transparent !important; }
  .c-message_kit__background--labels--broadcast:not(#slick-none) { background: rgb(var(--msgr-ink) / 0.04) !important; }
  .p-threads_view:not(#slick-none),
  .p-drafts_page:not(#slick-none),
  .p-sent_page:not(#slick-none),
  .p-composer_page:not(#slick-none),
  .p-outbox_page__tab-menu:not(#slick-none),
  .p-activity_ia4_page__tab_menu--primary-background:not(#slick-none) { background: transparent !important; }
  .p-browse_page_education_card:not(#slick-none) { ${GLASS} border: 0 !important; }
  [data-qa='search_view']:not(#slick-none),
  .p-view_sidebar--list:not(#slick-none),
  .p-home_header--activity_inbox:not(#slick-none),
  [data-qa='activity-item-container'] [data-activity-row-layout]:not(#slick-none) { background: transparent !important; }
  [data-qa='activity-item-container']:hover [data-activity-row-layout]:not(#slick-none) { background: rgb(var(--msgr-ink) / 0.05) !important; }
  [data-qa='search_view'] > div:first-child:not(#slick-none),
  [data-qa='search_view'] div:has(> [data-qa='search_filters']):not(#slick-none) {
    background: color-mix(in srgb, var(--dt_color-base-pry) 70%, transparent) !important;
    backdrop-filter: blur(18px);
  }
  [data-qa='search_view'] [role='listitem']:not(#slick-none) {
    background-color: color-mix(in srgb, var(--dt_color-base-ter) 55%, transparent) !important;
  }
  .p-composer_page__subheader:not(#slick-none),
  .p-composer_page__subheader div:not(#slick-none) { background: transparent !important; }
  .p-composer_page__subheader,
  .p-composer_page__footer { box-sizing: border-box; width: 100%; max-width: ${COLUMN}; margin-inline: auto; }
  .p-composer_page__destination_options_list:not(#slick-none) { max-width: ${COLUMN}; }
  .p-composer_page__footer .p-message_input__input_container_unstyled:not(#slick-none) { ${GLASS} border: 0 !important; }
  .p-view_contents--primary .c-virtual_list__scroll_container:not(#slick-none),
  .p-sent_page_item:not(#slick-none),
  .p-drafts_page__draft:not(#slick-none) { background: transparent !important; }
  .p-sent_page_item:hover:not(#slick-none),
  .p-drafts_page__draft:hover:not(#slick-none) { background: rgb(var(--msgr-ink) / 0.05) !important; }
  .p-threads_view .c-virtual_list__item > * { max-width: ${COLUMN}; margin-inline: auto; }
  .p-threads_view .p-multi_thread_background:not(#slick-none) {
    background: color-mix(in srgb, var(--dt_color-base-ter) 55%, transparent) !important;
    border-radius: 16px;
  }
  .p-threads_view .p-multi_thread_background .c-message_kit__background:not(.c-message_kit__background--hovered):not(#slick-none) { background: transparent !important; }
  .p-view_contents--secondary .p-threads_footer__input .p-message_input__input_container_unstyled:not(#slick-none) { ${GLASS} border: 0 !important; }
  .p-top_nav__search { border-radius: 999px !important; }

  .slick-cl__avatar, .slick-cl__avatar img { border-radius: 50% !important; }
  .slick-cl__row--active { background: ${ACCENT} !important; }
  .slick-cl__row--active, .slick-cl__row--active .slick-cl__time, .slick-cl__row--active .slick-cl__preview, .slick-cl__row--active .slick-cl__sender { color: var(--msgr-on-accent) !important; }
  .slick-cl__badge { background: var(--msgr-badge, ${ACCENT}) !important; color: var(--msgr-badge-fg, #fff) !important; }
  .slick-cl__badge--muted { background: color-mix(in srgb, var(--cl-fg) 28%, transparent) !important; }
  .slick-cl__row--active .slick-cl__badge { background: var(--msgr-on-accent) !important; color: ${ACCENT} !important; }
  .slick-cl__folders {
    margin: 10px 8px 4px;
    padding: 3px;
    gap: 0;
    border: 0;
    border-radius: 999px;
    background: rgb(var(--msgr-ink) / 0.06);
    overflow-x: auto;
    scrollbar-width: none;
  }
  .slick-cl__folder {
    flex: 1 0 auto;
    padding: 6px 8px;
    border: 0 !important;
    border-radius: 999px;
    white-space: nowrap;
  }
  .slick-cl__folder--on { background: rgb(var(--msgr-ink) / 0.1); color: var(--cl-fg); }
`;

// avatars.ts
var STORAGE_KEY = "ballAvatars";
var IMAGE_KEYS = [
  "image_24",
  "image_32",
  "image_48",
  "image_72",
  "image_192",
  "image_512",
  "image_1024",
  "image_original"
];
var LETTER_192 = 6e3;
var PHOTO_192 = 12e3;
var LETTER_512 = 2e4;
var BallAvatars = class {
  constructor(api) {
    this.api = api;
  }
  api;
  verdicts = /* @__PURE__ */ new Map();
  seen = /* @__PURE__ */ new Set();
  queue = [];
  draining = false;
  stopped = false;
  sizes = /* @__PURE__ */ new Map();
  observer;
  unpatch;
  saveTimer;
  refreshTimer;
  async start() {
    const stored = await this.api.storage.get(STORAGE_KEY, {});
    if (this.stopped) return;
    for (const [key, ball] of Object.entries(stored)) this.verdicts.set(key, ball);
    this.observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const done = this.sizes.get(entry.name);
        if (!done) continue;
        this.sizes.delete(entry.name);
        done(entry.encodedBodySize);
      }
    });
    this.observer.observe({ type: "resource" });
    this.unpatch = this.api.redux.patchSlice("members", (id2, member) => this.map(id2, member));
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
  uriFor(id2) {
    if (typeof id2 !== "string" || !this.unpatch) return void 0;
    return this.ballFor(id2, this.api.redux.getRawState()?.members?.[id2]);
  }
  map(id2, member) {
    const uri = this.ballFor(id2, member);
    if (!uri) return member;
    return { ...member, profile: { ...member.profile, ...Object.fromEntries(IMAGE_KEYS.map((key) => [key, uri])) } };
  }
  ballFor(id2, member) {
    const profile = member?.profile;
    if (!profile || member.is_bot || member.is_app_user || member.deleted || id2 === "USLACKBOT") return void 0;
    if (profile.is_custom_image !== false) {
      const key = `${id2}:${profile.avatar_hash ?? ""}`;
      const verdict = this.verdicts.get(key);
      if (verdict === void 0) this.enqueue(key, profile);
      if (verdict !== true) return void 0;
    }
    const name = String(profile.real_name || profile.display_name || member.name || "");
    return ballUri(nameSeed(name) || id2, initials(name));
  }
  enqueue(key, profile) {
    if (this.seen.has(key) || typeof profile.image_192 !== "string") return;
    this.seen.add(key);
    this.queue.push({ key, profile });
    void this.drain();
  }
  async drain() {
    if (this.draining) return;
    this.draining = true;
    while (this.queue.length && !this.stopped) {
      const { key, profile } = this.queue.shift();
      const ball = await this.classify(profile);
      if (ball === void 0 || this.stopped) continue;
      this.verdicts.set(key, ball);
      this.schedule("save");
      if (ball) this.schedule("refresh");
    }
    this.draining = false;
  }
  async classify(profile) {
    const small = await this.size(profile.image_192);
    if (small === void 0) return void 0;
    if (small > PHOTO_192) return false;
    if (small >= LETTER_192) {
      if (typeof profile.image_512 !== "string") return false;
      const big = await this.size(profile.image_512);
      if (big === void 0) return void 0;
      if (big >= LETTER_512) return false;
    }
    return this.isSquare(profile.image_original);
  }
  async isSquare(url) {
    if (typeof url !== "string") return true;
    const image = new Image();
    image.src = url;
    try {
      await image.decode();
    } catch {
      return void 0;
    }
    return image.naturalWidth === image.naturalHeight;
  }
  /** Download size of a fresh copy: a cache hit reports no size, so the URL gets a marker. */
  size(url) {
    const marked = `${url}${url.includes("?") ? "&" : "?"}msgr-ball`;
    return new Promise((resolve) => {
      const finish = (size) => {
        clearTimeout(timer);
        this.sizes.delete(marked);
        resolve(size || void 0);
      };
      const timer = setTimeout(() => finish(void 0), 15e3);
      this.sizes.set(marked, finish);
      const image = new Image();
      image.onerror = () => finish(void 0);
      image.src = marked;
    });
  }
  schedule(what) {
    if (what === "save") {
      clearTimeout(this.saveTimer);
      this.saveTimer = setTimeout(
        () => void this.api.storage.set(STORAGE_KEY, Object.fromEntries(this.verdicts)),
        2e3
      );
    } else {
      clearTimeout(this.refreshTimer);
      this.refreshTimer = setTimeout(() => this.api.redux.refresh(), 400);
    }
  }
};

// chatlist/previews.ts
var STORAGE_KEY2 = "previews";
var MAX_STORED = 300;
var newer = (a, b) => !b || Number(a) > Number(b);
var PreviewStore = class {
  constructor(api, userName) {
    this.api = api;
    this.userName = userName;
  }
  api;
  userName;
  map = /* @__PURE__ */ new Map();
  listeners = /* @__PURE__ */ new Set();
  version = 0;
  saveTimer;
  fetching = /* @__PURE__ */ new Set();
  queue = [];
  draining = false;
  subscribe = (listener) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };
  getVersion = () => this.version;
  get(id2) {
    return this.map.get(id2);
  }
  async load() {
    const stored = await this.api.storage.get(STORAGE_KEY2, {});
    if (this.api.signal.aborted) return;
    for (const [id2, preview] of Object.entries(stored)) if (!this.map.has(id2)) this.map.set(id2, preview);
    this.changed(false);
  }
  /** Takes a message if it is newer than what we have. */
  offer(channelId, msg, force = false) {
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
    let cursor = "";
    for (let page = 0; page < 5 && !this.api.signal.aborted; page++) {
      const res = await this.api.userAPI("client.dms", { count: "100", ...cursor ? { cursor } : {} }, { signal: this.api.signal });
      for (const item of [...res.ims ?? [], ...res.mpims ?? []]) this.offer(item.id, item.message);
      cursor = res.response_metadata?.next_cursor ?? "";
      if (!cursor) break;
    }
  }
  /** Fetches the newest message of conversations whose latest ts we don't have yet. */
  want(ids) {
    for (const { id: id2, latest } of ids) {
      const current = this.map.get(id2);
      if (current && (!latest || !newer(latest, current.ts))) continue;
      if (this.fetching.has(id2)) continue;
      this.fetching.add(id2);
      this.queue.push(id2);
    }
    void this.drain();
  }
  async drain() {
    if (this.draining) return;
    this.draining = true;
    try {
      while (this.queue.length && !this.api.signal.aborted) {
        const id2 = this.queue.shift();
        try {
          const res = await this.api.userAPI(
            "conversations.history",
            { channel: id2, limit: "3" },
            { signal: this.api.signal }
          );
          const msg = res.messages?.find((m) => toPreview(m, this.userName));
          this.offer(id2, msg);
        } catch {
        }
        await new Promise((resolve) => setTimeout(resolve, 350));
      }
    } finally {
      this.draining = false;
    }
  }
  changed(persist) {
    this.version++;
    for (const listener of this.listeners) listener();
    if (!persist) return;
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => void this.save(), 2e3);
  }
  async save() {
    if (this.api.signal.aborted) return;
    const entries = [...this.map.entries()].sort((a, b) => Number(b[1].ts) - Number(a[1].ts)).slice(0, MAX_STORED);
    await this.api.storage.set(STORAGE_KEY2, Object.fromEntries(entries));
  }
  dispose() {
    clearTimeout(this.saveTimer);
    this.listeners.clear();
    this.queue = [];
  }
};

// styles.ts
var PANE = ".p-message_pane";
var ROW = `${PANE} .slick-msgr-row`;
var OWN = `${PANE} .slick-msgr-own`;
var TAILED_ONLY = ".slick-msgr-first:not(.slick-msgr-media):not(.slick-msgr-service)";
var TAILED = `${ROW}${TAILED_ONLY}`;
var TAIL = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 17"><path d="M6 17H0V0c.193 2.84.876 5.767 2.05 8.782.904 2.325 2.446 4.485 4.625 6.48A1 1 0 016 17z"/></svg>')}`;
var OTHER = `${PANE} .slick-msgr-other`;
var DM = `${PANE} .slick-msgr-dm`;
var PHOTO = `${PANE} .slick-msgr-photo`;
var MEDIA = `${PANE} .slick-msgr-media`;
var SERVICE = `${PANE} .slick-msgr-service`;
var NAME_COLORS = ["#e17076", "#faa774", "#a695e7", "#7bc862", "#6ec9cb", "#65aadd", "#ee7aae"];
var NAME_COLORS_LIGHT = ["#ca4841", "#ae611c", "#9156da", "#328519", "#277f96", "#2b79bb", "#c44685"];
var bubbleCss = `
  @property --msgr-fs { syntax: '<length>'; inherits: true; initial-value: 15px; }
  .p-message_pane {
    --msgr-other: color-mix(in srgb, var(--dt_color-content-pry) 9%, var(--dt_color-base-pry));
    --msgr-own: color-mix(in srgb, var(--dt_color-theme-base-pry) 58%, var(--dt_color-base-pry));
    --msgr-time: color-mix(in srgb, var(--dt_color-content-pry) 55%, transparent);
  }

  ${ROW}.c-message_kit__background:not(#slick-none) { padding: 1px 0 !important; background: transparent !important; }
  ${ROW}.slick-msgr-first { margin-top: 8px; }
  ${ROW} .c-message_kit__hover, ${ROW} .c-message_kit__actions { background: transparent !important; }
  ${ROW} .c-message_kit__gutter { align-items: flex-end; padding: 0 16px !important; gap: 10px; --msgr-fs: 1em; }

  ${ROW} .c-message_kit__gutter__right {
    position: relative;
    flex: 0 1 auto !important;
    width: fit-content;
    min-width: 72px;
    max-width: min(72%, 760px);
    display: flex;
    flex-direction: column;
    /* Spaces and <br>s between the parts would take a line; children get the size back from --msgr-fs, set a level up (1em here would be 0). */
    font-size: 0;
    margin: 0 !important;
    padding: 6px 11px 7px !important;
    border-radius: 15px;
    background: var(--msgr-other);
  }
  ${ROW} .p-rich_text_block { line-height: 1.375 !important; }
  ${ROW} .p-rich_text_block :is(.p-rich_text_section, li, blockquote) { line-height: inherit !important; }
  /* Telegram's tail, on the first bubble of a group: the one next to the avatar. */
  ${TAILED} .c-message_kit__gutter__right::before {
    content: '';
    position: absolute;
    bottom: 0;
    width: 9px;
    height: 17px;
    -webkit-mask: url("${TAIL}") center / 100% 100% no-repeat;
    mask: url("${TAIL}") center / 100% 100% no-repeat;
  }
  ${OTHER}${TAILED_ONLY} .c-message_kit__gutter__right { border-bottom-left-radius: 0; }
  ${OTHER}${TAILED_ONLY} .c-message_kit__gutter__right::before { left: -9px; background: var(--msgr-other); transform: scaleX(-1); }
  ${OWN}${TAILED_ONLY} .c-message_kit__gutter__right { border-bottom-right-radius: 0; }
  ${OWN}${TAILED_ONLY} .c-message_kit__gutter__right::before { right: -9px; background: var(--msgr-own-tail, var(--msgr-own)); }
  ${ROW} .c-message_kit__gutter__right > *, ${ROW} .c-message_kit__gutter__right > .slick-ignore-time > * { font-size: var(--msgr-fs); }
  ${OWN} .c-message_kit__gutter { flex-direction: row-reverse; }
  ${OWN} .c-message_kit__gutter__left { display: none; }
  ${OWN} .c-message_kit__gutter__right { background: var(--msgr-own); margin-left: auto; }
  ${OTHER}:not(.slick-msgr-first) .c-message_kit__gutter__right { border-top-left-radius: 6px; }
  ${OWN}:not(.slick-msgr-first) .c-message_kit__gutter__right { border-top-right-radius: 6px; }

  ${ROW} .c-message_kit__gutter__left { align-self: flex-start; }
  ${ROW}:not(.slick-msgr-first) .c-message_kit__gutter__left .c-timestamp { display: none; }

  ${ROW} .c-message__sender { font-size: 13px; }
  ${ROW} .c-message_kit__gutter__right > br { display: none; }
  ${OWN} .c-message__sender, ${DM} .c-message__sender, ${DM} .c-message_kit__gutter__left { display: none; }

  ${ROW} .c-message_kit__gutter__right > .slick-ignore-time > .c-timestamp,
  ${ROW} .c-message_kit__gutter__right > .c-message_kit__broadcast_preamble .c-timestamp,
  ${ROW} .c-message_kit__gutter__right > .c-timestamp {
    position: absolute;
    right: 10px;
    bottom: 4px;
    z-index: 1;
    line-height: 14px;
  }
  ${ROW} .c-message_kit__gutter__right > .slick-ignore-time > .c-timestamp .c-timestamp__label,
  ${ROW} .c-message_kit__gutter__right > .c-message_kit__broadcast_preamble .c-timestamp__label,
  ${ROW} .c-message_kit__gutter__right > .c-timestamp .c-timestamp__label {
    font-size: 11px !important;
    color: var(--msgr-time) !important;
  }
  ${ROW}.slick-msgr-first:not(.slick-msgr-tailless) .p-rich_text_block > :last-child::after {
    content: '';
    display: inline-block;
    width: 44px;
    height: 1px;
  }
  ${ROW}.slick-msgr-first .c-reaction_bar {
    padding-right: 40px;
  }
  /* The time sits in the bottom-right corner; text makes room with the spacer above, cards and files need a line of their own. */
  ${ROW}.slick-msgr-first .c-message_kit__gutter__right:not(:has(.p-rich_text_block)),
  ${ROW}.slick-msgr-first .c-message_kit__gutter__right:has(.c-message_kit__attachments, .c-files_container, .p-section_block, .p-actions_block, .p-image_block) {
    padding-bottom: 20px !important;
  }
  /* Theme link colors are picked for the page, not for the accent bubble. */
  ${OWN} .c-message__reply_bar .c-link--button:not(#slick-none),
  ${OWN} .c-message_kit__blocks a.c-link:not(#slick-none) {
    color: var(--msgr-own-fg, var(--dt_color-content-pry)) !important;
    text-decoration: underline;
    text-decoration-color: color-mix(in srgb, currentColor 55%, transparent);
  }

  /* Legacy app cards sit in an inline-size container and size from flex-basis 0, which together collapse a fit-content bubble to its min width. */
  ${ROW} .c-message_kit__attachments:has(.c-message_attachment) { container-type: normal !important; }
  ${ROW} .c-message_attachment__body { flex-basis: auto !important; }
  /* Shared messages wrap their content in another inline-size container (hashed class), with the same effect. */
  ${ROW} .c-message_attachment--full_card .c-message_attachment__body > div { container-type: normal !important; }
  /* Slack sizes a video from the width it measures (and caps its row at 115px), which a fit-content bubble keeps tiny:
     give video bubbles a width by shape and let the video fill it; its poster keeps the aspect. */
  /* Link cards drawn as gallery files (Jira, Drive) get the measured width too, which cuts their footer; 560px fits it in a wide theme font. */
  ${ROW} .c-files_container:has(.c-file_gallery__message_file) > div[style],
  ${ROW} .c-file_gallery:has(.c-file_gallery__message_file) { width: auto !important; }
  ${ROW} .c-file_gallery__message_file { width: 560px !important; max-width: 100% !important; }
  ${ROW} .c-file_gallery__message_file .p-autoclog__hook > div { max-width: 100% !important; }
  ${PANE} .slick-msgr-video .c-message_kit__gutter__right { width: min(72%, 460px); }
  ${PANE} .slick-msgr-video--square .c-message_kit__gutter__right { width: min(72%, 380px); }
  ${PANE} .slick-msgr-video--tall .c-message_kit__gutter__right { width: min(72%, 280px); }
  ${PANE} .slick-msgr-video .c-files_container > div[style],
  ${PANE} .slick-msgr-video .c-file_gallery:has(.p-video_message_file) { width: 100% !important; }
  ${PANE} .slick-msgr-video .p-video_message_file { width: 100% !important; max-width: 100% !important; height: auto !important; }
  ${PANE} .slick-msgr-video .p-video_message_file__poster,
  ${PANE} .slick-msgr-video .p-video_message_file video { width: 100% !important; height: auto !important; }
  ${PANE} .slick-msgr-video .p-video_message_file__poster { background-size: cover !important; }
  ${ROW} .c-message_kit__gutter__right .c-message_attachment,
  ${ROW} .c-message_kit__gutter__right .c-files_container { max-width: 100%; }

  /* Slack sizes a photo from the width it measures around it, which a fit-content bubble makes tiny, and its size container hides the photo's width: let the photo keep its own shape. */
  ${PHOTO} .c-files_container > div[style],
  ${PHOTO} .c-file_gallery,
  ${PHOTO} .c-file_gallery_image_file,
  ${PHOTO} .p-file_image_thumbnail__wrapper,
  ${PHOTO} .p-file_image_thumbnail__tiny_thumb_wrapper {
    width: max-content !important;
    height: auto !important;
  }
  ${PHOTO} .c-file_gallery_image_file,
  ${PHOTO} .p-file_image_thumbnail__wrapper { display: block; background: none !important; }
  ${PHOTO} .p-file_image_thumbnail__wrapper { container-type: normal !important; }
  ${PHOTO} .p-file_image_thumbnail__image {
    display: block;
    width: auto !important;
    height: auto !important;
    min-width: 160px;
    max-width: 420px !important;
    max-height: 440px !important;
    object-fit: cover;
  }

  /* A photo with no text is the bubble, as in Telegram: no name row, no padding, the time over the corner. */
  ${MEDIA} .c-message_kit__gutter__right:not(#slick-none) {
    padding: 0 !important;
    background: none !important;
    box-shadow: none !important;
    overflow: hidden;
  }
  ${MEDIA} .c-message_kit__file { display: none; }
  ${MEDIA} .c-file_gallery { margin-bottom: 0 !important; }
  ${MEDIA} .c-file_gallery_image_file::after,
  ${MEDIA} .p-file_image_thumbnail__wrapper::after { display: none !important; }
  ${MEDIA} .c-file_gallery_image_file > button { top: 6px !important; right: 6px !important; }
  ${MEDIA} .c-file_gallery_image_file,
  ${MEDIA} .p-file_image_thumbnail__wrapper,
  ${MEDIA} .p-file_image_thumbnail__tiny_thumb_wrapper { border-radius: 0 !important; }
  ${MEDIA}.slick-msgr-other.slick-msgr-first:not(.slick-msgr-dm) .c-message_kit__gutter__right:not(#slick-none) { background: var(--msgr-other) !important; }
  ${MEDIA} .c-message__sender { padding: 6px 12px 4px; }
  ${MEDIA} .c-reaction_bar { padding: 4px 8px 6px; }
  ${MEDIA} .c-message_kit__gutter__right > .slick-ignore-time > .c-timestamp {
    right: 8px;
    bottom: 8px;
    padding: 1px 7px;
    border-radius: 10px;
    background: rgb(0 0 0 / 0.5);
    line-height: 16px;
  }
  ${MEDIA} .c-message_kit__gutter__right > .slick-ignore-time > .c-timestamp .c-timestamp__label { color: #fff !important; }

  .c-message_list__day_divider .c-message_list__day_divider__line { display: none; }

  ${SERVICE} .c-message_kit__gutter:not(#slick-none) { justify-content: center; flex-direction: row; --msgr-fs: 12.5px; }
  ${SERVICE} .c-message_kit__gutter__left:not(#slick-none) { display: none; }
  ${SERVICE} .c-message_kit__gutter__right:not(#slick-none) {
    min-width: 0;
    max-width: min(80%, 560px);
    margin: 0 auto !important;
    padding: 3px 12px !important;
    border-radius: 14px;
    background: rgb(0 0 0 / 0.32) !important;
    backdrop-filter: blur(10px);
    box-shadow: none !important;
    text-align: center;
  }
  ${SERVICE} .c-message__body * { font-size: var(--msgr-fs) !important; justify-content: center; text-align: center !important; color: #fff !important; }
  ${SERVICE} .c-message__body time { display: none !important; }
`;
var nameColorCss = [
  ...NAME_COLORS.map(
    (color, i) => `${PANE} .slick-msgr-c${i} .c-message__sender_button { color: ${color} !important; }`
  ),
  ...NAME_COLORS_LIGHT.map(
    (color, i) => `${LIGHT} ${PANE} .slick-msgr-c${i} .c-message__sender_button { color: ${color} !important; }`
  )
].join("\n");
var railCss = `
  .p-client_workspace_wrapper { grid-template-columns: 56px minmax(0, 1fr) !important; }
  .p-tab_rail { width: 56px !important; row-gap: 8px !important; }
  .p-tab_rail__button__label { display: none !important; }
  .p-control_strip { width: 56px !important; }
`;
var noRailCss = `
  .p-client_workspace_wrapper { grid-template-columns: 4px minmax(0, 1fr) !important; }
  .p-tab_rail { display: none !important; }
  .p-control_strip {
    top: 6px !important;
    bottom: auto !important;
    left: var(--msgr-inset) !important;
    width: auto !important;
    height: 28px !important;
    padding: 0 !important;
    flex-direction: row !important;
    z-index: 1001;
    -webkit-app-region: no-drag;
  }
  .p-control_strip > :not(:has([data-qa=user-button])) { display: none !important; }
  .slick-cl__actions { left: calc(var(--msgr-inset) + 38px); }
  .p-control_strip [data-qa=user-button],
  .p-control_strip .p-ia__nav__user {
    position: relative;
    width: 28px !important;
    height: 28px !important;
    padding: 0 !important;
    margin: 0 !important;
  }
  /* A custom status (e.g. In a meeting) stacks above the photo in the rail; here it becomes a corner badge. */
  .p-control_strip .p-ia__nav__user__status_icon {
    position: absolute !important;
    top: -4px;
    right: -8px;
    z-index: 2;
    margin: 0 !important;
    transform: none !important;
    width: 16px !important;
    height: 16px !important;
    padding: 0 !important;
    background: none !important;
    display: grid !important;
    place-items: center;
  }
  /* Round like every other avatar; a round notch replaces Slack's square one for the presence dot. */
  .p-control_strip .p-ia__nav__user__avatar .c-base_icon__width_only_container,
  .p-control_strip .p-ia__nav__user__avatar .c-base_icon {
    border-radius: 50% !important;
    clip-path: none !important;
  }
  .p-control_strip .p-ia__nav__user__avatar .c-base_icon__width_only_container {
    -webkit-mask: radial-gradient(circle at 24.9px 24.9px, transparent 5.6px, #000 6.1px);
    mask: radial-gradient(circle at 24.9px 24.9px, transparent 5.6px, #000 6.1px);
  }
  .p-control_strip .p-ia__nav__user__status_icon .c-emoji,
  .p-control_strip .p-ia__nav__user__status_icon img { width: 14px !important; height: 14px !important; }
  .p-control_strip .c-avatar {
    --avatar-image-size: 28px !important;
    width: 28px !important;
    height: 28px !important;
  }
  .p-control_strip .c-avatar .c-base_icon__width_only_container,
  .p-control_strip .c-avatar img {
    width: 28px !important;
    height: 28px !important;
    background: transparent !important;
  }
`;
var TAB_BAR = "[data-qa=channel_tab_bar]";
var tabsCss = `
  div:has(> ${TAB_BAR}) { position: relative; }
  ${TAB_BAR}:has([data-qa=channel][aria-selected=true]) {
    position: absolute !important;
    top: 100%;
    left: 0;
    right: 0;
    z-index: 20;
    opacity: 0;
    pointer-events: none;
    transition: opacity 120ms ease;
    background: color-mix(in srgb, var(--dt_color-base-pry) 82%, transparent);
    backdrop-filter: blur(12px);
  }
  div:has(> ${TAB_BAR}):hover > ${TAB_BAR},
  div:has(> ${TAB_BAR}):focus-within > ${TAB_BAR} { opacity: 1; pointer-events: auto; }
`;
var SEND_ICON = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M4.5 4.2 20 12 4.5 19.8 6.9 12Z" fill="#000" stroke="#000" stroke-width="2" stroke-linejoin="round"/></svg>'
)}`;
var composerCss = `
  .p-message_input__input_container_unstyled.c-wysiwyg_container {
    padding: 4px !important;
    border-radius: 26px !important;
    border-color: transparent !important;
    background: color-mix(in srgb, var(--dt_color-content-pry) 7%, var(--dt_color-base-pry)) !important;
    box-shadow: 0 1px 6px rgb(0 0 0 / 0.18);
  }
  .p-message_input__input_container_unstyled .c-wysiwyg_container__formatting {
    border-radius: 22px 22px 0 0 !important;
    background: transparent !important;
    padding-left: 8px;
  }
  .p-message_input__input_container_unstyled .c-wysiwyg_container__send_button--with_options {
    display: inline-flex;
    align-items: center;
    gap: 2px;
  }
  .p-message_input__input_container_unstyled .c-wysiwyg_container__button--send:not(#slick-none) {
    width: 36px;
    height: 36px;
    padding: 0;
    display: grid;
    place-items: center;
    border-radius: 50% !important;
    transition: background-color 0.15s, color 0.15s;
  }
  /* Telegram's send button: a filled accent circle once there is something to send. */
  .p-message_input__input_container_unstyled .c-wysiwyg_container__button--send:not([aria-disabled='true']):not(#slick-none) {
    background: var(--dt_color-theme-base-pry) !important;
    color: var(--msgr-on-accent) !important;
    box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.25);
  }
  .p-message_input__input_container_unstyled .c-wysiwyg_container__button--send[aria-disabled='true']:not(#slick-none) {
    background: transparent !important;
    color: var(--dt_color-content-ter, currentColor) !important;
  }
  .p-message_input__input_container_unstyled .c-wysiwyg_container__button--send svg,
  .p-message_input__input_container_unstyled .c-wysiwyg_container__button--send::after { display: none; }
  .p-message_input__input_container_unstyled .c-wysiwyg_container__button--send::before {
    content: '';
    width: 18px;
    height: 18px;
    margin-left: 2px;
    background: currentColor;
    -webkit-mask: url("${SEND_ICON}") center / contain no-repeat;
    mask: url("${SEND_ICON}") center / contain no-repeat;
  }
  .p-message_input__input_container_unstyled [data-qa='texty_send_options_button']:not(#slick-none) {
    width: 18px;
    min-width: 0;
    height: 28px;
    padding: 0;
    border-radius: 6px !important;
    background: transparent !important;
    box-shadow: none !important;
    color: var(--dt_color-content-ter, currentColor);
  }
  .p-message_input__input_container_unstyled [data-qa='texty_send_options_button']:hover:not(#slick-none) {
    color: var(--dt_color-content-pry);
    background: color-mix(in srgb, var(--dt_color-content-pry) 8%, transparent) !important;
  }
`;
var TILES = [
  ["#ff9a8b", "#e5606c"],
  ["#ffc777", "#f2994a"],
  ["#b39dfa", "#7b68ee"],
  ["#9ad48a", "#4caf6a"],
  ["#7fe0d4", "#2fb5a5"],
  ["#8cc8ff", "#3d8fe0"],
  ["#f3a6d9", "#d4589f"]
];
var chatListCss = `
  .p-sidebar_text_filter_input_header { display: none !important; }
  .slick-cl {
    --cl-fg: var(--dt_color-theme-content-pry, #fff);
    --cl-dim: color-mix(in srgb, var(--cl-fg) 62%, transparent);
    --cl-hover: color-mix(in srgb, var(--cl-fg) 7%, transparent);
    --cl-accent: color-mix(in srgb, var(--dt_color-theme-base-pry) 58%, var(--dt_color-base-pry));
    flex: 1 1 0;
    min-height: 0;
    display: flex;
    flex-direction: column;
    color: var(--cl-fg);
  }
  .p-ia4_sidebar_header { display: none !important; }
  .slick-cl__actions {
    position: fixed;
    top: 7px;
    left: var(--msgr-inset);
    z-index: 1001;
    display: flex;
    gap: 2px;
    -webkit-app-region: no-drag;
  }
  /* Same box, ink and hover as Slack's own top-bar buttons (history, back, forward). */
  .slick-cl__icon {
    width: 26px;
    height: 26px;
    display: grid;
    place-items: center;
    padding: 0;
    border: 0;
    border-radius: 4px;
    background: transparent;
    color: var(--dt_color-theme-content-inv-pry, var(--cl-fg));
    cursor: pointer;
  }
  .slick-cl__icon:hover { background: var(--dt_color-theme-surf-inv-pry, var(--cl-hover)); }
  .slick-cl__folders {
    display: flex;
    gap: 2px;
    padding: 4px 10px 0;
    border-bottom: 1px solid color-mix(in srgb, var(--cl-fg) 10%, transparent);
    overflow-x: auto;
    scrollbar-width: none;
  }
  .slick-cl__folder {
    flex: none;
    white-space: nowrap;
    padding: 8px 8px 7px;
    border: 0;
    border-bottom: 2px solid transparent;
    background: transparent;
    color: var(--cl-dim);
    font: inherit;
    font-size: 13px;
    cursor: pointer;
  }
  .slick-cl__folder:hover { color: var(--cl-fg); }
  .slick-cl__folder--on { color: var(--cl-fg); font-weight: 600; border-bottom-color: var(--dt_color-theme-base-pry); }
  .slick-cl__list { flex: 1 1 0; min-height: 0; overflow-y: auto; padding: 6px 6px 12px; }
  .slick-cl__row {
    display: grid;
    grid-template-columns: 54px minmax(0, 1fr) auto;
    grid-template-rows: 27px 27px;
    column-gap: 10px;
    align-items: center;
    padding: 9px;
    border-radius: 22px;
    cursor: pointer;
    outline: none;
  }
  .slick-cl__row + .slick-cl__row { margin-top: 3px; }
  .slick-cl__row:hover, .slick-cl__row:focus-visible { background: var(--cl-hover); }
  .slick-cl__row--active, .slick-cl__row--active:hover { background: var(--cl-accent); }
  .slick-cl__row--active .slick-cl__preview, .slick-cl__row--active .slick-cl__time { color: color-mix(in srgb, #fff 80%, transparent); }
  .slick-cl__avatar {
    grid-row: 1 / span 2;
    position: relative;
    width: 54px;
    height: 54px;
    border-radius: 14px;
  }
  .slick-cl__avatar img { width: 100%; height: 100%; border-radius: inherit; object-fit: cover; display: block; }
  .slick-cl__avatar--pair img { position: absolute; width: 38px; height: 38px; border-radius: 10px; }
  .slick-cl__avatar--pair img:first-child { top: 0; left: 0; }
  .slick-cl__avatar--pair img:last-child { right: 0; bottom: 0; box-shadow: 0 0 0 2px var(--dt_color-theme-base-inv-pry, #222); }
  .slick-cl__avatar--tile {
    display: grid;
    place-items: center;
    color: #fff;
    font-weight: 700;
    font-size: 19px;
    letter-spacing: 0.02em;
    text-shadow: 0 1px 2px rgb(0 0 0 / 0.15);
  }
  ${TILES.map(([a, b], i) => `.slick-cl__tile${i} { background: linear-gradient(160deg, ${a}, ${b}); }`).join("\n  ")}
  .slick-cl__online {
    position: absolute;
    right: -1px;
    bottom: -1px;
    width: 13px;
    height: 13px;
    border-radius: 50%;
    background: #4cc76a;
    box-shadow: 0 0 0 2.5px var(--dt_color-theme-base-inv-pry, #222);
  }
  .slick-cl__name {
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
    font-size: 16px;
    font-weight: 600;
  }
  .slick-cl__name span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .slick-cl__name svg { flex: none; opacity: 0.6; }
  .slick-cl__time { justify-self: end; font-size: 12px; color: var(--cl-dim); }
  .slick-cl__row--unread .slick-cl__time { color: var(--dt_color-theme-base-pry); }
  .slick-cl__preview {
    min-width: 0;
    font-size: 15px;
    color: var(--cl-dim);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .slick-cl__sender { color: var(--cl-fg); }
  .slick-cl__badge {
    justify-self: end;
    min-width: 22px;
    height: 22px;
    padding: 0 7px;
    border-radius: 11px;
    display: grid;
    place-items: center;
    background: color-mix(in srgb, var(--dt_color-theme-base-pry) 85%, #fff);
    color: var(--dt_color-base-pry, #1d1d1d);
    font-size: 12px;
    font-weight: 700;
  }
  .slick-cl__row--active .slick-cl__badge { background: #fff; color: var(--cl-accent); }
  .slick-cl__badge--muted { background: color-mix(in srgb, var(--cl-fg) 28%, transparent); }
  .slick-cl__empty { padding: 32px 0; text-align: center; color: var(--cl-dim); font-size: 13px; }
`;
var BALL = "img[src*='msgr-ball']";
var ballCss = `
  ${BALL}:not(#slick-none),
  :is(.c-base_icon__width_only_container, .p-r_member_profile__avatar__img_container):has(${BALL}):not(#slick-none) {
    background: transparent !important;
    border-radius: 50% !important;
  }
`;
var platformCss = () => `:root { --msgr-inset: ${/Mac/i.test(navigator.platform) ? "84px" : "12px"}; }`;
var popoverFixCss = `
  .ReactModal__Content.popover:has(> * > .c-menu) {
    background: transparent !important;
    border-color: transparent !important;
  }
`;

// index.tsx
var SERVICE_SUBTYPES = new Set(
  ["join", "leave", "topic", "purpose", "name", "archive", "unarchive"].flatMap((kind) => [
    `channel_${kind}`,
    `group_${kind}`
  ])
);
var colorIndex = (id2) => {
  let h = 0;
  for (let i = 0; i < id2.length; i++) h = h * 31 + id2.charCodeAt(i) | 0;
  return Math.abs(h) % NAME_COLORS.length;
};
var Messenger = class extends import_slick.SlickPlugin {
  static id = id;
  static pluginName = pluginName;
  static description = description;
  static category = category;
  static defaultEnabled = defaultEnabled;
  static settings = settings;
  static requiredAPIs = ["members", "redux", "rtm"];
  previews;
  glassFilter;
  balls;
  start() {
    this.api.setStyle(platformCss(), "platform");
    this.api.setStyle(popoverFixCss, "popover");
    if (this.config.bubbles) this.patchBubbles();
    if (this.config.chatList) this.startChatList();
    if (this.config.hideRail) this.api.setStyle(noRailCss, "rail");
    else if (this.config.slimRail) this.api.setStyle(railCss, "rail");
    if (this.config.tabsOnHover) this.api.setStyle(tabsCss, "tabs");
    if (this.config.roundComposer) this.api.setStyle(composerCss, "composer");
    this.api.setStyle(modeCss, "mode");
    if (this.config.wallpaper) this.api.setStyle(wallpaperCss, "wallpaper");
    if (this.config.ballAvatars) {
      this.api.setStyle(ballCss, "balls");
      const balls = new BallAvatars(this.api);
      this.balls = balls;
      void balls.start().catch((error) => this.log("could not start ball avatars", error));
      this.api.patchComponent(
        "BaseAvatar",
        (Original) => (props) => {
          const uri = balls.uriFor(props.userId);
          return uri ? /* @__PURE__ */ React.createElement(Original, { ...props, imageUrl: uri, imageUrl2x: uri }) : /* @__PURE__ */ React.createElement(Original, { ...props });
        }
      );
    }
    if (this.config.glass) {
      this.api.setStyle(glassCss, "glass");
      const holder = document.createElement("div");
      holder.innerHTML = glassFilterSvg;
      this.glassFilter = holder.firstElementChild ?? void 0;
      if (this.glassFilter) document.body.append(this.glassFilter);
    }
    if (this.config.hideTranslate) {
      this.api.patchComponent("MessageWrapper", (Original) => (props) => /* @__PURE__ */ React.createElement(Original, { ...props, isAiTranslationEnabled: false }));
    }
  }
  stop() {
    this.glassFilter?.remove();
    this.glassFilter = void 0;
    this.previews?.dispose();
    this.previews = void 0;
    this.balls?.stop();
    this.balls = void 0;
  }
  startChatList() {
    const members = () => this.api.redux.getRawState()?.members;
    const userName = (id2) => {
      const m = members()?.[id2];
      return m?.profile?.display_name || m?.profile?.real_name || m?.real_name || void 0;
    };
    const previews = new PreviewStore(
      { userAPI: this.api.userAPI, storage: this.api.storage, signal: this.api.signal },
      userName
    );
    this.previews = previews;
    let slackIcon;
    void this.api.waitForComponent("SvgIconPrimitive").then((icon) => slackIcon = icon);
    const ChatList = createChatList({
      redux: this.api.redux,
      previews,
      selfId: () => this.api.members.getCurrentMemberId(),
      balls: !!this.config.ballAvatars,
      slackIcon: () => slackIcon
    });
    this.api.patchComponent("ChannelSidebar", () => () => /* @__PURE__ */ React.createElement(ChatList, null));
    this.api.patchComponent(
      "BaseSearch",
      (Original) => (props) => /* @__PURE__ */ React.createElement(
        Original,
        {
          ...props,
          omniswitcherQuExperimentPlaceholderText: props.omniswitcherQuExperimentPlaceholderText || strings().search
        }
      )
    );
    this.api.setStyle(chatListCss, "chatlist");
    this.api.rtm.on("message", (event) => {
      const channel = typeof event.channel === "string" ? event.channel : void 0;
      if (channel) previews.offer(channel, event);
    });
    void previews.load().then(() => previews.fetchDms()).catch((error) => this.log("could not load chat previews", error));
  }
  hasReactions(channelId, ts) {
    const list = this.api.redux.getRawState()?.reactions?.[`message-${ts}-${channelId}`];
    return Array.isArray(list) && list.length > 0;
  }
  patchBubbles() {
    this.api.patchComponent("Message", (Original) => (props) => {
      const msg = props.msg;
      const self = this.api.members.getCurrentMemberId();
      if (!msg?.ts || !props.channelId) return /* @__PURE__ */ React.createElement(Original, { ...props });
      const sender = typeof msg.user === "string" ? msg.user : typeof msg.bot_id === "string" ? msg.bot_id : "";
      const own = !!self && sender === self;
      const images = this.imageCount(msg);
      const classes = [
        props.className,
        "slick-msgr-row",
        own ? "slick-msgr-own" : "slick-msgr-other",
        SERVICE_SUBTYPES.has(msg.subtype ?? "") && "slick-msgr-service",
        (Number(msg.reply_count) > 0 || Array.isArray(msg.files) && msg.files.length > 0 || this.hasReactions(props.channelId, msg.ts) || !!msg.attachments?.length) && "slick-msgr-tailless",
        !props.adjacent && "slick-msgr-first",
        props.channelId.startsWith("D") && "slick-msgr-dm",
        sender && `slick-msgr-c${colorIndex(sender)}`,
        images === 1 && "slick-msgr-photo",
        images > 0 && !msg.text && !msg.attachments?.length && "slick-msgr-media",
        this.videoShape(msg)
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ React.createElement(Original, { ...props, className: classes });
    });
    this.api.setStyle(bubbleCss + nameColorCss, "bubbles");
  }
  /** The row class for a video's shape, from the message's files or a shared message's, so CSS can give it a width that keeps it under ~440px tall. */
  videoShape(msg) {
    const attachments = Array.isArray(msg.attachments) ? msg.attachments : [];
    const files = [
      ...Array.isArray(msg.files) ? msg.files : [],
      ...attachments.flatMap((a) => a?.files ?? [])
    ];
    if (!files.length) return void 0;
    const slice = this.api.redux.getRawState()?.files;
    for (const file of files) {
      const info = typeof file === "string" ? slice?.[file] : file;
      if (typeof info?.mimetype !== "string" || !info.mimetype.startsWith("video/")) continue;
      const w = Number(info.thumb_video_w ?? info.original_w);
      const h = Number(info.thumb_video_h ?? info.original_h);
      if (!(w > 0 && h > 0)) return "slick-msgr-video";
      return h / w > 1.2 ? "slick-msgr-video slick-msgr-video--tall" : h / w > 0.8 ? "slick-msgr-video slick-msgr-video--square" : "slick-msgr-video";
    }
    return void 0;
  }
  /** Images in the message, or 0 when any file is not an image. Messages carry file ids; the files slice has the types. */
  imageCount(msg) {
    const files = Array.isArray(msg.files) ? msg.files : [];
    if (!files.length) return 0;
    const slice = this.api.redux.getRawState()?.files;
    const isImage = (file) => {
      const info = typeof file === "string" ? slice?.[file] : file;
      return typeof info?.mimetype === "string" && info.mimetype.startsWith("image/");
    };
    return files.every(isImage) ? files.length : 0;
  }
};
return module.exports.default;
});

//# sourceURL=slick:///plugins/Messenger.js
