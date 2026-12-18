# Messenger for Slick

A user plugin for [Slick](https://github.com/3kh0/slick) that makes Slack look like a messaging app: chat bubbles, one chat list, glass panels and a patterned wallpaper.

## Install

1. In Slack, open Slick Settings -> Plugins -> Install plugin.
2. Paste this URL and press **Install from URL**:
   `https://github.com/JulioFerrero/slick-messenger/blob/main/Messenger.js`
3. Restart Slick.

Slick checks the URL every few hours and updates the plugin when the file changes.

For the full look, also import a theme: Slick Settings -> Themes -> **Import theme JSON…**, then pick a file from [`themes/`](themes):

- `graphite-night.json`: gray
- `ember-night.json`: orange
- `violet-night.json`: violet

## What it changes

- Chat bubbles: yours on the right, everyone else's on the left, with the time in the corner.
- One chat list, newest first, with the last message and unread badge, and folders for All, Unread, Direct and Channels.
- Big photos and videos, as in a phone messenger.
- Join, leave and topic notices as small centered pills.
- 3D ball avatars with initials for people without a photo, and for channels.
- Glass header, chat list, message box and side panels over a doodle wallpaper.
- Left rail hidden: your picture moves to the top left, and Activity is Cmd+Shift+M.
- Channel tabs show only when you hover the header.

Each part has its own switch in Slick Settings -> Plugins -> Messenger.

The plugin's own labels follow Slack's language: Spanish or English.

## Limits

- Made for dark themes. On a light theme, the text in your own bubbles may be hard to read.
- Tested on Slick for macOS. Windows, Linux and the browser builds may need fixes.
- It styles Slack's own class names, which Slack changes often. If something breaks after a Slack update, open an issue.

## Build from source

You need a Slick checkout and [Bun](https://bun.sh).

```sh
git clone https://github.com/3kh0/slick
cd slick && bun install
bun run build:plugin /path/to/slick-messenger/Messenger
```

The build writes `dist/plugins/Messenger.js`. Install that file from Slick Settings -> Plugins -> Install plugin.

`tools/make-theme.py` rebuilds the themes from Slick's nord theme:

```sh
python3 tools/make-theme.py /path/to/slick/themes/nord.json themes/graphite-night.json graphite
```

## License

GPL-3.0, like Slick.
