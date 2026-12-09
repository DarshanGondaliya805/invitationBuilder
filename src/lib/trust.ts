import { LINK_DAYS } from './expiry';

/** Facts that are true of the product today. Each one can be checked in the code. */
export const facts = [
  { value: 9, label: 'painted designs', note: '4 animated, 5 PDF cards' },
  { value: 12, label: 'ceremony pictures', note: 'mehndi to reception' },
  { value: 3, label: 'languages', note: 'Gujarati, Hindi, English' },
  { value: LINK_DAYS, label: 'days your link stays open', note: 'with a private PIN' },
];

/**
 * Set this to the real number of invitations made once there are enough to be proud of.
 * It stays hidden while it is null, so the page never claims more than is true.
 */
export const madeSoFar: number | null = null;

export const reasons = [
  { title: 'Only your guests get in', text: 'The link needs a 6-digit PIN. Everyone else sees a locked door.' },
  { title: 'See it before you pay', text: 'The full preview is free. Pay only when every page looks right.' },
  { title: 'One payment, no subscription', text: 'The price you see is the price you pay. Nothing renews.' },
  { title: 'Safe payment', text: 'Cards, UPI and net banking through Razorpay. We never see your card number.' },
  { title: 'Your photos stay private', text: 'Photos are removed from our server when your link ends.' },
  { title: 'Made for Gujarati families', text: 'Tithi, kuldevi, mosal, nimantrak and tahuko all have their place.' },
];

export type Testimonial = { name: string; place: string; text: string; sample?: boolean };

/**
 * Real words from real customers go here. Entries marked `sample` are placeholders:
 * they show only on a developer's computer, with a label, and never on the live site.
 */
export const testimonials: Testimonial[] = [
  {
    name: 'Sample name',
    place: 'Surat',
    text: 'Sample: our relatives opened the link on WhatsApp and asked who made it. Replace this with a real customer’s words.',
    sample: true,
  },
  {
    name: 'Sample name',
    place: 'Ahmedabad',
    text: 'Sample: I typed the names in English and got them in Gujarati. Replace this with a real customer’s words.',
    sample: true,
  },
  {
    name: 'Sample name',
    place: 'Rajkot',
    text: 'Sample: the PDF looked like a real kankotri from the printer. Replace this with a real customer’s words.',
    sample: true,
  },
];

export const shownTestimonials = () =>
  testimonials.filter((item) => !item.sample || process.env.NODE_ENV !== 'production');
