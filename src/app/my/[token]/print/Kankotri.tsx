import type { CSSProperties, ReactNode } from 'react';
import { copy, findLanguage } from '@/invitations/copy';
import { findDesign } from '@/invitations/designs';
import { clockTime, longDate } from '@/invitations/format';
import { art as garden } from '@/invitations/floral-garden/art';
import { cardDate, kankotriArt, letterOf, titledNames } from '@/invitations/kankotri';
import { occasionOf } from '@/invitations/occasion';
import { Divider } from '@/invitations/shared/Divider';
import { art as palace } from '@/invitations/royal-palace/art';
import type { Person, WeddingInvitation } from '@/invitations/types';
import { printImage } from '@/lib/print-image';
import { ClassicSheet } from './ClassicSheet';
import { FamilyPage } from './FamilyPage';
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

type KankotriProps = { data: WeddingInvitation; link: string; pin: string | null };

/** A wedding or engagement card laid out the way families print it. */
export const Kankotri = async ({ data, link, pin }: KankotriProps) => {
  const { bride, groom, venue, card } = data;
  const language = findLanguage(data.language);
  const t = copy[language];
  const occasion = occasionOf(data);
  const design = findDesign(data.design).id;
  const paintings = kankotriArt(design);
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

  const names = { '--name-length': Math.max(first.length, second.length, 8) } as CSSProperties;

  return (
    <main lang={language} className={`pr kt kt-${paintings.theme}`} style={names}>
      <Painted painting={cover} kind="cover">
        {data.blessing && (
          <>
            <img className="kt-ganesh" src={ganesh} alt="" />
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

      {programme.map((group, index) => (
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

      <FamilyPage data={data} painting={page} />
      <PhotoPage photos={data.photos} title={t.pdf.photos} />
      <ClassicSheet data={data} events={data.events} ganesh={ganesh} emblem={emblem} horse={horse} />
      <LinkPage data={data} link={link} pin={pin} sky={cover} painted />
    </main>
  );
};
