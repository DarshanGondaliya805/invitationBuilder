import { occasionOf } from '@/invitations/occasion';
import { isOccasionCard, isWedding, kindOf, type Invitation } from '@/invitations/types';

export type PlanId = 'classic' | 'celebration' | 'royal' | 'pdf' | 'photo' | 'card';

/** The second service: only the PDF, nothing hosted. */
export const PDF_PLAN = { id: 'pdf' as const, name: 'PDF invitation', price: 79 };

/** The PDF with the couple's own photos. */
export const PHOTO_PLAN = { id: 'photo' as const, name: 'Photo PDF invitation', price: 99 };

/** The small one or two page cards: birthday, anniversary, opening and the rest. */
export const CARD_PLAN = { id: 'card' as const, name: 'Occasion card PDF', price: 29 };

/** The plan of a PDF-only card, by its kind and edition. */
export const pdfPlanOf = (data: Invitation) =>
  isOccasionCard(data) ? CARD_PLAN : isWedding(data) && data.pdf?.edition === 'photo' ? PHOTO_PLAN : PDF_PLAN;

/** True for every product that is only a PDF: the wedding PDFs and the small cards. */
export const isPdfProduct = (data: Invitation) => isPdfOnly(data) || isOccasionCard(data);

/** True for a card the customer bought as a PDF only. */
export const isPdfOnly = (data: Invitation) => isWedding(data) && Boolean(data.pdf);

/** What a plan costs in rupees. */
export const priceOf = (id: PlanId) =>
  id === 'pdf' ? PDF_PLAN.price : id === 'photo' ? PHOTO_PLAN.price : id === 'card' ? CARD_PLAN.price : planOf(id).price;

type Plan = {
  id: Exclude<PlanId, 'pdf' | 'photo' | 'card'>;
  name: string;
  /** One-time price in rupees. */
  price: number;
  includes: string[];
  birthdayIncludes: string[];
  showerIncludes: string[];
  has: { allEvents: boolean; photos: boolean; music: boolean; story: boolean; replies: boolean };
};

/** The one place that says what each price buys. */
export const plans: Plan[] = [
  {
    id: 'classic',
    name: 'Classic',
    price: 99,
    includes: ['Animated invitation with link and PIN', 'Main ceremony, countdown and map', 'Invitation PDF'],
    birthdayIncludes: ['Animated invitation with link and PIN', 'Party details, countdown, cake and map', 'Invitation PDF'],
    showerIncludes: ['Animated invitation with link and PIN', 'Ceremony details, lap filling, countdown and map', 'Invitation PDF'],
    has: { allEvents: false, photos: false, music: false, story: false, replies: false },
  },
  {
    id: 'celebration',
    name: 'Celebration',
    price: 199,
    includes: ['Everything in Classic', 'All your ceremonies', 'Your photos', 'Music'],
    birthdayIncludes: ['Everything in Classic', 'Your photos', 'Music'],
    showerIncludes: ['Everything in Classic', 'Your photos', 'Music'],
    has: { allEvents: true, photos: true, music: true, story: false, replies: false },
  },
  {
    id: 'royal',
    name: 'Royal',
    price: 299,
    includes: ['Everything in Celebration', 'Your story', 'Guest replies'],
    birthdayIncludes: ['Everything in Celebration', "Your child's story", 'Guest replies'],
    showerIncludes: ['Everything in Celebration', 'Your story', 'Guest replies'],
    has: { allEvents: true, photos: true, music: true, story: true, replies: true },
  },
];

export const findPlan = (id: unknown) => plans.find((plan) => plan.id === id);

/** Invitations without a plan show everything: previews before payment. */
export const planOf = (id: string | null | undefined) => findPlan(id) ?? plans[plans.length - 1];

export const includesFor = (plan: Plan, data: Invitation) =>
  ({ wedding: plan.includes, birthday: plan.birthdayIncludes, babyshower: plan.showerIncludes, card: plan.includes })[kindOf(data)];

/** The customer's details, cut down to what their plan shows. */
export const applyPlan = (data: Invitation, { has }: Plan): Invitation => {
  const kept = { photos: has.photos ? data.photos : [], story: has.story ? data.story : [] };
  if (!isWedding(data)) return { ...data, ...kept };
  const events = has.allEvents ? data.events : data.events.filter((event) => event.kind === occasionOf(data));
  return { ...data, ...kept, events };
};

/** Things the customer typed or uploaded that a plan would leave out. */
export const leftOut = (data: Invitation, { has }: Plan) =>
  [
    !has.allEvents && isWedding(data) && data.events.length > 1 && 'your other ceremonies',
    !has.photos && data.photos.some((photo) => photo.src) && 'your photos',
    !has.story && data.story.length > 0 && 'your story',
  ].filter((item): item is string => Boolean(item));

/** The cheapest plan that shows everything the customer filled in. */
export const suggestedPlan = (data: Invitation) =>
  plans.find((plan) => !leftOut(data, plan).length) ?? plans[plans.length - 1];
