import type { EventKind } from '../types';
/** The design's paintings, with their pixel sizes so the page does not jump while they load. */
const painting = (name: string, width: number, height: number) => ({
  src: `/art/royal-palace/${name}.webp`,
  width,
  height,
});

export const art = {
  dusk: painting('palace-dusk', 864, 1536),
  night: painting('palace-night', 864, 1536),
  doorLeft: painting('door-left', 432, 1536),
  doorRight: painting('door-right', 432, 1536),
  arch: painting('arch', 864, 1536),
  couple: painting('couple', 760, 1206),
  florals: painting('florals', 780, 772),
  toran: painting('toran', 1200, 772),
  elephant: painting('elephant', 760, 649),
};

export const ceremonyArt = (kind: EventKind) => `/art/royal-palace/ceremony-${kind}.webp`;
