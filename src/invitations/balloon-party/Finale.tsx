import { longDate } from '../format';
import type { BirthdayInvitation } from '../types';
import { art } from './art';
import { useWords } from '../shared/lang';
import { Words } from '../shared/Words';
import { Edge } from '../shared/Edge';
import { Glow } from '../shared/Glow';

/** Where the party is, then the party itself as the sun goes down. */
export const Finale = ({ data, onReplay }: { data: BirthdayInvitation; onReplay: () => void }) => {
  const { t, language } = useWords();
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(data.venue.mapsQuery)}`;

  return (
    <>
      <Edge shape="scallop" fill="var(--cream)" />
      <section className="bp-section bp-venue">
        <Words className="bp-title" text={t.party.where} />
        <h3>{data.venue.name}</h3>
        <p>{data.venue.address}</p>
        <a className="bp-button" href={directions} target="_blank" rel="noopener noreferrer">
          {t.directions}
        </a>
        <img className="bp-gifts" {...art.gifts} alt="" loading="lazy" />
      </section>
      <Edge shape="scallop" fill="#231c5c" trim="#ffc93c" />
      <section className="bp-finale">
        <img {...art.evening} alt="The animal friends around a party table under glowing lights" loading="lazy" />
        <Glow colors={['#ffd866', '#ff9fd0', '#8fd0ff']} count={30} />
        <div className="bp-finale-words">
          <Words className="bp-title" text={t.party.seeYou} />
          <p>
            {longDate(data.startsAt, language)}, {data.city}
          </p>
          <p>{t.wed.love(data.hosts)}</p>
          <button type="button" className="bp-button" onClick={onReplay}>
            {t.party.again}
          </button>
        </div>
      </section>
    </>
  );
};
