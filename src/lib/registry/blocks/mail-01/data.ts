import {
  arch,
  clover4Leaf,
  cookie9Sided,
  flower,
  gem,
  heart,
  pentagon,
  pill,
  sunny,
} from '#lib/registry/lib/shapes.js';

const primary = 'bg-primary-container text-on-primary-container';
const secondary = 'bg-secondary-container text-on-secondary-container';
const tertiary = 'bg-tertiary-container text-on-tertiary-container';

export type Folder = 'Inbox' | 'Archive' | 'Trash';

export type Mail = {
  id: number;
  from: string;
  shape: string;
  color: string;
  subject: string;
  text: string[];
  time: string;
  folder: Folder;
  unread?: boolean;
  starred?: boolean;
  files?: { name: string; shape: string; color: string }[];
};

export const mails: Mail[] = [
  {
    id: 1,
    from: 'Leo Brandt',
    shape: cookie9Sided,
    color: tertiary,
    subject: 'Photos from Lisbon',
    text: [
      'I finally sorted the pictures from our week in Lisbon. These three are my favorites, and there are about two hundred more.',
      'The one with the arch is from the morning we got lost on the way to the river. Shall we print it for the hallway?',
    ],
    time: '9:34',
    folder: 'Inbox',
    unread: true,
    starred: true,
    files: [
      { name: 'Morning light', shape: sunny, color: 'bg-tertiary-container text-tertiary' },
      { name: 'The arch', shape: arch, color: 'bg-primary-container text-primary' },
      { name: 'Garden', shape: flower, color: 'bg-secondary-container text-secondary' },
    ],
  },
  {
    id: 2,
    from: 'Mira Okafor',
    shape: sunny,
    color: primary,
    subject: 'Launch plan for spring',
    text: [
      'I put everything we talked about into one plan. The first half is ready to share, and the second half still needs dates.',
      'Have a look when you find a quiet moment, and tell me what is missing.',
    ],
    time: '8:12',
    folder: 'Inbox',
    unread: true,
  },
  {
    id: 3,
    from: 'Sana Iqbal',
    shape: clover4Leaf,
    color: secondary,
    subject: 'Your feedback on the draft',
    text: [
      'Thank you for the notes. I rewrote the opening and cut the part about history, and it reads much better now.',
      'One question is left: should the summary come first?',
    ],
    time: 'Yesterday',
    folder: 'Inbox',
  },
  {
    id: 4,
    from: 'Tom Ferreira',
    shape: pentagon,
    color: tertiary,
    subject: 'Lunch on Thursday?',
    text: [
      'The noodle place next to the library has opened again. I can be there at half past twelve.',
      'Bring the book if you are done with it.',
    ],
    time: 'Yesterday',
    folder: 'Inbox',
  },
  {
    id: 5,
    from: 'Yuki Tanabe',
    shape: gem,
    color: primary,
    subject: 'New shapes for the icons',
    text: [
      'I tried softer corners for the whole set. The small sizes look calmer, and the large ones have more character.',
      'Two examples are attached.',
    ],
    time: 'Monday',
    folder: 'Inbox',
    starred: true,
    files: [
      { name: 'Clover', shape: clover4Leaf, color: 'bg-primary-container text-primary' },
      { name: 'Pill', shape: pill, color: 'bg-tertiary-container text-tertiary' },
    ],
  },
  {
    id: 6,
    from: 'Ida Lindqvist',
    shape: heart,
    color: secondary,
    subject: 'Choir practice moves to eight',
    text: [
      'The hall is taken until half past seven, so we start at eight this week.',
      'Please bring the green folder. We begin with the second song.',
    ],
    time: 'Monday',
    folder: 'Inbox',
  },
  {
    id: 7,
    from: 'Omar Haddad',
    shape: cookie9Sided,
    color: primary,
    subject: 'Train tickets are booked',
    text: ['We leave at 7:05 from platform four, and both seats are at the window.'],
    time: 'Sunday',
    folder: 'Inbox',
  },
  {
    id: 8,
    from: 'Nora Weiss',
    shape: flower,
    color: tertiary,
    subject: 'Recipe for the plum cake',
    text: ['Use less sugar than it says, and leave it in the oven five minutes longer.'],
    time: '2 October',
    folder: 'Archive',
    starred: true,
  },
];
