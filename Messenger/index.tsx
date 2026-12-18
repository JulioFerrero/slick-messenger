import { SlickPlugin, type SlackMessage } from '$slick';
import * as meta from './meta.ts';
import { createChatList, strings } from './chatlist/ChatList.tsx';
import { glassCss, glassFilterSvg, modeCss, wallpaperCss } from './glass.ts';
import { BallAvatars } from './avatars.ts';
import { PreviewStore } from './chatlist/previews.ts';
import {
  NAME_COLORS,
  ballCss,
  bubbleCss,
  chatListCss,
  composerCss,
  nameColorCss,
  noRailCss,
  platformCss,
  popoverFixCss,
  railCss,
  tabsCss,
} from './styles.ts';

const SERVICE_SUBTYPES = new Set(
  ['join', 'leave', 'topic', 'purpose', 'name', 'archive', 'unarchive'].flatMap((kind) => [
    `channel_${kind}`,
    `group_${kind}`,
  ]),
);

type MessageProps = { msg?: SlackMessage; channelId?: string; adjacent?: boolean; className?: string };
type WrapperProps = { viewContext?: string; isAiTranslationEnabled?: boolean };

const colorIndex = (id: string) => {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return Math.abs(h) % NAME_COLORS.length;
};

export default class Messenger extends SlickPlugin<typeof meta.settings> {
  static readonly id = meta.id;
  static readonly pluginName = meta.pluginName;
  static readonly description = meta.description;
  static readonly category = meta.category;
  static readonly defaultEnabled = meta.defaultEnabled;
  static readonly settings = meta.settings;
  static readonly requiredAPIs = ['members', 'redux', 'rtm'] as const;

  private previews: PreviewStore | undefined;
  private glassFilter: Element | undefined;
  private balls: BallAvatars | undefined;

  start() {
    this.api.setStyle(platformCss(), 'platform');
    this.api.setStyle(popoverFixCss, 'popover');
    if (this.config.bubbles) this.patchBubbles();
    if (this.config.chatList) this.startChatList();
    if (this.config.hideRail) this.api.setStyle(noRailCss, 'rail');
    else if (this.config.slimRail) this.api.setStyle(railCss, 'rail');
    if (this.config.tabsOnHover) this.api.setStyle(tabsCss, 'tabs');
    if (this.config.roundComposer) this.api.setStyle(composerCss, 'composer');
    this.api.setStyle(modeCss, 'mode');
    if (this.config.wallpaper) this.api.setStyle(wallpaperCss, 'wallpaper');
    if (this.config.ballAvatars) {
      this.api.setStyle(ballCss, 'balls');
      const balls = new BallAvatars(this.api);
      this.balls = balls;
      void balls.start().catch((error) => this.log('could not start ball avatars', error));
      this.api.patchComponent<{ userId?: string; imageUrl?: string; imageUrl2x?: string }>(
        'BaseAvatar',
        (Original) => (props) => {
          const uri = balls.uriFor(props.userId);
          return uri ? <Original {...props} imageUrl={uri} imageUrl2x={uri} /> : <Original {...props} />;
        },
      );
    }
    if (this.config.glass) {
      this.api.setStyle(glassCss, 'glass');
      const holder = document.createElement('div');
      holder.innerHTML = glassFilterSvg;
      this.glassFilter = holder.firstElementChild ?? undefined;
      if (this.glassFilter) document.body.append(this.glassFilter);
    }
    if (this.config.hideTranslate) {
      this.api.patchComponent<WrapperProps>('MessageWrapper', (Original) => (props) => (
        <Original {...props} isAiTranslationEnabled={false} />
      ));
    }
  }

  stop() {
    this.glassFilter?.remove();
    this.glassFilter = undefined;
    this.previews?.dispose();
    this.previews = undefined;
    this.balls?.stop();
    this.balls = undefined;
  }

  private startChatList() {
    const members = () => this.api.redux.getRawState()?.members;
    const userName = (id: string) => {
      const m = members()?.[id];
      return m?.profile?.display_name || m?.profile?.real_name || m?.real_name || undefined;
    };
    const previews = new PreviewStore(
      { userAPI: this.api.userAPI, storage: this.api.storage, signal: this.api.signal },
      userName,
    );
    this.previews = previews;
    let slackIcon: React.ComponentType<{ name: string; size?: string }> | undefined;
    void this.api
      .waitForComponent<{ name: string; size?: string }>('SvgIconPrimitive')
      .then((icon) => (slackIcon = icon));
    const ChatList = createChatList({
      redux: this.api.redux,
      previews,
      selfId: () => this.api.members.getCurrentMemberId(),
      balls: !!this.config.ballAvatars,
      slackIcon: () => slackIcon,
    });
    this.api.patchComponent('ChannelSidebar', () => () => <ChatList />);
    // One search: Slack's, without the workspace name in its placeholder.
    this.api.patchComponent<{ omniswitcherQuExperimentPlaceholderText?: string }>(
      'BaseSearch',
      (Original) => (props) => (
        <Original
          {...props}
          omniswitcherQuExperimentPlaceholderText={props.omniswitcherQuExperimentPlaceholderText || strings().search}
        />
      ),
    );
    this.api.setStyle(chatListCss, 'chatlist');
    this.api.rtm.on('message', (event) => {
      const channel = typeof event.channel === 'string' ? event.channel : undefined;
      if (channel) previews.offer(channel, event as Record<string, unknown>);
    });
    void previews
      .load()
      .then(() => previews.fetchDms())
      .catch((error) => this.log('could not load chat previews', error));
  }

  private hasReactions(channelId: string, ts: string) {
    const list = this.api.redux.getRawState()?.reactions?.[`message-${ts}-${channelId}`];
    return Array.isArray(list) && list.length > 0;
  }

  private patchBubbles() {
    this.api.patchComponent<MessageProps>('Message', (Original) => (props) => {
      const msg = props.msg;
      const self = this.api.members.getCurrentMemberId();
      if (!msg?.ts || !props.channelId) return <Original {...props} />;
      const sender = typeof msg.user === 'string' ? msg.user : typeof msg.bot_id === 'string' ? msg.bot_id : '';
      const own = !!self && sender === self;
      const images = this.imageCount(msg);
      const classes = [
        props.className,
        'slick-msgr-row',
        own ? 'slick-msgr-own' : 'slick-msgr-other',
        SERVICE_SUBTYPES.has(msg.subtype ?? '') && 'slick-msgr-service',
        (Number(msg.reply_count) > 0 ||
          (Array.isArray(msg.files) && msg.files.length > 0) ||
          this.hasReactions(props.channelId, msg.ts) ||
          !!msg.attachments?.length) &&
          'slick-msgr-tailless',
        !props.adjacent && 'slick-msgr-first',
        props.channelId.startsWith('D') && 'slick-msgr-dm',
        sender && `slick-msgr-c${colorIndex(sender)}`,
        images === 1 && 'slick-msgr-photo',
        images > 0 && !msg.text && !msg.attachments?.length && 'slick-msgr-media',
        this.videoShape(msg),
      ]
        .filter(Boolean)
        .join(' ');
      return <Original {...props} className={classes} />;
    });
    this.api.setStyle(bubbleCss + nameColorCss, 'bubbles');
  }

  /** The row class for a video's shape, from the message's files or a shared message's, so CSS can give it a width that keeps it under ~440px tall. */
  private videoShape(msg: SlackMessage): string | undefined {
    const attachments = (Array.isArray(msg.attachments) ? msg.attachments : []) as Array<{ files?: unknown[] }>;
    const files: unknown[] = [
      ...(Array.isArray(msg.files) ? msg.files : []),
      ...attachments.flatMap((a) => a?.files ?? []),
    ];
    if (!files.length) return undefined;
    const slice = this.api.redux.getRawState()?.files;
    for (const file of files) {
      const info = typeof file === 'string' ? slice?.[file] : file;
      if (typeof info?.mimetype !== 'string' || !info.mimetype.startsWith('video/')) continue;
      const w = Number(info.thumb_video_w ?? info.original_w);
      const h = Number(info.thumb_video_h ?? info.original_h);
      if (!(w > 0 && h > 0)) return 'slick-msgr-video';
      return h / w > 1.2
        ? 'slick-msgr-video slick-msgr-video--tall'
        : h / w > 0.8
          ? 'slick-msgr-video slick-msgr-video--square'
          : 'slick-msgr-video';
    }
    return undefined;
  }

  /** Images in the message, or 0 when any file is not an image. Messages carry file ids; the files slice has the types. */
  private imageCount(msg: SlackMessage) {
    const files: unknown[] = Array.isArray(msg.files) ? msg.files : [];
    if (!files.length) return 0;
    const slice = this.api.redux.getRawState()?.files;
    const isImage = (file: unknown) => {
      const info = typeof file === 'string' ? slice?.[file] : file;
      return typeof info?.mimetype === 'string' && info.mimetype.startsWith('image/');
    };
    return files.every(isImage) ? files.length : 0;
  }
}
