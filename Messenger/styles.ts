import { LIGHT } from './glass.ts';
const PANE = '.p-message_pane';
const ROW = `${PANE} .slick-msgr-row`;
const OWN = `${PANE} .slick-msgr-own`;
const TAILED_ONLY = '.slick-msgr-first:not(.slick-msgr-media):not(.slick-msgr-service)';
const TAILED = `${ROW}${TAILED_ONLY}`;
const TAIL = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 17"><path d="M6 17H0V0c.193 2.84.876 5.767 2.05 8.782.904 2.325 2.446 4.485 4.625 6.48A1 1 0 016 17z"/></svg>')}`;
const OTHER = `${PANE} .slick-msgr-other`;
const DM = `${PANE} .slick-msgr-dm`;
const PHOTO = `${PANE} .slick-msgr-photo`;
const MEDIA = `${PANE} .slick-msgr-media`;
const SERVICE = `${PANE} .slick-msgr-service`;

export const NAME_COLORS = ['#e17076', '#faa774', '#a695e7', '#7bc862', '#6ec9cb', '#65aadd', '#ee7aae'];
// Same hues as Telegram's light names, darkened to at least 4.6:1 on a white bubble.
const NAME_COLORS_LIGHT = ['#ca4841', '#ae611c', '#9156da', '#328519', '#277f96', '#2b79bb', '#c44685'];

export const bubbleCss = `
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

export const nameColorCss = [
  ...NAME_COLORS.map(
    (color, i) => `${PANE} .slick-msgr-c${i} .c-message__sender_button { color: ${color} !important; }`,
  ),
  ...NAME_COLORS_LIGHT.map(
    (color, i) => `${LIGHT} ${PANE} .slick-msgr-c${i} .c-message__sender_button { color: ${color} !important; }`,
  ),
].join('\n');

export const railCss = `
  .p-client_workspace_wrapper { grid-template-columns: 56px minmax(0, 1fr) !important; }
  .p-tab_rail { width: 56px !important; row-gap: 8px !important; }
  .p-tab_rail__button__label { display: none !important; }
  .p-control_strip { width: 56px !important; }
`;

export const noRailCss = `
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

const TAB_BAR = '[data-qa=channel_tab_bar]';
export const tabsCss = `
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

const SEND_ICON = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M4.5 4.2 20 12 4.5 19.8 6.9 12Z" fill="#000" stroke="#000" stroke-width="2" stroke-linejoin="round"/></svg>',
)}`;
export const composerCss = `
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

const TILES = [
  ['#ff9a8b', '#e5606c'],
  ['#ffc777', '#f2994a'],
  ['#b39dfa', '#7b68ee'],
  ['#9ad48a', '#4caf6a'],
  ['#7fe0d4', '#2fb5a5'],
  ['#8cc8ff', '#3d8fe0'],
  ['#f3a6d9', '#d4589f'],
];

export const chatListCss = `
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
  ${TILES.map(([a, b], i) => `.slick-cl__tile${i} { background: linear-gradient(160deg, ${a}, ${b}); }`).join('\n  ')}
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

// The class sits inside the encoded SVG of every ball image.
const BALL = "img[src*='msgr-ball']";
export const ballCss = `
  ${BALL}:not(#slick-none),
  :is(.c-base_icon__width_only_container, .p-r_member_profile__avatar__img_container):has(${BALL}):not(#slick-none) {
    background: transparent !important;
    border-radius: 50% !important;
  }
`;

// macOS draws its window buttons in the top-left corner; other systems leave it free.
export const platformCss = () => `:root { --msgr-inset: ${/Mac/i.test(navigator.platform) ? '84px' : '12px'}; }`;

export const popoverFixCss = `
  .ReactModal__Content.popover:has(> * > .c-menu) {
    background: transparent !important;
    border-color: transparent !important;
  }
`;
