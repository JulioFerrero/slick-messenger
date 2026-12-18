# Messenger for Slick

[![Slick plugin](https://img.shields.io/badge/Slick-plugin-4a154b)](https://github.com/3kh0/slick)
[![Tested on macOS](https://img.shields.io/badge/tested%20on-macOS-555?logo=apple&logoColor=white)](#limits)
[![License](https://img.shields.io/github/license/JulioFerrero/slick-messenger)](LICENSE)

**Slack, made to look like a messaging app.** Chat bubbles, one chat list, glass panels over a wallpaper, and room
for the conversation instead of the chrome. A user plugin for [Slick](https://github.com/3kh0/slick).

| Dark | Light |
|---|---|
| ![A channel in Graphite Night, with bubbles, a photo and reactions](docs/screenshots/dark.jpg) | ![A direct message in Graphite Day, with a photo](docs/screenshots/light.jpg) |

<sub>Every name, message and photo in these screenshots is made up.</sub>

## Getting started

1. Install [Slick](https://github.com/3kh0/slick) and sign in to Slack.
2. Open Slick Settings -> Plugins -> **Install plugin**, paste this URL and press **Install from URL**:
   ```
   https://github.com/JulioFerrero/slick-messenger/blob/main/Messenger.js
   ```
3. Restart Slick.
4. For the full look, import the theme that matches Slack's appearance (Preferences -> Appearance): Slick Settings
   -> Themes -> **Import theme JSON…**, then pick a file from [`themes/`](themes).

Slick checks the URL every few hours and updates the plugin when the file changes.

| Theme | Slack appearance |
|---|---|
| [`graphite-night.json`](themes/graphite-night.json) | Dark |
| [`graphite-day.json`](themes/graphite-day.json) | Light |

Slick applies a theme only while Slack is in its mode. Without a theme, the plugin still works on Slack's own colors.

## What it changes

- **Bubbles:** Telegram-style tails, yours on the right, everyone else's on the left, the time in the corner, reactions inside.
- **Pills:** a floating header, folders, search and a one-row composer whose send button fills in when there is something to send.
- **One chat list:** newest first, with the last message, unread badges and All, Unread, Direct and Channels folders.
- **Media:** big photos and videos, as on a phone; join, leave and topic notices become small pills.
- **Avatars:** 3D balls with initials for people without a photo and for channels.
- **Less chrome:** no left rail, one search box, channel tabs only on hover, your picture at the top left.
- **Dark and light:** the glass, wallpaper and name colors follow Slack's appearance.

Each part has its own switch in Slick Settings -> Plugins -> Messenger. Labels follow Slack's language (English or
Spanish).

## Limits

- Tested on Slick for macOS. Windows, Linux and the browser builds may need fixes.
- It styles Slack's class names, which Slack changes often. If something breaks after a Slack update, open an
  [issue](https://github.com/JulioFerrero/slick-messenger/issues) with a screenshot.

## Build from source

You need a Slick checkout and [Bun](https://bun.sh):

```sh
git clone https://github.com/3kh0/slick
cd slick && bun install
bun run build:plugin /path/to/slick-messenger/Messenger
```

The build writes `dist/plugins/Messenger.js`; install it from Slick Settings -> Plugins -> **Install plugin**.

`tools/make-theme.py` rebuilds Graphite Night from Slick's nord theme:

```sh
python3 tools/make-theme.py /path/to/slick/themes/nord.json themes/graphite-night.json graphite
```

## License

GPL-3.0, like Slick.
