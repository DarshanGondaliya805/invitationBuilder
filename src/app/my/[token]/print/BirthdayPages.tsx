import type { CSSProperties } from 'react';
import { art } from '@/invitations/balloon-party/art';
import { copy, findLanguage } from '@/invitations/copy';
import { clockTime, dateParts, longDate } from '@/invitations/format';
import type { BirthdayInvitation } from '@/invitations/types';
import { printImage } from '@/lib/print-image';
import { FamilyPage } from './FamilyPage';
import { LinkPage } from './LinkPage';
import { PhotoPage } from './PhotoPage';

type BirthdayPagesProps = { data: BirthdayInvitation; link: string; pin: string | null };

export const BirthdayPages = async ({ data, link, pin }: BirthdayPagesProps) => {
  const language = findLanguage(data.language);
  const t = copy[language];
  const date = dateParts(data.startsAt, language);
  const paper = { background: '#fff9f0' };
  const [sky, evening, bunting, hotAir, friends, gifts] = await Promise.all([
    printImage(art.sky.src, 864),
    printImage(art.evening.src, 864),
    printImage(art.bunting.src, 900, { seeThrough: true }),
    printImage(art.hotAir.src, 420, { seeThrough: true }),
    printImage(art.friends.src, 900, paper),
    printImage(art.gifts.src, 600, paper),
  ]);

  return (
    <main lang={language} className="pr pr-party" style={{ '--name-length': Math.max(data.child.length, 6) } as CSSProperties}>
      <section className="pr-page pr-cover">
        <img className="pr-sky" src={sky} alt="" />
        <img className="pr-toran" src={bunting} alt="" />
        <div className="pr-cover-words">
          <h1>{data.child}</h1>
          <p>{t.party.turning}</p>
          <p className="pr-age">{data.age}</p>
          <p className="pr-cover-date">
            {longDate(data.startsAt, language)}
            <br />
            {data.city}
          </p>
        </div>
        <img className="pr-hot-air" src={hotAir} alt="" />
      </section>

      <section className="pr-page pr-paper">
        <img className="pr-friends" src={friends} alt="" />
        <p className="pr-hosts">{data.hosts}</p>
        <p>{t.party.inviteTo}</p>
        <h2>
          {t.party.birthday(data.child, data.age)}
        </h2>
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
        {data.dressCode && <p className="pr-dress">{t.party.wear(data.dressCode)}</p>}
        <img className="pr-gifts" src={gifts} alt="" />
      </section>

      <FamilyPage data={data} />
      <PhotoPage photos={data.photos} title={t.party.moments} />
      <LinkPage data={data} link={link} pin={pin} sky={evening} />
    </main>
  );
};
