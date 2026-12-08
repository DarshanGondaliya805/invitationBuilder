import type { Language } from './copy';
import type { DesignId } from './designs';
import type { Occasion } from './occasion';

export type EventKind =
  | 'engagement'
  | 'mandap'
  | 'griha'
  | 'mameru'
  | 'mehndi'
  | 'haldi'
  | 'sangeet'
  | 'garba'
  | 'jaan'
  | 'wedding'
  | 'dinner'
  | 'reception';

export type Person = {
  name: string;
  /** For example "Daughter of Smt. Kavita and Shri Rajesh Sharma". */
  family: string;
  grandparents?: string;
  /** Home village or address. */
  home?: string;
  /** The mother's family (mosal). */
  mosal?: string;
};

/** The lines a family prints on a traditional card (kankotri). All optional. */
export type FamilyCard = {
  /** The family goddess or god. */
  deity?: string;
  /** The date by the Hindu calendar, as the family writes it. */
  tithi?: string;
  inviters?: string[];
  welcomers?: string[];
  /** The children of the family, who ask guests to come (tahuko). */
  children?: string[];
  tahuko?: string;
  /** For example "Rameshbhai – 98765 43210". */
  contacts?: string[];
  memory?: string[];
  noGifts?: boolean;
};

export type StoryChapter = {
  when: string;
  title: string;
  text: string;
  /** The customer's photo of this moment, or one of the design's own paintings. */
  image?: string;
};

export type WeddingEvent = {
  kind: EventKind;
  name: string;
  /** ISO date-time with offset, for example 2027-02-12T19:30:00+05:30. */
  startsAt: string;
  place: string;
  dressCode?: string;
};

export type Photo = {
  src?: string;
  caption: string;
};

/** What every kind of invitation asks for. */
type Shared = {
  /** Missing means English. */
  language?: Language;
  city: string;
  hosts: string;
  story: StoryChapter[];
  photos: Photo[];
  venue: {
    name: string;
    address: string;
    mapsQuery: string;
  };
  rsvpBy: string;
  card?: FamilyCard;
};

/** Everything a couple types into the form. Their designs only read from this. */
export type WeddingInvitation = Shared & {
  /** Missing means Royal Palace. */
  design?: DesignId;
  /** Missing means wedding. */
  occasion?: Occasion;
  blessing?: string;
  /** Whose family sends the card; their child is named first. Missing means the bride's. */
  from?: 'bride' | 'groom';
  bride: Person;
  groom: Person;
  /** When the main ceremony (the wedding or the engagement) starts. */
  weddingAt: string;
  events: WeddingEvent[];
};

/** A child's birthday party. */
export type BirthdayInvitation = Shared & {
  design: 'balloon-party';
  occasion: 'birthday';
  child: string;
  /** The age the child is turning. */
  age: number;
  startsAt: string;
  dressCode?: string;
};

/** A Godh Bharai, Shrimant or baby shower. It never says anything about the baby being a boy or girl. */
export type BabyShowerInvitation = Shared & {
  design: 'godh-bharai';
  occasion: 'babyshower';
  /** What the family calls the ceremony, for example "Godh Bharai". */
  ceremony: string;
  blessing?: string;
  mother: string;
  father?: string;
  startsAt: string;
  dressCode?: string;
};

export type Invitation = WeddingInvitation | BirthdayInvitation | BabyShowerInvitation;

export const isBirthday = (data: Invitation): data is BirthdayInvitation => data.occasion === 'birthday';

export const isBabyShower = (data: Invitation): data is BabyShowerInvitation => data.occasion === 'babyshower';

export const isWedding = (data: Invitation): data is WeddingInvitation => 'weddingAt' in data;

/** Which of the three forms made this invitation. */
export const kindOf = (data: Invitation) => (isBirthday(data) ? 'birthday' : isBabyShower(data) ? 'babyshower' : 'wedding');

/** When the celebration the link was made for starts. */
export const mainTime = (data: Invitation) => (isWedding(data) ? data.weddingAt : data.startsAt);
