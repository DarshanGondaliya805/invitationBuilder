import type { Language } from './copy';

/** A fixed zone keeps server and guest phones showing the same wall-clock time. */
const timeZone = 'Asia/Kolkata';

const format = (iso: string, language: Language, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(`${language}-IN`, { timeZone, ...options }).format(new Date(iso));

export const longDate = (iso: string, language: Language = 'en') =>
  format(iso, language, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

export const shortDate = (iso: string, language: Language = 'en') =>
  format(iso, language, { weekday: 'short', day: 'numeric', month: 'long' });

export const clockTime = (iso: string, language: Language = 'en') =>
  format(iso, language, { hour: 'numeric', minute: '2-digit', hour12: true });

/** The pieces of a date, for layouts that set the day number large. */
export const dateParts = (iso: string, language: Language = 'en') => ({
  weekday: format(iso, language, { weekday: 'long' }),
  day: format(iso, language, { day: 'numeric' }),
  month: format(iso, language, { month: 'long' }),
  year: format(iso, language, { year: 'numeric' }),
});
