import type { EventKind } from '@/invitations/types';

/** What the form asks for, shared by the form and the server that reads it. */
export const ceremonies: { kind: EventKind; name: string; hint: string }[] = [
  { kind: 'engagement', name: 'Engagement', hint: 'Pastels' },
  { kind: 'mandap', name: 'Mandap Muhurat (મંડપ મુહૂર્ત)', hint: 'Traditional' },
  { kind: 'griha', name: 'Griha Shanti (ગ્રહ શાંતિ)', hint: 'Traditional' },
  { kind: 'mameru', name: 'Mameru (મામેરું)', hint: 'Bandhani' },
  { kind: 'mehndi', name: 'Mehndi', hint: 'Shades of green' },
  { kind: 'haldi', name: 'Haldi (પીઠી)', hint: 'Anything yellow' },
  { kind: 'sangeet', name: 'Sangeet', hint: 'Dress to dance' },
  { kind: 'garba', name: 'Raas Garba (રાસ ગરબા)', hint: 'Chaniya choli and kediyu' },
  { kind: 'jaan', name: 'Jaan Prasthan (જાન પ્રસ્થાન)', hint: 'Safa and sherwani' },
  { kind: 'wedding', name: 'Wedding (લગ્ન)', hint: 'Traditional' },
  { kind: 'dinner', name: 'Wedding feast (ભોજન સમારંભ)', hint: 'Festive' },
  { kind: 'reception', name: 'Reception', hint: 'Evening formal' },
];

export const STORY_CHAPTERS = 4;
export const GALLERY_PHOTOS = 6;

/** Story paintings are saved by this address; each design shows its own version of the same number. */
export const paintings = [1, 2, 3, 4].map((number) => `/art/royal-palace/story-${number}.webp`);

export const OLDEST_CHILD = 10;

/** The birthday design's own story paintings, in the order a child grows. */
export const birthdayPaintings = [1, 2, 3, 4].map((number) => `/art/balloon-party/story-${number}.webp`);
export const birthdayPaintingNames = ['Sleeping baby', 'First smile', 'First steps', 'Playing outside'];

export const showerNames = ['Godh Bharai', 'Shrimant', 'Seemantham', 'Baby Shower'];
export const showerPaintings = [1, 2, 3, 4].map((number) => `/art/godh-bharai/story-${number}.webp`);
export const showerPaintingNames = ['The happy news', 'Getting the room ready', 'Garden walk', 'By the cradle'];
