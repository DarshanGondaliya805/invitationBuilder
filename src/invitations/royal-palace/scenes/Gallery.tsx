'use client';

import type { Photo } from '../../types';
import { ArchOutline } from '../art/ArchClips';
import { useWords } from '../../shared/lang';
import { Words } from '../../shared/Words';
import { Edge } from '../../shared/Edge';
import { useCoverflow } from '../../shared/useCoverflow';

/** Shown only when the customer has uploaded photos. */
export const Gallery = ({ photos }: { photos: Photo[] }) => {
  const { t } = useWords();
  const strip = useCoverflow<HTMLDivElement>();
  const uploaded = photos.filter((photo) => photo.src);
  if (!uploaded.length) return null;

  return (
    <>
    <Edge shape="arch" fill="#fbf0da" trim="#d8a84e" />
    <section className="rp-section rp-gallery">
      <Words className="rp-title" text={t.wed.moments} />
      <p className="rp-subtitle">{t.swipe}</p>
      <div className="rp-strip" ref={strip} tabIndex={0} role="group" aria-label={t.wed.moments}>
        {uploaded.map((photo) => (
          <figure key={photo.src}>
            <div className="rp-frame">
              <div className="rp-frame-window">
                <img src={photo.src} alt={photo.caption} loading="lazy" />
              </div>
              <ArchOutline shape="rp-clip-photo" />
            </div>
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
    </>
  );
};
