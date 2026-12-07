import type { Photo } from '../types';
import { useWords } from '../shared/lang';
import { Words } from '../shared/Words';
import { Edge } from '../shared/Edge';

/** The family's own photos. */
export const Moments = ({ child, photos }: { child: string; photos: Photo[] }) => {
  const { t } = useWords();
  const uploaded = photos.filter((photo) => photo.src);
  if (!uploaded.length) return null;

  return (
    <>
    <Edge shape="scallop" fill="var(--mint)" />
    <section className="bp-section bp-gallery">
      <Words className="bp-title" text={t.party.moments} />
      <ul className={uploaded.length === 1 ? 'is-single' : ''}>
        {uploaded.map((photo) => (
          <li key={photo.src}>
            <img src={photo.src} alt={photo.caption || child} loading="lazy" />
          </li>
        ))}
      </ul>
    </section>
    </>
  );
};
