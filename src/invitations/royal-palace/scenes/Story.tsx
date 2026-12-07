'use client';

import { useRef } from 'react';
import type { StoryChapter } from '../../types';
import { ArchOutline } from '../art/ArchClips';
import { Stars } from '../art/Stars';
import { gsap, motionOk, useGSAP } from '../../shared/gsap';
import { useWords } from '../../shared/lang';
import { Words } from '../../shared/Words';

export const Story = ({ chapters }: { chapters: StoryChapter[] }) => {
  const { t } = useWords();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        gsap.utils.toArray<HTMLElement>('.rp-chapter').forEach((chapter) => {
          const frame = chapter.querySelector('.rp-frame');
          const picture = chapter.querySelector('.rp-frame img');
          const words = chapter.querySelectorAll('.rp-chapter-words > *');
          const enter = { trigger: chapter, start: 'top 72%' };

          gsap.from(words, { opacity: 0, y: 30, duration: 0.8, stagger: 0.14, delay: 0.35, scrollTrigger: enter });
          if (!frame) return;
          gsap.from(frame, { opacity: 0, y: 70, scale: 0.86, duration: 1.3, ease: 'power3.out', scrollTrigger: enter });
          // The painting drifts inside its arch, like looking through a window.
          gsap.fromTo(
            picture,
            { yPercent: -5, scale: 1.14 },
            {
              yPercent: 5,
              scale: 1.14,
              ease: 'none',
              scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          );
        });
      });
    },
    { scope: root },
  );

  if (!chapters.length) return null;

  return (
    <section className="rp-section rp-story" ref={root}>
      <Stars count={60} />
      <Words className="rp-title" text={t.wed.story} />
      <ol className="rp-chapters">
        {chapters.map((chapter) => (
          <li key={chapter.title} className="rp-chapter">
            {chapter.image && (
              <div className="rp-frame">
                <div className="rp-frame-window">
                  <img src={chapter.image} width={768} height={1024} alt={chapter.title} loading="lazy" />
                </div>
                <ArchOutline shape="rp-clip-photo" />
              </div>
            )}
            <div className="rp-chapter-words">
              <p className="rp-when">{chapter.when}</p>
              <h3>{chapter.title}</h3>
              <p>{chapter.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};
