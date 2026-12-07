'use client';

import { useRef } from 'react';
import { gsap, motionOk, useGSAP } from '../shared/gsap';
import type { StoryChapter } from '../types';
import { useWords } from '../shared/lang';
import { Words } from '../shared/Words';
import { Edge } from '../shared/Edge';

/** Each moment appears through a carved window that opens from the bottom up. */
export const Story = ({ chapters }: { chapters: StoryChapter[] }) => {
  const { t } = useWords();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        gsap.utils.toArray<HTMLElement>('.gs-moment').forEach((moment) => {
          const timeline = gsap.timeline({ scrollTrigger: { trigger: moment, start: 'top 72%' } });
          const window = moment.querySelector('.gs-window');
          if (window) {
            timeline
              .fromTo(window, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'power2.inOut' })
              .from(window.querySelector('img'), { scale: 1.35, duration: 1.8, ease: 'power2.out' }, 0);
          }
          timeline.from(moment.querySelector('.gs-words'), { opacity: 0, y: 22, duration: 0.7 }, 0.5);
        });
      });
    },
    { scope: root },
  );

  return (
    <>
    <Edge shape="lotus" fill="var(--ivory)" trim="#f29f05" />
    <section className="gs-section gs-story" ref={root}>
      <Words className="gs-title" text={t.shower.journey} />
      <ol>
        {chapters.map((chapter) => (
          <li key={chapter.title} className="gs-moment">
            {chapter.image && (
              <figure className="gs-window">
                <img src={chapter.image} width={768} height={1024} alt={chapter.title} loading="lazy" />
              </figure>
            )}
            <div className="gs-words">
              {chapter.when && <p className="gs-when">{chapter.when}</p>}
              <h3>{chapter.title}</h3>
              <p>{chapter.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
    </>
  );
};
