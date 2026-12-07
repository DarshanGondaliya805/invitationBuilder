import type { Photo } from '../types';
import { useWords } from '../shared/lang';
import { Words } from '../shared/Words';

/** The family's own photos. */
export const Moments = ({ mother, photos }: { mother: string; photos: Photo[] }) => {
  const { t } = useWords();
  const uploaded = photos.filter((photo) => photo.src);
  if (!uploaded.length) return null;

  return (
    <section className="gs-section gs-gallery">
      <Words className="gs-title" text={t.shower.moments} />
      <ul className={uploaded.length === 1 ? 'is-single' : ''}>
        {uploaded.map((photo) => (
          <li key={photo.src}>
            <img src={photo.src} alt={photo.caption || mother} loading="lazy" />
          </li>
        ))}
      </ul>
    </section>
  );
};
