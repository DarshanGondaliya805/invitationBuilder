import type { WeddingInvitation } from '../../types';
import { art } from '../art';
import { ArchOutline } from '../art/ArchClips';
import { useWords } from '../../shared/lang';
import { Words } from '../../shared/Words';
import { Edge } from '../../shared/Edge';

export const Venue = ({ venue }: { venue: WeddingInvitation['venue'] }) => {
  const { t } = useWords();
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.mapsQuery)}`;

  return (
    <>
    <Edge shape="arch" fill="#430818" trim="#d8a84e" />
    <section className="rp-section rp-venue">
      <Words className="rp-title" text={t.wed.where} />
      <div className="rp-frame rp-venue-view">
        <div className="rp-frame-window">
          <img {...art.dusk} alt="" loading="lazy" />
        </div>
        <ArchOutline shape="rp-clip-photo" />
      </div>
      <h3>{venue.name}</h3>
      <p>{venue.address}</p>
      <a className="rp-button" href={directions} target="_blank" rel="noopener noreferrer">
        {t.directions}
      </a>
    </section>
    </>
  );
};
