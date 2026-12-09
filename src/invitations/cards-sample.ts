import { transliterate } from '@/lib/translit';
import { findCategory, findTemplate, type CardTemplateId } from './cards';
import type { Language } from './copy';
import type { OccasionCard } from './types';

const texts: Record<string, { title: string; detail?: string; message?: string; special?: string; hosts: string }> = {
  birthday: { title: 'Aarav', detail: 'Turning 5', message: 'Come, play and eat cake with us!', hosts: 'Mummy and Papa' },
  anniversary: { title: 'Rajesh and Meera', detail: '25 years together', message: 'A silver journey of love', hosts: 'Aarav and Diya' },
  opening: { title: 'Shree Sai Sweets', detail: 'Sweets, snacks and gifts', special: 'Shri Rameshbhai Patel', hosts: 'Mehta family' },
  griha: { title: 'The Patel family', detail: 'Shiv Krupa', special: '8:41 am', hosts: 'Patel family' },
  baby: { title: 'Priya', detail: 'Blessings for our little one', hosts: 'Shah and Desai families' },
  puja: { title: 'Satyanarayan Katha', detail: 'At the home of the Mehta family', special: '7:30 pm', hosts: 'Mehta family' },
  party: { title: 'Summer Get-together', detail: 'Food, music and good company', hosts: 'Neha and Jay' },
};

/** A made-up card for the sample pages and the storefront pictures. Nothing here is stored. */
export const sampleCard = (id: CardTemplateId, language: Language = 'en'): OccasionCard => {
  const template = findTemplate(id);
  const category = findCategory(template.category)!;
  const text = texts[category.id];
  const say = (value: string | undefined) => (value && language !== 'en' ? transliterate(value, language) : value);
  const startsAt = '2027-03-14T19:00:00+05:30';
  return {
    occasion: 'card',
    category: category.id,
    template: template.id,
    language,
    title: say(text.title)!,
    detail: say(text.detail),
    message: say(text.message),
    special: say(text.special),
    startsAt,
    schedule: category.schedule.map((line) => say(line)!),
    contacts: [say('Rameshbhai')! + ' - 98765 43210'],
    page2: true,
    city: say('Surat')!,
    hosts: say(text.hosts)!,
    story: [],
    photos: [],
    venue: { name: say('Sunrise Party Plot')!, address: say('Vesu, Surat, Gujarat')!, mapsQuery: 'Sunrise Party Plot, Vesu, Surat' },
    rsvpBy: '2027-03-10T00:00:00+05:30',
  };
};
