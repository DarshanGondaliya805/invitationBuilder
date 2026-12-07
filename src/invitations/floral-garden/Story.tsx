'use client';

import { useRef } from 'react';
import { gsap, motionOk, useGSAP } from '../shared/gsap';
import type { StoryChapter } from '../types';
import { useWords } from '../shared/lang';
import { Words } from '../shared/Words';

/** One bend of the vine, drawn in a 100 by 100 box and repeated down the page. */
const bend = (i: number) => {
  const y = i * 100;
  const side = i % 2 ? 18 : 82;
  return `C ${side} ${y + 20}, ${side} ${y + 80}, 50 ${y + 100}`;
};

/** A vine grows down the page as the guest scrolls, with a snapshot hung beside it at each moment. */
export const Story = ({ chapters }: { chapters: StoryChapter[] }) => {
  const { t } = useWords();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        gsap.fromTo(
          '.fg-vine',
          { clipPath: 'inset(0% 0% 100% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: { trigger: '.fg-moments', start: 'top 75%', end: 'bottom 75%', scrub: 0.6 },
          },
        );
        gsap.utils.toArray<HTMLElement>('.fg-moment').forEach((moment, i) => {
          const scrollTrigger = { trigger: moment, start: 'top 70%' };
          gsap.from(moment.querySelector('.fg-bloom'), {
            scale: 0,
            rotate: -120,
            duration: 0.9,
            ease: 'back.out(2.5)',
            scrollTrigger,
          });
          gsap.from(moment.querySelectorAll('.fg-snap, .fg-moment-words'), {
            opacity: 0,
            x: i % 2 ? 60 : -60,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger,
          });
        });
      });
    },
    { scope: root },
  );

  const path = `M 50 0 ${chapters.map((_, i) => bend(i)).join(' ')}`;

  return (
    <section className="fg-section fg-story" ref={root}>
      <Words className="fg-title" text={t.wed.gardenStory} />
      <div className="fg-moments">
        <svg className="fg-vine" viewBox={`0 0 100 ${chapters.length * 100}`} preserveAspectRatio="none" aria-hidden="true">
          <path d={path} />
        </svg>
        <ol>
          {chapters.map((chapter) => (
            <li key={chapter.title} className="fg-moment">
              <span className="fg-bloom" aria-hidden="true" />
              {chapter.image && (
                <figure className="fg-snap">
                  <img src={chapter.image} width={768} height={1024} alt={chapter.title} loading="lazy" />
                </figure>
              )}
              <div className="fg-moment-words">
                <p className="fg-when">{chapter.when}</p>
                <h3>{chapter.title}</h3>
                <p>{chapter.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
