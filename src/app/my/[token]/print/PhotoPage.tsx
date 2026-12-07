import type { Photo } from '@/invitations/types';
import { printImage } from '@/lib/print-image';

/** Up to four of the customer's photos on one page. */
export const PhotoPage = async ({ photos, title }: { photos: Photo[]; title: string }) => {
  const shown = photos.filter((photo) => photo.src).slice(0, 4);
  if (!shown.length) return null;
  const pictures = await Promise.all(
    shown.map(async (photo) => ({ ...photo, picture: await printImage(photo.src!, 900) })),
  );

  return (
    <section className="pr-page pr-paper">
      <h3>{title}</h3>
      <div className={`pr-photos pr-photos-${shown.length}`}>
        {pictures.map((photo) => (
          <figure key={photo.src}>
            <img src={photo.picture} alt="" />
            {photo.caption && <figcaption>{photo.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  );
};
