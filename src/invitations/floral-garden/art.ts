import type { EventKind } from '../types';
const painting = (name: string, width: number, height: number) => ({
  src: `/art/floral-garden/${name}.webp`,
  width,
  height,
});

export const art = {
  morning: painting('garden-morning', 864, 1536),
  evening: painting('garden-evening', 864, 1536),
  curtainLeft: painting('curtain-left', 432, 1536),
  curtainRight: painting('curtain-right', 432, 1536),
  canopy: painting('canopy', 1200, 762),
  bouquet: painting('bouquet', 780, 768),
  couple: painting('couple', 754, 1247),
  swing: painting('swing', 600, 1024),
};

export const ceremonyArt = (kind: EventKind) => `/art/floral-garden/ceremony-${kind}.webp`;
