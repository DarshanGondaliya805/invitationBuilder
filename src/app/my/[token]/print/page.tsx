import { notFound } from 'next/navigation';
import { clockTime, dateParts, longDate, shortDate } from '@/invitations/format';
import { copy, findLanguage } from '@/invitations/copy';
import { findDesign } from '@/invitations/designs';
import { occasionOf } from '@/invitations/occasion';
import { art as garden } from '@/invitations/floral-garden/art';
import { art as palace } from '@/invitations/royal-palace/art';
import { isBabyShower, isBirthday } from '@/invitations/types';
import { applyPlan, planOf } from '@/lib/plans';
import { printImage } from '@/lib/print-image';
import { findByToken, isExpired } from '@/lib/store';
import { BirthdayPages } from './BirthdayPages';
import { LinkPage } from './LinkPage';
import { PhotoPage } from './PhotoPage';
import { ShowerPages } from './ShowerPages';
import './print.css';

export const metadata = { title: 'Invitation PDF', robots: { index: false } };

type PrintProps = {
  params: Promise<{ token: string }>;
  /** The public address of the site, for the link and QR code. */
  searchParams: Promise<{ site?: string }>;
};

/** The still, printable version of the invitation. The PDF is a picture of this page. */
export default async function PrintPage({ params, searchParams }: PrintProps) {
  const invitation = findByToken((await params).token);
  if (!invitation?.slug || isExpired(invitation)) notFound();

  const data = applyPlan(invitation.data, planOf(invitation.plan));
  const link = `${(await searchParams).site ?? ''}/i/${invitation.slug}`;
  if (isBirthday(data)) return <BirthdayPages data={data} link={link} pin={invitation.pin} />;
  if (isBabyShower(data)) return <ShowerPages data={data} link={link} pin={invitation.pin} />;

  const { bride, groom, venue } = data;
  const language = findLanguage(data.language);
  const t = copy[language];
  const date = dateParts(data.weddingAt, language);
  const longest = Math.max(bride.name.length, groom.name.length, 7);

  const design = findDesign(data.design).id;
  const floral = design === 'floral-garden';
  const art = floral
    ? { dusk: garden.morning, night: garden.evening, toran: garden.canopy, florals: garden.bouquet, couple: garden.couple, elephant: garden.swing }
    : palace;
  // Pictures on the paper pages are flattened onto the paper's own colour.
  const paper = { background: floral ? '#fffdf8' : '#fbf0da' };
  const [dusk, night, toran, florals, couple, elephant] = await Promise.all([
    printImage(art.dusk.src, 864),
    printImage(art.night.src, 864),
    printImage(art.toran.src, 900, { seeThrough: true }),
    printImage(art.florals.src, 360, paper),
    printImage(art.couple.src, 420, paper),
    printImage(art.elephant.src, 600, paper),
  ]);
  const events = await Promise.all(
    data.events.map(async (event) => ({ ...event, picture: await printImage(`/art/${design}/ceremony-${event.kind}.webp`, 300, paper) })),
  );
  return (
    <main lang={language} className={floral ? 'pr pr-floral' : 'pr'} style={{ '--name-length': longest } as React.CSSProperties}>
      <section className="pr-page pr-cover">
        <img className="pr-sky" src={dusk} alt="" />
        <img className="pr-toran" src={toran} alt="" />
        <div className="pr-cover-words">
          {data.blessing && <p className="pr-blessing">{data.blessing}</p>}
          <h1>
            <span>{bride.name}</span>
            <small>&amp;</small>
            <span>{groom.name}</span>
          </h1>
          <p>{t.couple[occasionOf(data)].announce}</p>
          <p className="pr-cover-date">
            {longDate(data.weddingAt, language)}
            <br />
            {data.city}
          </p>
        </div>
      </section>

      <section className="pr-page pr-paper">
        <img className="pr-flowers pr-flowers-left" src={florals} alt="" />
        <img className="pr-flowers pr-flowers-right" src={florals} alt="" />
        <p className="pr-hosts">{data.hosts}</p>
        <p>{t.wed.lead(t.couple[occasionOf(data)].noun)}</p>
        <h2>{bride.name}</h2>
        <p className="pr-family">{bride.family}</p>
        <p>{t.wed.with}</p>
        <h2>{groom.name}</h2>
        <p className="pr-family">{groom.family}</p>
        <div className="pr-date">
          <span>{date.weekday}</span>
          <strong>{date.day}</strong>
          <span>
            {date.month} {date.year}
          </span>
        </div>
        <p>
          {t.wed.timeAt(clockTime(data.weddingAt, language), venue.name)}, {data.city}
        </p>
        <img className="pr-couple" src={couple} alt="" />
      </section>

      <section className="pr-page pr-paper pr-events">
        <h3>{t.wed.celebrate}</h3>
        <ul>
          {events.map((event) => (
            <li key={event.kind}>
              <img src={event.picture} alt="" />
              <div>
                <h4>{t.events[event.kind]}</h4>
                <p>
                  {shortDate(event.startsAt, language)}, {clockTime(event.startsAt, language)}
                </p>
                <p>{event.place}</p>
                {event.dressCode && <p className="pr-dress">{t.dressCode(event.dressCode)}</p>}
              </div>
            </li>
          ))}
        </ul>
        {data.events.length < 3 && <img className="pr-elephant" src={elephant} alt="" />}
      </section>

      <PhotoPage photos={data.photos} title={t.pdf.photos} />
      <LinkPage data={data} link={link} pin={invitation.pin} sky={night} />
    </main>
  );
}
