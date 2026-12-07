'use client';

import { useRef } from 'react';
import { longDate } from '../format';
import { gsap, motionOk, useGSAP } from '../shared/gsap';
import type { BabyShowerInvitation } from '../types';
import { art } from './art';
import { useWords } from '../shared/lang';
import { Glow } from '../shared/Glow';
import { useDepth } from '../shared/useDepth';

export const Hero = ({ data, revealed }: { data: BabyShowerInvitation; revealed: boolean }) => {
  const { t, language } = useWords();
  const root = useRef<HTMLElement>(null);
  useDepth(root);

  useGSAP(
    () => {
      if (!revealed) return;
      gsap.matchMedia().add(motionOk, () => {
        gsap
          .timeline()
          .from('.gs-hero-painting', { scale: 1.3, duration: 3.5, ease: 'power2.out' }, 0)
          .from('.gs-toran', { yPercent: -100, duration: 1.6, ease: 'power3.out' }, 0.2)
          .from('.gs-blessing', { opacity: 0, y: 14, duration: 0.7 }, 0.8)
          .from('.gs-name', { clipPath: 'inset(0 100% 0 0)', duration: 1.2, ease: 'power1.inOut' }, 1.1)
          .from('.gs-ceremony', { opacity: 0, scale: 0.7, duration: 0.9, ease: 'back.out(2)' }, 1.9)
          .from('.gs-swing-in', { y: -90, opacity: 0, rotate: 7, duration: 2.2, ease: 'elastic.out(1, 0.55)' }, 1.2)
          .from('.gs-hero-after', { opacity: 0, y: 18, duration: 0.7, stagger: 0.2 }, 2.5);
      });
    },
    { scope: root, dependencies: [revealed], revertOnUpdate: true },
  );

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        const scrollTrigger = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to('.gs-hero-court', { yPercent: 16, ease: 'none', scrollTrigger });
        gsap.to('.gs-hero-words', { yPercent: -20, opacity: 0, ease: 'none', scrollTrigger });
      });
    },
    { scope: root },
  );

  return (
    <section className="gs-hero" ref={root}>
      <div className="gs-hero-court" data-depth="-10">
        <img className="gs-hero-painting" {...art.courtyard} alt="" />
      </div>
      <Glow colors={["#ffb627","#ff8a3c"]} />
      <img className="gs-toran" {...art.toran} alt="" data-depth="7" />
      <div className="gs-hero-words" data-depth="5">
        {data.blessing && <p className="gs-blessing">{data.blessing}</p>}
        <h1>
          <span className="gs-name">{t.shower.of(data.mother, data.ceremony)}</span>
          <span className="gs-ceremony">{t.shower.names[data.ceremony] ?? data.ceremony}</span>
        </h1>
        <p className="gs-hero-after gs-hero-date">
          {longDate(data.startsAt, language)}
          <br />
          {data.city}
        </p>
      </div>
      <div className="gs-seat" data-depth="14">
        <div className="gs-swing-in">
          <img className="gs-swing" {...art.swing} alt="The mother-to-be on a flower swing" />
        </div>
      </div>
      <p className="gs-hint gs-hero-after">{t.shower.scroll}</p>
    </section>
  );
};
