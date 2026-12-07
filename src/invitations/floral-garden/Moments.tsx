import type { Photo } from '../types';
import { useWords } from '../shared/lang';
import { Words } from '../shared/Words';

/** The customer's photos, pegged to a string. */
export const Moments = ({ photos }: { photos: Photo[] }) => {
  const { t } = useWords();
  const uploaded = photos.filter((photo) => photo.src);
  if (!uploaded.length) return null;

  return (
    <section className="fg-section fg-gallery">
      <Words className="fg-title" text={t.wed.moments} />
      <ul className={uploaded.length === 1 ? 'is-single' : ''}>
        {uploaded.map((photo) => (
          <li key={photo.src}>
            <img src={photo.src} alt={photo.caption || t.wed.moments} loading="lazy" />
          </li>
        ))}
      </ul>
    </section>
  );
};
