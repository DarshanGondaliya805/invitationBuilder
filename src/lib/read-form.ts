import 'server-only';
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { blessings, copy, findLanguage, type Language } from '@/invitations/copy';
import { findDesign } from '@/invitations/designs';
import { findCategory, findTemplate as findCardTemplate } from '@/invitations/cards';
import { findInk, findTemplate } from '@/invitations/kankotri';
import {
  isBabyShower,
  isBirthday,
  isWedding,
  kindOf,
  type BabyShowerInvitation,
  type BirthdayInvitation,
  type FamilyCard,
  type OccasionCard,
  type Invitation,
  type PdfOptions,
  type Photo,
  type StoryChapter,
  type WeddingEvent,
  type WeddingInvitation,
} from '@/invitations/types';
import {
  GALLERY_PHOTOS,
  OLDEST_CHILD,
  STORY_CHAPTERS,
  birthdayPaintings,
  ceremonies,
  paintings,
  showerNames,
  showerPaintings,
} from './fields';
import { photoDir } from './store';

/** A problem the customer can fix, worded for them. */
export class FormProblem extends Error {}

const MAX_PHOTO_BYTES = 8 * 1024 * 1024;

const text = (form: FormData, name: string, max: number) => String(form.get(name) ?? '').trim().slice(0, max);

const required = (form: FormData, name: string, label: string, max = 80) => {
  const value = text(form, name, max);
  if (!value) throw new FormProblem(`Please fill in ${label}.`);
  return value;
};

/** The form collects Indian local time. */
const moment = (value: string, label: string) => {
  const iso = `${value}:00+05:30`;
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value) || Number.isNaN(Date.parse(iso))) {
    throw new FormProblem(`Please choose the date and time of ${label}.`);
  }
  return iso;
};

/** Re-encoding proves the upload is a picture and drops the location stored inside phone photos. */
const savePhoto = async (id: string, file: File) => {
  if (file.size > MAX_PHOTO_BYTES) throw new FormProblem(`"${file.name}" is larger than 8 MB.`);
  const name = `${crypto.randomUUID()}.webp`;
  try {
    const picture = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 50_000_000 })
      .rotate()
      .resize({ width: 1200, height: 1600, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer();
    await mkdir(photoDir(id), { recursive: true });
    await writeFile(path.join(photoDir(id), name), picture);
  } catch {
    throw new FormProblem(`"${file.name}" could not be read. Please use a JPG or PNG photo.`);
  }
  return `/photos/${id}/${name}`;
};

const upload = (form: FormData, name: string) => {
  const file = form.get(name);
  return file instanceof File && file.size > 0 ? file : null;
};

const readPlace = (form: FormData) => {
  const name = required(form, 'venueName', 'the venue name');
  const address = required(form, 'venueAddress', 'the venue address', 160);
  return {
    venue: { name, address, mapsQuery: `${name}, ${address}` },
    city: required(form, 'city', 'the city', 40),
  };
};

const replyDate = (form: FormData, fallback: string) => {
  const value = text(form, 'rsvpBy', 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00+05:30` : fallback;
};

/**
 * Who is inviting. When the customer left it to us before, it follows a corrected name
 * instead of keeping the old one.
 */
const readHosts = (form: FormData, usual: string, usualBefore: string | undefined) => {
  const typed = text(form, 'hosts', 80);
  return typed && typed !== usualBefore ? typed : usual;
};

/** The usual blessing follows the chosen language; a line the customer wrote stays as it is. */
const readBlessing = (form: FormData, language: Language) => {
  const typed = text(form, 'blessing', 80);
  return (Object.values(blessings).includes(typed) ? blessings[language] : typed) || undefined;
};

/** One name or number on each line. */
const lines = (form: FormData, name: string) => {
  const kept = text(form, name, 800)
    .split('\n')
    .map((line) => line.trim().slice(0, 70))
    .filter(Boolean)
    .slice(0, 12);
  return kept.length ? kept : undefined;
};

const readCard = (form: FormData): FamilyCard | undefined => {
  const card: FamilyCard = {
    deity: text(form, 'card.deity', 60) || undefined,
    tithi: text(form, 'card.tithi', 120) || undefined,
    inviters: lines(form, 'card.inviters'),
    welcomers: lines(form, 'card.welcomers'),
    children: lines(form, 'card.children'),
    tahuko: text(form, 'card.tahuko', 120) || undefined,
    contacts: lines(form, 'card.contacts'),
    memory: lines(form, 'card.memory'),
    noGifts: form.get('card.noGifts') ? true : undefined,
  };
  return Object.values(card).some(Boolean) ? card : undefined;
};

/** The bride's or groom's own family lines. */
const readPerson = (form: FormData, who: 'bride' | 'groom', label: string) => ({
  name: required(form, `${who}Name`, label, 24),
  family: text(form, `${who}Family`, 120),
  grandparents: text(form, `${who}Grandparents`, 120) || undefined,
  home: text(form, `${who}Home`, 100) || undefined,
  mosal: text(form, `${who}Mosal`, 120) || undefined,
});

/** The story and gallery, saving any new uploads. */
const readPictures = async (id: string, form: FormData, builtIn: string[], previous?: Invitation) => {
  // Photos already saved can be kept, but only ones that belong to this invitation.
  const own = new Set([
    ...(previous?.story.map((chapter) => chapter.image) ?? []),
    ...(previous?.photos.map((photo) => photo.src) ?? []),
    ...builtIn,
  ]);

  const story: StoryChapter[] = [];
  for (let i = 0; i < STORY_CHAPTERS; i++) {
    const title = text(form, `story.${i}.title`, 60);
    const words = text(form, `story.${i}.text`, 220);
    if (!title && !words) continue;
    if (!title) throw new FormProblem(`Story ${i + 1} needs a title.`);
    const file = upload(form, `story.${i}.photo`);
    const chosen = text(form, `story.${i}.image`, 120);
    const image = file ? await savePhoto(id, file) : own.has(chosen) ? chosen : undefined;
    story.push({ when: text(form, `story.${i}.when`, 30), title, text: words, image });
  }

  const photos: Photo[] = form
    .getAll('keptPhoto')
    .map(String)
    .filter((src) => own.has(src))
    .map((src) => ({ src, caption: '' }));
  const added = form.getAll('gallery').filter((file): file is File => file instanceof File && file.size > 0);
  if (photos.length + added.length > GALLERY_PHOTOS) {
    throw new FormProblem(`The gallery holds ${GALLERY_PHOTOS} photos.`);
  }
  for (const file of added) photos.push({ src: await savePhoto(id, file), caption: '' });

  return { story, photos };
};

const readBirthday = async (id: string, form: FormData, previous?: Invitation): Promise<BirthdayInvitation> => {
  const language = findLanguage(form.get('language'));
  const child = required(form, 'childName', "your child's name", 24);
  const age = Number(form.get('age'));
  if (!Number.isInteger(age) || age < 1 || age > OLDEST_CHILD) throw new FormProblem('Please choose the age.');
  const startsAt = moment(text(form, 'partyAt', 16), 'the party');
  if (Date.parse(startsAt) < Date.now()) throw new FormProblem('The party date is in the past.');
  const place = readPlace(form);

  return {
    design: 'balloon-party',
    occasion: 'birthday',
    child,
    age,
    startsAt,
    dressCode: text(form, 'dressCode', 60) || undefined,
    ...place,
    language,
    hosts: readHosts(
      form,
      copy[language].party.family(child),
      previous && isBirthday(previous) ? copy[findLanguage(previous.language)].party.family(previous.child) : undefined,
    ),
    rsvpBy: replyDate(form, startsAt),
    card: readCard(form),
    ...(await readPictures(id, form, birthdayPaintings, previous)),
  };
};

const readShower = async (id: string, form: FormData, previous?: Invitation): Promise<BabyShowerInvitation> => {
  const mother = required(form, 'motherName', "the mother-to-be's name", 24);
  const father = text(form, 'fatherName', 24) || undefined;
  const startsAt = moment(text(form, 'ceremonyAt', 16), 'the ceremony');
  if (Date.parse(startsAt) < Date.now()) throw new FormProblem('The ceremony date is in the past.');
  const place = readPlace(form);
  const language = findLanguage(form.get('language'));
  const familyFor = (words: Language, wife: string, husband?: string) =>
    husband ? copy[words].wed.families(wife, husband) : copy[words].party.family(wife);
  const before =
    previous && isBabyShower(previous)
      ? familyFor(findLanguage(previous.language), previous.mother, previous.father)
      : undefined;
  const called = String(form.get('ceremony'));

  return {
    design: 'godh-bharai',
    occasion: 'babyshower',
    ceremony: showerNames.includes(called) ? called : showerNames[0],
    language,
    blessing: readBlessing(form, language),
    mother,
    father,
    startsAt,
    dressCode: text(form, 'dressCode', 60) || undefined,
    ...place,
    hosts: readHosts(form, familyFor(language, mother, father), before),
    rsvpBy: replyDate(form, startsAt),
    card: readCard(form),
    ...(await readPictures(id, form, showerPaintings, previous)),
  };
};

/** The extra choices of a PDF-only card: template, colour, pages and, for the photo edition, the photos. */
const readPdf = async (id: string, form: FormData, previous?: Invitation): Promise<PdfOptions | undefined> => {
  if (form.get('product') !== 'pdf') return undefined;
  const base: PdfOptions = {
    template: findTemplate(form.get('template')).id,
    ink: findInk(form.get('ink')).id,
    pages: {
      family: Boolean(form.get('pages.family')),
      programme: Boolean(form.get('pages.programme')),
      photos: Boolean(form.get('pages.photos')),
    },
  };
  if (form.get('edition') !== 'photo') return base;

  const before = previous && isWedding(previous) ? previous.pdf?.photos : undefined;
  const photos: NonNullable<PdfOptions['photos']> = {};
  for (const who of ['couple', 'bride', 'groom'] as const) {
    const file = upload(form, `photo.${who}`);
    if (file) photos[who] = await savePhoto(id, file);
    else if (form.get(`keep.${who}`) && before?.[who]) photos[who] = before[who];
  }
  const shape = String(form.get('shape'));
  return {
    ...base,
    edition: 'photo',
    photos,
    shape: shape === 'round' || shape === 'soft' ? shape : 'arch',
    ganesh: Boolean(form.get('ganesh')),
  };
};

const readWedding = async (id: string, form: FormData, previous?: Invitation): Promise<WeddingInvitation> => {
  const language = findLanguage(form.get('language'));
  const pdf = await readPdf(id, form, previous);
  const design = pdf ? findTemplate(pdf.template).design : findDesign(form.get('design')).id;
  const occasion = form.get('occasion') === 'engagement' ? 'engagement' : 'wedding';
  const bride = readPerson(form, 'bride', "the bride's name");
  const groom = readPerson(form, 'groom', "the groom's name");

  const events: WeddingEvent[] = ceremonies
    // An engagement invitation does not list the wedding.
    .filter(({ kind }) => kind === occasion || (form.get(`${kind}.on`) && !(occasion === 'engagement' && kind === 'wedding')))
    // A PDF engagement card lists only the engagement and a dinner.
    .filter(({ kind }) => !(pdf && occasion === 'engagement') || kind === 'engagement' || kind === 'dinner')
    .map(({ kind, name }) => ({
      kind,
      name,
      startsAt: moment(text(form, `${kind}.at`, 16), `the ${name.toLowerCase()}`),
      place: required(form, `${kind}.place`, `where the ${name.toLowerCase()} is`),
      dressCode: text(form, `${kind}.dress`, 60) || undefined,
    }))
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
  const main = events.find((event) => event.kind === occasion)!;
  if (Date.parse(main.startsAt) < Date.now()) throw new FormProblem(`The ${occasion} date is in the past.`);
  const place = readPlace(form);

  return {
    design,
    pdf,
    occasion,
    language,
    blessing: readBlessing(form, language),
    from: form.get('from') === 'groom' ? 'groom' : 'bride',
    bride,
    groom,
    weddingAt: main.startsAt,
    ...place,
    hosts: readHosts(
      form,
      copy[language].wed.families(bride.name, groom.name),
      previous && isWedding(previous)
        ? copy[findLanguage(previous.language)].wed.families(previous.bride.name, previous.groom.name)
        : undefined,
    ),
    events,
    rsvpBy: replyDate(form, main.startsAt),
    card: readCard(form),
    ...(await readPictures(id, form, paintings, previous)),
  };
};

/** A small occasion card: a few lines, one or two pages. */
const readOccasionCard = async (_id: string, form: FormData): Promise<OccasionCard> => {
  const language = findLanguage(form.get('language'));
  const template = findCardTemplate(form.get('template'));
  const category = findCategory(template.category)!;
  const startsAt = moment(text(form, 'startsAt', 16), 'the party');
  if (Date.parse(startsAt) < Date.now()) throw new FormProblem('The date is in the past.');
  const schedule = lines(form, 'schedule') ?? [];
  const page2 = Boolean(form.get('page2')) || schedule.length > 0;
  return {
    occasion: 'card',
    category: category.id,
    template: template.id,
    language,
    title: required(form, 'title', category.nameLabel.toLowerCase(), 50),
    detail: text(form, 'detail', 60) || undefined,
    message: text(form, 'message', 160) || undefined,
    startsAt,
    special: text(form, 'special', 60) || undefined,
    dressCode: text(form, 'dressCode', 60) || undefined,
    schedule,
    contacts: lines(form, 'contacts') ?? [],
    page2,
    ...readPlace(form),
    hosts: text(form, 'hosts', 80),
    story: [],
    photos: [],
    rsvpBy: replyDate(form, startsAt),
  };
};

const readers = { wedding: readWedding, birthday: readBirthday, babyshower: readShower, card: readOccasionCard };

export const readInvitation = async (id: string, form: FormData, previous?: Invitation): Promise<Invitation> => {
  const sent = form.get('occasion');
  const kind = sent === 'birthday' || sent === 'babyshower' || sent === 'card' ? sent : 'wedding';
  if (previous && kindOf(previous) !== kind) {
    throw new FormProblem('An invitation cannot be changed to another kind. Please make a new one.');
  }
  return readers[kind](id, form, previous);
};

/** Deletes pictures that the saved invitation no longer shows. */
export const dropUnusedPhotos = async (id: string, data: Invitation) => {
  const used = new Set(
    [
      ...data.story.map((chapter) => chapter.image),
      ...data.photos.map((photo) => photo.src),
      ...(isWedding(data) ? Object.values(data.pdf?.photos ?? {}) : []),
    ].map((src) =>
      src?.split('/').pop(),
    ),
  );
  const files = await readdir(photoDir(id)).catch(() => []);
  await Promise.all(files.filter((file) => !used.has(file)).map((file) => rm(path.join(photoDir(id), file))));
};
