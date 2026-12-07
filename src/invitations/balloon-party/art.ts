const painting = (name: string, width: number, height: number) => ({
  src: `/art/balloon-party/${name}.webp`,
  width,
  height,
});

export const art = {
  sky: painting('sky', 864, 1536),
  evening: painting('evening', 864, 1536),
  hotAir: painting('hot-air', 700, 1242),
  friends: painting('friends', 940, 576),
  cake: painting('cake', 760, 871),
  bunting: painting('bunting', 1100, 264),
  gifts: painting('gifts', 760, 497),
};

export const balloons = ['coral', 'sun', 'mint', 'grape', 'sky', 'pink'].map((colour) => painting(`balloon-${colour}`, 260, 342));
