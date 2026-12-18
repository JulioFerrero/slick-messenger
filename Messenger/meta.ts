import type { PluginCategory, SettingsSchema } from '$slick';

export const id = 'Messenger';
export const pluginName = 'Messenger';
export const description = 'Makes Slack look like a messaging app: chat bubbles, a slim rail and less wasted space.';
export const category: PluginCategory = 'appearance';
export const defaultEnabled = false;

export const settings = {
  bubbles: {
    type: 'boolean',
    label: 'Chat bubbles',
    description: 'Your messages on the right, everyone else on the left.',
    default: true,
  },
  chatList: {
    type: 'boolean',
    label: 'Chat list sidebar',
    description: 'One list of all your chats, newest first, with the last message under each name.',
    default: true,
  },
  hideRail: {
    type: 'boolean',
    label: 'Hide the left rail',
    description: 'Only Home stays. Your picture moves to the top left; Activity is Cmd+Shift+M.',
    default: true,
  },
  slimRail: {
    type: 'boolean',
    label: 'Icon-only left rail',
    description: 'Used when the rail is shown.',
    default: true,
  },
  tabsOnHover: {
    type: 'boolean',
    label: 'Show channel tabs only on header hover',
    description: 'Messages, Files, Canvas: the row appears when you point at the channel header.',
    default: true,
  },
  roundComposer: {
    type: 'boolean',
    label: 'Rounded message box',
    default: true,
  },
  wallpaper: {
    type: 'boolean',
    label: 'Patterned wallpaper',
    description: 'A doodle pattern over a soft glow, behind the whole window.',
    default: true,
  },
  ballAvatars: {
    type: 'boolean',
    label: '3D balls for people without a photo',
    description: 'People with no picture, or only a letter on a color, get a glossy ball in their own color.',
    default: true,
  },
  glass: {
    type: 'boolean',
    label: 'Glass panels',
    description: 'Floating, blurred chat list, header and message box, with round avatars.',
    default: true,
  },
  hideTranslate: {
    type: 'boolean',
    label: 'Hide Translate under messages',
    default: true,
  },
} as const satisfies SettingsSchema;
