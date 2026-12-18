// Line doodles for the wallpaper, each drawn around (0,0) in a ~28px box.
const DOODLES: Record<string, string> = {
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
  plus: '<path d="M0-4v8M-4 0h8"/>',
};

// [doodle, x, y, rotation, scale] in a 360px tile.
const PLACES: Array<[string, number, number, number, number]> = [
  ['bubble', 40, 36, -12, 1],
  ['star', 118, 24, 14, 0.9],
  ['cup', 196, 48, 8, 1],
  ['note', 276, 30, -10, 1],
  ['sparkle', 338, 70, 0, 0.7],
  ['plane', 84, 104, -18, 1.05],
  ['hash', 158, 118, 10, 0.95],
  ['moon', 236, 122, -20, 1],
  ['heart', 312, 140, 12, 0.95],
  ['code', 30, 176, 6, 0.95],
  ['bell', 110, 196, -8, 1],
  ['plus', 176, 178, 0, 0.9],
  ['smile', 214, 214, 10, 0.95],
  ['clip', 292, 226, -30, 1],
  ['checks', 52, 262, -6, 1.05],
  ['cloud', 140, 282, 4, 1.1],
  ['at', 228, 300, -12, 0.95],
  ['bolt', 314, 312, 16, 1],
  ['mail', 34, 336, 8, 0.9],
  ['bulb', 112, 344, -10, 0.95],
  ['planet', 186, 352, 20, 0.95],
  ['sparkle', 268, 262, 0, 0.55],
  ['star', 344, 360 - 140, -8, 0.6],
];

const tile = (stroke: string) => {
  const shapes = PLACES.map(
    ([name, x, y, rot, scale]) =>
      `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})">${DOODLES[name]}</g>`,
  ).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360" fill="none" stroke="${stroke}" stroke-opacity="0.5" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${shapes}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};

const ACCENT = 'var(--dt_color-theme-base-pry)';
// Slack only toggles a dark class on <body>; light mode is its absence.
export const LIGHT = 'body:not(.sk-client-theme--dark)';
export const GLASS_FILTER_ID = 'slick-msgr-glass';

// Blurs what is behind the glass and pulls red and blue apart (chromatic aberration); the unshifted channel fills the strip an offset leaves empty at the edges.
export const glassFilterSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="${GLASS_FILTER_ID}" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="2.2" result="blur"/><feColorMatrix in="blur" type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="r"/><feOffset in="r" dx="-3" dy="-1" result="rs0"/><feMerge result="rs"><feMergeNode in="r"/><feMergeNode in="rs0"/></feMerge><feColorMatrix in="blur" type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" result="g"/><feColorMatrix in="blur" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0" result="b"/><feOffset in="b" dx="3" dy="1" result="bs0"/><feMerge result="bs"><feMergeNode in="b"/><feMergeNode in="bs0"/></feMerge><feBlend in="rs" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="bs" mode="screen"/></filter></svg>`;

// One surface for every floating piece (sidebar, header, search, composer); modeCss sets the values.
const SURFACE = 'var(--msgr-surface)';
const BACKDROP = `url(#${GLASS_FILTER_ID}) saturate(1.8) brightness(1.06)`;
const EDGES = 'var(--msgr-edges)';
const LIFT = 'var(--msgr-lift)';
const GLASS = `
    background: ${SURFACE} !important;
    -webkit-backdrop-filter: ${BACKDROP};
    backdrop-filter: ${BACKDROP};
    box-shadow: ${LIFT}, ${EDGES};
`;
// Panels with fixed-position children keep the glass on a layer behind them: a filtered ancestor traps fixed children.
const glassPanel = (selector: string, margin: string) => `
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
const COLUMN = '980px';

// Slack's light mode flips the ink: hovers darken instead of lighten, the wallpaper goes pale and the doodles dark.
export const modeCss = `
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
    --msgr-doodles: ${tile('#ffffff')};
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
    --msgr-doodles: ${tile('#000000')};
    --msgr-glow-a: 16%;
    --msgr-glow-b: 12%;
  }
`;

export const wallpaperCss = `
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

export const glassCss = `
  ${glassPanel('.p-view_contents--sidebar', '4px 6px 8px 4px')}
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
  ${glassPanel('.p-view_contents--secondary', '4px 4px 8px 6px')}
  ${glassPanel('.p-view_contents--primary:has(.p-home_header--activity_inbox)', '4px 6px 8px 6px')}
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
