'use client';

import { useRef } from 'react';
import { gsap, motionOk, useGSAP } from '../shared/gsap';
import type { StoryChapter } from '../types';
import { useWords } from '../shared/lang';
import { Words } from '../shared/Words';
import { Edge } from '../shared/Edge';

/** The child's first years, each moment tumbling in like a toy block. */
export const Story = ({ child, chapters }: { child: string; chapters: StoryChapter[] }) => {
  const { t } = useWords();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        gsap.utils.toArray<HTMLElement>('.bp-moment').forEach((moment, i) => {
          gsap.from(moment, {
            x: i % 2 ? 140 : -140,
            rotate: i % 2 ? 12 : -12,
            opacity: 0,
            duration: 1,
            ease: 'back.out(1.5)',
            scrollTrigger: { trigger: moment, start: 'top 78%' },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <>
    <Edge shape="scallop" fill="var(--sky)" />
    <section className="bp-section bp-story" ref={root}>
      <Words className="bp-title" text={t.party.grow(child)} />
      <ol>
        {chapters.map((chapter) => (
          <li key={chapter.title} className="bp-moment">
            {chapter.image && <img src={chapter.image} width={768} height={1024} alt={chapter.title} loading="lazy" />}
            <div>
              {chapter.when && <p className="bp-when">{chapter.when}</p>}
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
