import type { CSSProperties, ReactNode } from 'react';
import { copy, findLanguage } from '@/invitations/copy';
import { findDesign } from '@/invitations/designs';
import { clockTime, longDate } from '@/invitations/format';
import { art as garden } from '@/invitations/floral-garden/art';
import { cardDate, findInk, findTemplate, kankotriArt, letterOf, titledNames } from '@/invitations/kankotri';
import { occasionOf } from '@/invitations/occasion';
import { Divider } from '@/invitations/shared/Divider';
import { art as palace } from '@/invitations/royal-palace/art';
import type { Person, WeddingInvitation } from '@/invitations/types';
import { printImage } from '@/lib/print-image';
import { ClassicSheet } from './ClassicSheet';
import { FamilyPage, familyLines } from './FamilyPage';
import { LinkPage } from './LinkPage';
import { PhotoPage } from './PhotoPage';

type PaintedProps = {
  painting: string;
  kind: 'cover' | 'page';
  children: ReactNode;
  /** A small picture that takes whatever room the words leave. */
  fill?: string;
};

const Painted = ({ painting, kind, children, fill }: PaintedProps) => (
  <section className={`pr-page kt-painted kt-${kind}`}>
    <img className="pr-sky" src={painting} alt="" />
    <div className="kt-fit">
      <div className="kt-flow">{children}</div>
      {fill && <img className="kt-fill" src={fill} alt="" />}
    </div>
  </section>
);

type KankotriProps = { data: WeddingInvitation; link: string; pin: string | null; preview?: boolean };

/** A wedding or engagement card laid out the way families print it. */
export const Kankotri = async ({ data, link, pin, preview }: KankotriProps) => {
  const { bride, groom, venue, card } = data;
  const language = findLanguage(data.language);
  const t = copy[language];
  const occasion = occasionOf(data);
  const { pdf } = data;
  // A PDF-only card names its own template; its pictures come from the matching animated design.
  const design = pdf ? findTemplate(pdf.template).design : findDesign(data.design).id;
  const paintings = kankotriArt(design, pdf?.template);
  const ink = findInk(pdf?.ink).colour;
  const pages = pdf?.pages ?? { family: true, programme: true, photos: true };
  const [first, second] = titledNames(data, language);
  const letter = letterOf(data, language, cardDate(data.weddingAt, language));

  const paper = { background: paintings.theme === 'floral' ? '#fdf4ec' : '#f8ecd5' };
  const [cover, page, ganesh, couple] = await Promise.all([
    printImage(paintings.cover, 1024),
    printImage(paintings.page, 1024),
    printImage('/art/shared/ganesh.webp', 520, { seeThrough: true }),
    printImage((design === 'floral-garden' ? garden.couple : palace.couple).src, 460, paper),
  ]);
  const [emblem, horse] = await Promise.all([
    printImage(`/art/${design}/ceremony-${occasion}.webp`, 220, { seeThrough: true }),
    printImage(`/art/${design}/ceremony-jaan.webp`, 260, { seeThrough: true }),
  ]);
  const events = await Promise.all(
    data.events.map(async (event) => ({
      ...event,
      picture: await printImage(`/art/${design}/ceremony-${event.kind}.webp`, 240, paper),
    })),
  );

  // The photo edition: the couple's own pictures, cut to the frame the card shows them in.
  const shots = pdf?.edition === 'photo' ? pdf.photos : undefined;
  const portrait =
    shots && (shots.couple || shots.bride || shots.groom)
      ? {
          couple: shots.couple && (await printImage(shots.couple, 900, { height: shots.bride || shots.groom ? 700 : 1100 })),
          bride: shots.bride && (await printImage(shots.bride, 600, { height: 760 })),
          groom: shots.groom && (await printImage(shots.groom, 600, { height: 760 })),
        }
      : undefined;

  const kin = (name: string, person: Person) => (
    <div className="kt-person">
      <h2>{name}</h2>
      {person.family && <p className="kt-strong">{person.family}</p>}
      {(
        [
          [t.card.grandparents, person.grandparents],
          [t.card.home, person.home],
          [t.card.mosal, person.mosal],
        ] as const
      ).map(
        ([title, value]) =>
          value && (
            <p key={title}>
              <b>{title}:</b> {value}
            </p>
          ),
      )}
    </div>
  );

  // Six pictured ceremonies fit a page; more are shared evenly over two.
  const perPage = Math.ceil(events.length / Math.ceil(events.length / 6));
  const programme = events.length > 1 ? Array.from({ length: Math.ceil(events.length / perPage) }, (_, i) => events.slice(i * perPage, (i + 1) * perPage)) : [];

  // A PDF with only a few family lines puts them on the venue page instead of a nearly empty page.
  const light = Boolean(pdf && card && !card.children && !card.memory && !card.welcomers && familyLines(card) <= 4);
  const names = {
    '--name-length': Math.max(first.length, second.length, 8),
    ...(ink && { '--kt-deep': ink }),
  } as CSSProperties;

  return (
    <main lang={language} className={`pr kt kt-${paintings.theme}${preview ? ' pr-preview' : ''}`} style={names}>
      <Painted painting={cover} kind="cover">
        {data.blessing && (
          <>
            {pdf?.ganesh !== false && <img className="kt-ganesh" src={ganesh} alt="" />}
            <p className="kt-om">{data.blessing}</p>
          </>
        )}
        {card?.deity && <p className="kt-deity">{t.card.deity(card.deity)}</p>}
        {data.blessing && <p className="kt-shloka">{t.card.shloka}</p>}
        <h3 className="kt-shubh">{t.card.shubh[occasion]}</h3>
        <h1>
          <span>{first}</span>
          <small>{t.wed.with}</small>
          <span>{second}</span>
        </h1>
        <p className="kt-when">{longDate(data.weddingAt, language)}</p>
        <p>{data.city}</p>
        <p className="kt-hosts">{data.hosts}</p>
        <p className="kt-to">
          <span>{t.card.to}</span>
          <i />
        </p>
      </Painted>

      {portrait && (
        <Painted painting={page} kind="page">
          <div className={`kt-portrait kt-shape-${pdf?.shape ?? 'arch'}`}>
            {portrait.couple && <img className="kt-couple" src={portrait.couple} alt="" />}
            {(portrait.bride || portrait.groom) && (
              <div className="kt-pair">
                {portrait.bride && (
                  <figure>
                    <img src={portrait.bride} alt="" />
                    <figcaption>{first}</figcaption>
                  </figure>
                )}
                {portrait.groom && (
                  <figure>
                    <img src={portrait.groom} alt="" />
                    <figcaption>{second}</figcaption>
                  </figure>
                )}
              </div>
            )}
            <Divider className="kt-divider" />
            <p className="kt-portrait-names">
              {first} <small>{t.wed.with}</small> {second}
            </p>
            <p className="kt-when">{longDate(data.weddingAt, language)}</p>
          </div>
        </Painted>
      )}

      <Painted painting={page} kind="page">
        {data.blessing && <p className="kt-om">{data.blessing}</p>}
        <p className="kt-letter">{letter.opening}</p>
        {kin(first, bride)}
        <Divider className="kt-divider" />
        <p className="kt-joining">{letter.joining}</p>
        {kin(second, groom)}
        {t.letter.after && <p className="kt-after">{t.letter.after}</p>}
        <div className="kt-muhurat">
          <h4>{t.letter.muhurat}</h4>
          <p>{letter.fixed}</p>
          <p className="kt-strong">
            {t.wed.timeAt(clockTime(data.weddingAt, language), venue.name)}, {data.city}
          </p>
        </div>
        <p className="kt-letter">{letter.closing}</p>
      </Painted>

      {pages.programme && programme.map((group, index) => (
        <Painted key={group[0].kind} painting={page} kind="page" fill={index === programme.length - 1 ? couple : undefined}>
          <h3 className="kt-title">{t.card.occasions}</h3>
          <Divider className="kt-divider" />
          <ul className="kt-events">
            {group.map((event) => (
              <li key={event.kind}>
                <img src={event.picture} alt="" />
                <h4>{t.events[event.kind]}</h4>
                <p className="kt-strong">{cardDate(event.startsAt, language)}</p>
                <p>
                  {t.letter.when}: {clockTime(event.startsAt, language)}
                </p>
                <p>
                  {t.letter.where}: {event.place}
                </p>
                {event.dressCode && <p className="kt-dress">{t.dressCode(event.dressCode)}</p>}
              </li>
            ))}
          </ul>
        </Painted>
      ))}

      {pages.family && !light && <FamilyPage data={data} painting={page} hideVenue={Boolean(pdf)} />}
      {pages.photos && <PhotoPage photos={data.photos} title={t.pdf.photos} />}
      {!pdf && <ClassicSheet data={data} events={data.events} ganesh={ganesh} emblem={emblem} horse={horse} />}
      <LinkPage data={data} link={link} pin={pin} sky={cover} painted mapCode={Boolean(pdf)} family={light && pages.family ? card : undefined} />
    </main>
  );
};
