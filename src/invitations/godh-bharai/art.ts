const painting = (name: string, width: number, height: number) => ({
  src: `/art/godh-bharai/${name}.webp`,
  width,
  height,
});

export const art = {
  courtyard: painting('courtyard', 864, 1536),
  evening: painting('evening', 864, 1536),
  swing: painting('swing', 760, 1147),
  lap: painting('lap', 860, 950),
  cradle: painting('cradle', 700, 727),
  /** The garland is the same one that hangs in Royal Palace. */
  toran: { src: '/art/royal-palace/toran.webp', width: 1200, height: 600 },
};

/** What a guest places in her lap. x and y are where it lands on the painting, in percent. */
export const offerings = [
  { ...painting('offering-coconut', 260, 336), label: 'Coconut', x: 50, y: 55, size: 15 },
  { ...painting('offering-fruits', 260, 196), label: 'Fruits', x: 33, y: 60, size: 21 },
  { ...painting('offering-ladoos', 260, 197), label: 'Sweets', x: 67, y: 60, size: 21 },
  { ...painting('offering-bangles', 260, 266), label: 'Bangles', x: 40, y: 67, size: 13 },
  { ...painting('offering-gajra', 260, 255), label: 'Flowers', x: 60, y: 67, size: 14 },
  { ...painting('offering-booties', 260, 216), label: 'Booties', x: 50, y: 66, size: 14 },
];
