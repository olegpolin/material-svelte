import alarmIcon from '@material-symbols/svg-600/rounded/alarm.svg?raw';
import batteryFullIcon from '@material-symbols/svg-600/rounded/battery_full.svg?raw';
import brightness6Icon from '@material-symbols/svg-600/rounded/brightness_6.svg?raw';
import callIcon from '@material-symbols/svg-600/rounded/call.svg?raw';
import formatSizeIcon from '@material-symbols/svg-600/rounded/format_size.svg?raw';
import lockIcon from '@material-symbols/svg-600/rounded/lock.svg?raw';
import musicNoteIcon from '@material-symbols/svg-600/rounded/music_note.svg?raw';
import notificationsIcon from '@material-symbols/svg-600/rounded/notifications.svg?raw';
import paletteIcon from '@material-symbols/svg-600/rounded/palette.svg?raw';
import volumeUpIcon from '@material-symbols/svg-600/rounded/volume_up.svg?raw';
import wifiIcon from '@material-symbols/svg-600/rounded/wifi.svg?raw';
import {
  clover4Leaf,
  cookie7Sided,
  cookie9Sided,
  flower,
  gem,
  sunny,
} from '#lib/registry/lib/shapes.js';

/** The type of the value decides which control is shown. */
export type Setting = { title: string; description?: string } & (
  | { value: boolean }
  | { value: number; icon: string }
  | { value: string; options: string[] }
);

const primary = 'bg-primary-container text-on-primary-container';
const secondary = 'bg-secondary-container text-on-secondary-container';
const tertiary = 'bg-tertiary-container text-on-tertiary-container';

export const categories: {
  title: string;
  description: string;
  icon: string;
  shape: string;
  color: string;
  groups: Setting[][];
}[] = [
  {
    title: 'Display',
    description: 'Brightness, theme and text',
    icon: paletteIcon,
    shape: sunny,
    color: tertiary,
    groups: [
      [
        { title: 'Brightness', value: 70, icon: brightness6Icon },
        {
          title: 'Adaptive brightness',
          description: 'Follows the light around you',
          value: true,
        },
      ],
      [
        { title: 'Theme', value: 'System', options: ['Light', 'Dark', 'System'] },
        { title: 'Night light', description: 'Warmer colors from 22:00 to 7:00', value: true },
      ],
      [
        { title: 'Text size', value: 40, icon: formatSizeIcon },
        { title: 'Bold text', value: false },
      ],
    ],
  },
  {
    title: 'Sound',
    description: 'Volume and vibration',
    icon: volumeUpIcon,
    shape: cookie9Sided,
    color: primary,
    groups: [
      [
        { title: 'Media', value: 60, icon: musicNoteIcon },
        { title: 'Calls', value: 80, icon: callIcon },
        { title: 'Alarms', value: 50, icon: alarmIcon },
      ],
      [
        { title: 'Vibration', value: 'Soft', options: ['Off', 'Soft', 'Strong'] },
        { title: 'Touch sounds', value: false },
      ],
    ],
  },
  {
    title: 'Network',
    description: 'Wi-Fi, Bluetooth and hotspot',
    icon: wifiIcon,
    shape: clover4Leaf,
    color: secondary,
    groups: [
      [
        { title: 'Wi-Fi', description: 'Connected to Home', value: true },
        { title: 'Bluetooth', description: 'Connected to Headphones', value: true },
        { title: 'Airplane mode', value: false },
      ],
      [
        { title: 'Hotspot', description: 'Share your connection', value: false },
        { title: 'Data saver', description: 'Apps wait for Wi-Fi in the background', value: true },
      ],
    ],
  },
  {
    title: 'Notifications',
    description: 'Alerts and quiet hours',
    icon: notificationsIcon,
    shape: flower,
    color: tertiary,
    groups: [
      [
        { title: 'Interruptions', value: 'Priority', options: ['All', 'Priority', 'None'] },
        { title: 'Quiet hours', description: 'Silent from 22:00 to 7:00', value: true },
      ],
      [
        { title: 'On the lock screen', value: true },
        { title: 'Dot on app icons', value: true },
        { title: 'Bubbles', description: 'Conversations float above other apps', value: false },
      ],
    ],
  },
  {
    title: 'Battery',
    description: '82%, about 14 hours left',
    icon: batteryFullIcon,
    shape: gem,
    color: primary,
    groups: [
      [
        { title: 'Battery saver', description: 'Turns on at 20%', value: false },
        { title: 'Adaptive battery', description: 'Limits apps that you rarely use', value: true },
      ],
      [
        { title: 'Charge limit', value: '80%', options: ['80%', '90%', '100%'] },
        { title: 'Percentage in the status bar', value: true },
      ],
    ],
  },
  {
    title: 'Privacy',
    description: 'Screen lock and permissions',
    icon: lockIcon,
    shape: cookie7Sided,
    color: secondary,
    groups: [
      [
        { title: 'Screen lock', value: 'PIN', options: ['PIN', 'Pattern', 'Password'] },
        { title: 'Fingerprint', value: true },
      ],
      [
        { title: 'Camera', description: 'Allow access for apps', value: true },
        { title: 'Microphone', description: 'Allow access for apps', value: true },
        { title: 'Location', description: 'Allow access for apps', value: false },
      ],
    ],
  },
];
