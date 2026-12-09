// What the painted kankotri shows, shared by the PDF and the animated invitation.
import { copy, type Language } from './copy';
import { findDesign } from './designs';
import { dateParts } from './format';
import { occasionOf } from './occasion';
import type { KankotriTheme, WeddingInvitation } from './types';

/**
 * A kankotri names the inviting family's own child first. The designs call the first person
 * `bride`, so a card sent by the groom's family swaps the two. Each person keeps their lines.
 */
export const hostsFirst = (data: WeddingInvitation): WeddingInvitation =>
  data.from === 'groom' ? { ...data, bride: data.groom, groom: data.bride } : data;

/** The five painted cards a PDF can use. */
export const templates: { id: KankotriTheme; name: string; hint: string; design: 'royal-palace' | 'floral-garden' }[] = [
  { id: 'royal', name: 'Royal Palace', hint: 'Maroon and gold, Rajasthani palace painting', design: 'royal-palace' },
  { id: 'floral', name: 'Floral Garden', hint: 'Soft watercolour flowers in blush and sage', design: 'floral-garden' },
  { id: 'bandhani', name: 'Bandhani Red', hint: 'Ruby bandhani cloth, marigold toran and kalash', design: 'royal-palace' },
  { id: 'kutch', name: 'Kutch Embroidery', hint: 'Mirror-work peacocks in teal and magenta', design: 'floral-garden' },
  { id: 'pichwai', name: 'Pichwai Lotus', hint: 'Midnight blue with golden lotus, Nathdwara style', design: 'royal-palace' },
];

export const findTemplate = (id: unknown) => templates.find((template) => template.id === id) ?? templates[0];

/** Colours the big words can take. 'auto' keeps the template's own. */
export const inks = [
  { id: 'auto', name: 'Template colour', colour: '' },
  { id: 'ruby', name: 'Ruby', colour: '#7d1220' },
  { id: 'navy', name: 'Navy', colour: '#1b2a5e' },
  { id: 'emerald', name: 'Emerald', colour: '#1f5d3a' },
  { id: 'plum', name: 'Plum', colour: '#6b2a5c' },
  { id: 'teal', name: 'Teal', colour: '#0f5560' },
  { id: 'saffron', name: 'Saffron', colour: '#a8480f' },
];

export const findInk = (id: unknown) => inks.find((ink) => ink.id === id) ?? inks[0];

export const kankotriArt = (design: string | undefined, template?: KankotriTheme) => {
  const theme = template ?? (findDesign(design).id === 'floral-garden' ? 'floral' : 'royal');
  return { theme, cover: `/art/kankotri/${theme}-cover.webp`, page: `/art/kankotri/${theme}-page.webp` };
};

/** "ચિ. મીરા": the respectful word before a bride's or groom's name. */
const titled = (name: string, language: Language, son: boolean) => {
  if (language === 'en' || /^(ચિ|चि|आयु|સૌ|सौ)/.test(name)) return name;
  const title = language === 'gu' ? 'ચિ.' : son ? 'चि.' : 'आयु.';
  return `${title} ${name}`;
};

/** The two names in order, with their titles. Pass data already put through hostsFirst. */
export const titledNames = (data: WeddingInvitation, language: Language) => {
  const son = data.from === 'groom';
  return [titled(data.bride.name, language, son), titled(data.groom.name, language, !son)] as const;
};

/** "તા. 12-02-2027, શુક્રવાર", the way a printed card writes a date. */
export const cardDate = (iso: string, language: Language) => {
  const [year, month, day] = iso.slice(0, 10).split('-');
  const { weekday } = dateParts(iso, language);
  if (language === 'en') return `${weekday}, ${day}-${month}-${year}`;
  return `${language === 'gu' ? 'તા.' : 'दिनांक'} ${day}-${month}-${year}, ${weekday}`;
};

/** The letter in the middle of the card. Leave out the date when the page reveals it separately. */
export const letterOf = (data: WeddingInvitation, language: Language, date?: string) => {
  const words = copy[language].letter;
  const occasion = occasionOf(data);
  return {
    opening: words.opening(data.card?.deity, data.from === 'groom'),
    joining: words.joining[occasion],
    fixed: words.fixed(occasion, [data.card?.tithi, date].filter(Boolean).join(', ')),
    closing: words.closing[occasion],
  };
};
