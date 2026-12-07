export type DesignId = 'royal-palace' | 'floral-garden';

export const designs: { id: DesignId; name: string; hint: string; thumbnail: string; paintings: string[] }[] = [
  {
    id: 'royal-palace',
    name: 'Royal Palace',
    hint: 'Palace doors, lanterns and fireworks',
    thumbnail: '/art/royal-palace/palace-dusk.webp',
    paintings: ['Rainy day', 'Chai evening', 'Proposal', 'Wedding rite'],
  },
  {
    id: 'floral-garden',
    name: 'Floral Garden',
    hint: 'A morning garden full of flowers',
    thumbnail: '/art/floral-garden/garden-morning.webp',
    paintings: ['Flower market', 'Coffee together', 'Proposal', 'Walking together'],
  },
];

export const findDesign = (id: unknown) => designs.find((design) => design.id === id) ?? designs[0];
