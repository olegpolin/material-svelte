import {
  clover4Leaf,
  cookie6Sided,
  flower,
  gem,
  softBurst,
  sunny,
} from '#lib/registry/lib/shapes.js';

const primary = 'bg-primary-container text-primary';
const secondary = 'bg-secondary-container text-secondary';
const tertiary = 'bg-tertiary-container text-tertiary';

export type Mix = {
  name: string;
  shape: string;
  color: string;
  tracks: { title: string; artist: string; seconds: number }[];
};

export const mixes: Mix[] = [
  {
    name: 'Morning walk',
    shape: flower,
    color: tertiary,
    tracks: [
      { title: 'Paper lanterns', artist: 'Low Tide Radio', seconds: 214 },
      { title: 'First bus home', artist: 'Mara Lind', seconds: 187 },
      { title: 'Orange peel', artist: 'The Quiet Hours', seconds: 241 },
      { title: 'Window seat', artist: 'Ilo and the Birds', seconds: 198 },
      { title: 'Slow river', artist: 'Low Tide Radio', seconds: 263 },
    ],
  },
  {
    name: 'Deep focus',
    shape: cookie6Sided,
    color: primary,
    tracks: [
      { title: 'Grid', artist: 'Kobalt', seconds: 322 },
      { title: 'Soft machine room', artist: 'Anna Velt', seconds: 287 },
      { title: 'Halftone', artist: 'Kobalt', seconds: 301 },
      { title: 'Long division', artist: 'Field Index', seconds: 344 },
    ],
  },
  {
    name: 'Kitchen dance',
    shape: softBurst,
    color: secondary,
    tracks: [
      { title: 'Salt and sugar', artist: 'Papaya Club', seconds: 176 },
      { title: 'Hot pan', artist: 'Dina Roy', seconds: 164 },
      { title: 'Two left feet', artist: 'Papaya Club', seconds: 192 },
      { title: 'Second helping', artist: 'The Marlows', seconds: 205 },
    ],
  },
  {
    name: 'Rainy day',
    shape: clover4Leaf,
    color: tertiary,
    tracks: [
      { title: 'Umbrella weather', artist: 'Mara Lind', seconds: 229 },
      { title: 'Tea for one', artist: 'Oskar Fell', seconds: 211 },
      { title: 'Grey on grey', artist: 'The Quiet Hours', seconds: 256 },
    ],
  },
  {
    name: 'Night drive',
    shape: gem,
    color: primary,
    tracks: [
      { title: 'Exit nine', artist: 'Neon Harbor', seconds: 248 },
      { title: 'Tail lights', artist: 'Neon Harbor', seconds: 233 },
      { title: 'Empty lanes', artist: 'Anna Velt', seconds: 279 },
    ],
  },
  {
    name: 'Sunday',
    shape: sunny,
    color: secondary,
    tracks: [
      { title: 'Late breakfast', artist: 'Oskar Fell', seconds: 201 },
      { title: 'Nowhere to be', artist: 'Ilo and the Birds', seconds: 224 },
      { title: 'Linen', artist: 'Dina Roy', seconds: 183 },
    ],
  },
];

export function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}
