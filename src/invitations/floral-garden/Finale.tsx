import { longDate } from '../format';
import type { WeddingInvitation } from '../types';
import { Flutter } from './Flutter';
import { art } from './art';
import { useWords } from '../shared/lang';
import { Words } from '../shared/Words';
import { Edge } from '../shared/Edge';

/** The venue, then the same garden after dark. */
export const Finale = ({ data, onReplay }: { data: WeddingInvitation; onReplay: () => void }) => {
  const { t, language } = useWords();
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(data.venue.mapsQuery)}`;

  return (
    <>
      <Edge shape="wave" fill="var(--mist)" trim="#d99aab" />
      <section className="fg-section fg-venue">
        <Words className="fg-title" text={t.wed.where} />
        <h3>{data.venue.name}</h3>
        <p>{data.venue.address}</p>
        <a className="fg-button" href={directions} target="_blank" rel="noopener noreferrer">
          {t.directions}
        </a>
      </section>
      <Edge shape="wave" fill="#0f2f45" trim="#f8e3a0" />
      <section className="fg-finale">
        <img {...art.evening} alt="The garden lit with fairy lights in the evening" loading="lazy" />
        <Flutter kind="firefly" count={10} />
        <div className="fg-finale-words">
          <Words className="fg-title" text={t.wed.waiting} />
          <p className="fg-finale-names">
            {data.bride.name} &amp; {data.groom.name}
          </p>
          <p>
            {longDate(data.weddingAt, language)}, {data.city}
          </p>
          <p>{t.wed.love(data.hosts)}</p>
          <button type="button" className="fg-button" onClick={onReplay}>
            {t.wed.walkAgain}
          </button>
        </div>
      </section>
    </>
  );
};
