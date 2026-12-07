import { longDate } from '../format';
import type { BabyShowerInvitation } from '../types';
import { art } from './art';
import { useWords } from '../shared/lang';
import { Words } from '../shared/Words';
import { Edge } from '../shared/Edge';
import { Glow } from '../shared/Glow';

/** The venue, then the courtyard lit with lamps. */
export const Finale = ({ data, onReplay }: { data: BabyShowerInvitation; onReplay: () => void }) => {
  const { t, language } = useWords();
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(data.venue.mapsQuery)}`;

  return (
    <>
      <Edge shape="lotus" fill="var(--ivory)" trim="#f29f05" />
      <section className="gs-section gs-venue">
        <Words className="gs-title" text={t.shower.where} />
        <h3>{data.venue.name}</h3>
        <p>{data.venue.address}</p>
        <a className="gs-button" href={directions} target="_blank" rel="noopener noreferrer">
          {t.directions}
        </a>
      </section>
      <Edge shape="lotus" fill="#0c2f4a" trim="#f2c14e" />
      <section className="gs-finale">
        <img {...art.evening} alt="A courtyard lit with lamps around an empty cradle" loading="lazy" />
        <Glow colors={['#ffd36b', '#ff9a3c']} count={30} />
        <div className="gs-finale-words">
          <Words className="gs-title" text={t.shower.await} />
          <p>
            {longDate(data.startsAt, language)}, {data.city}
          </p>
          <p>{t.shower.love(data.hosts)}</p>
          <button type="button" className="gs-button" onClick={onReplay}>
            {t.shower.seeAgain}
          </button>
        </div>
      </section>
    </>
  );
};
