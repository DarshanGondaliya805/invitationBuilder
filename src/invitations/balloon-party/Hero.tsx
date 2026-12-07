'use client';

import { useRef } from 'react';
import { longDate } from '../format';
import { gsap, motionOk, useGSAP } from '../shared/gsap';
import type { BirthdayInvitation } from '../types';
import { art } from './art';
import { useWords } from '../shared/lang';
import { Ornament } from '../shared/Ornament';
import { Glow } from '../shared/Glow';
import { useDepth } from '../shared/useDepth';

export const Hero = ({ data, revealed }: { data: BirthdayInvitation; revealed: boolean }) => {
  const { t, language } = useWords();
  const root = useRef<HTMLElement>(null);
  useDepth(root);
  // Only English letters can bounce in one by one; Gujarati and Hindi letters must stay joined.
  const letters = /^[\p{Script=Latin}\s'’.-]+$/u.test(data.child)
    ? Array.from(new Intl.Segmenter().segment(data.child), ({ segment }) => segment)
    : [data.child];

  useGSAP(
    () => {
      if (!revealed) return;
      gsap.matchMedia().add(motionOk, () => {
        gsap
          .timeline()
          .from('.bp-hero-painting', { scale: 1.3, duration: 3.2, ease: 'power2.out' }, 0)
          .from('.bp-bunting', { yPercent: -110, duration: 1.2, ease: 'bounce.out' }, 0.3)
          .from('.bp-name span', { y: 40, opacity: 0, rotate: -14, duration: 0.6, stagger: 0.07, ease: 'back.out(2.6)' }, 0.8)
          .from('.bp-turning', { opacity: 0, duration: 0.5 }, 1.5)
          // The age is the big moment: it inflates like a balloon.
          .from('.bp-age', { scale: 0, rotate: -30, duration: 1.4, ease: 'elastic.out(1, 0.45)' }, 1.7)
          .from('.bp-flight', { y: () => window.innerHeight * 0.55, duration: 2.6, ease: 'power2.out' }, 1.1)
          .from('.bp-hero-after', { opacity: 0, y: 18, duration: 0.7, stagger: 0.2 }, 2.6);
      });
    },
    { scope: root, dependencies: [revealed], revertOnUpdate: true },
  );

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        const scrollTrigger = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to('.bp-hero-sky', { yPercent: 16, ease: 'none', scrollTrigger });
        // The hot-air balloon lifts off as the guest scrolls on.
        gsap.to('.bp-lift', { yPercent: -45, xPercent: 14, ease: 'none', scrollTrigger });
      });
    },
    { scope: root },
  );

  return (
    <section className="bp-hero" ref={root}>
      <div className="bp-hero-sky" data-depth="-10">
        <img className="bp-hero-painting" {...art.sky} alt="" />
      </div>
      <Glow colors={['#ffffff', '#ffe27a', '#ffb3c8']} />
      <img className="bp-bunting" {...art.bunting} alt="" data-depth="8" />
      <div className="bp-hero-words">
        <h1 aria-label={`${data.child} ${t.party.turning} ${data.age}`}>
          <span className="bp-name" aria-hidden="true">
            {letters.map((letter, i) => (
              <span key={i}>{letter}</span>
            ))}
          </span>
        </h1>
        <p className="bp-turning">{t.party.turning}</p>
        <div className="bp-age-spot">
          <Ornament kind="rays" className="bp-rays" />
          <p className="bp-age" aria-hidden="true">
            {data.age}
          </p>
        </div>
        <p className="bp-hero-after bp-hero-date">
          {longDate(data.startsAt, language)}
          <br />
          {data.city}
        </p>
      </div>
      <div className="bp-lift" data-depth="18">
        <div className="bp-flight">
          <img className="bp-hot-air" {...art.hotAir} alt="A baby elephant waving from a hot-air balloon" />
        </div>
      </div>
      <p className="bp-hint bp-hero-after">{t.party.scroll}</p>
    </section>
  );
};
