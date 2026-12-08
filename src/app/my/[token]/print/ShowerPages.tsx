import type { CSSProperties } from 'react';
import { copy, findLanguage } from '@/invitations/copy';
import { clockTime, dateParts, longDate } from '@/invitations/format';
import { art } from '@/invitations/godh-bharai/art';
import type { BabyShowerInvitation } from '@/invitations/types';
import { printImage } from '@/lib/print-image';
import { FamilyPage } from './FamilyPage';
import { LinkPage } from './LinkPage';
import { PhotoPage } from './PhotoPage';

type ShowerPagesProps = { data: BabyShowerInvitation; link: string; pin: string | null };

export const ShowerPages = async ({ data, link, pin }: ShowerPagesProps) => {
  const language = findLanguage(data.language);
  const t = copy[language];
  const date = dateParts(data.startsAt, language);
  const paper = { background: '#fff8ea' };
  const [courtyard, evening, toran, swing, lap] = await Promise.all([
    printImage(art.courtyard.src, 864),
    printImage(art.evening.src, 864),
    printImage(art.toran.src, 900, { seeThrough: true }),
    printImage(art.swing.src, 440, { seeThrough: true }),
    printImage(art.lap.src, 640, paper),
  ]);

  return (
    <main lang={language} className="pr pr-shower" style={{ '--name-length': Math.max(data.mother.length, 7) } as CSSProperties}>
      <section className="pr-page pr-cover">
        <img className="pr-sky" src={courtyard} alt="" />
        <img className="pr-toran" src={toran} alt="" />
        <div className="pr-cover-words">
          {data.blessing && <p className="pr-blessing">{data.blessing}</p>}
          <h1>
            <span>{t.shower.of(data.mother, data.ceremony)}</span>
            <strong>{t.shower.names[data.ceremony] ?? data.ceremony}</strong>
          </h1>
          <p className="pr-cover-date">
            {longDate(data.startsAt, language)}
            <br />
            {data.city}
          </p>
        </div>
        <img className="pr-seat" src={swing} alt="" />
      </section>

      <section className="pr-page pr-paper">
        <p className="pr-hosts">{data.hosts}</p>
        <p>{t.shower.inviteTo}</p>
        <h2>{data.mother}</h2>
        {data.father && <p>{t.shower.and(data.father)}</p>}
        <p>{t.shower.waitFor}</p>
        <div className="pr-date">
          <span>{date.weekday}</span>
          <strong>{date.day}</strong>
          <span>
            {date.month} {date.year}
          </span>
        </div>
        <p>
          {t.wed.timeAt(clockTime(data.startsAt, language), data.venue.name)}, {data.city}
        </p>
        {data.dressCode && <p className="pr-dress">{t.dressCode(data.dressCode)}</p>}
        <img className="pr-lap" src={lap} alt="" />
      </section>

      <FamilyPage data={data} />
      <PhotoPage photos={data.photos} title={t.shower.moments} />
      <LinkPage data={data} link={link} pin={pin} sky={evening} />
    </main>
  );
};
