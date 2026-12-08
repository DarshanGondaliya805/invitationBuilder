// What the painted kankotri shows, shared by the PDF and the animated invitation.
import { copy, type Language } from './copy';
import { findDesign } from './designs';
import { dateParts } from './format';
import { occasionOf } from './occasion';
import type { WeddingInvitation } from './types';

/**
 * A kankotri names the inviting family's own child first. The designs call the first person
 * `bride`, so a card sent by the groom's family swaps the two. Each person keeps their lines.
 */
export const hostsFirst = (data: WeddingInvitation): WeddingInvitation =>
  data.from === 'groom' ? { ...data, bride: data.groom, groom: data.bride } : data;

export const kankotriArt = (design: string | undefined) => {
  const theme = findDesign(design).id === 'floral-garden' ? 'floral' : 'royal';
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
