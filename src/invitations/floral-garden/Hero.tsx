'use client';

import { useRef } from 'react';
import { longDate } from '../format';
import { occasionOf } from '../occasion';
import { gsap, motionOk, useGSAP } from '../shared/gsap';
import type { WeddingInvitation } from '../types';
import { Flutter } from './Flutter';
import { art } from './art';
import { useWords } from '../shared/lang';
import { Glow } from '../shared/Glow';
import { useDepth } from '../shared/useDepth';

export const Hero = ({ data, revealed }: { data: WeddingInvitation; revealed: boolean }) => {
  const { t, language } = useWords();
  const root = useRef<HTMLElement>(null);
  useDepth(root);

  useGSAP(
    () => {
      if (!revealed) return;
      gsap.matchMedia().add(motionOk, () => {
        gsap
          .timeline()
          .from('.fg-hero-painting', { scale: 1.35, duration: 4, ease: 'power2.out' }, 0)
          .from('.fg-canopy', { yPercent: -100, duration: 2.2, ease: 'power3.out' }, 0.2)
          .from('.fg-blessing', { opacity: 0, y: 14, duration: 0.8 }, 0.9)
          // The names come into focus, the way a flower opens.
          .from('.fg-name', { opacity: 0, scale: 0.7, filter: 'blur(14px)', duration: 1.4, stagger: 0.55, ease: 'power2.out' }, 1.2)
          .from('.fg-amp', { scale: 0, rotate: -180, duration: 0.9, ease: 'back.out(2)' }, 1.9)
          .from('.fg-hero-after', { opacity: 0, y: 18, duration: 0.8, stagger: 0.22 }, 2.9);
      });
    },
    { scope: root, dependencies: [revealed], revertOnUpdate: true },
  );

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        const scrollTrigger = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to('.fg-hero-garden', { yPercent: 18, ease: 'none', scrollTrigger });
        gsap.to('.fg-hero-words', { yPercent: -22, opacity: 0, ease: 'none', scrollTrigger });
      });
    },
    { scope: root },
  );

  return (
    <section className="fg-hero" ref={root}>
      <div className="fg-hero-garden" data-depth="-10">
        <img className="fg-hero-painting" {...art.morning} alt="A flower pavilion at the end of a garden path" />
      </div>
      <div className="fg-canopy" data-depth="9">
        <img {...art.canopy} alt="" />
      </div>
      <Glow colors={["#f8c95a","#f59fb4"]} />
      <Flutter kind="butterfly" count={5} />
      <div className="fg-hero-words" data-depth="5">
        {data.blessing && <p className="fg-blessing">{data.blessing}</p>}
        <h1>
          <span className="fg-name">{data.bride.name}</span>
          <span className="fg-amp">&amp;</span>
          <span className="fg-name">{data.groom.name}</span>
        </h1>
        <p className="fg-hero-after">{t.couple[occasionOf(data)].announce}</p>
        <p className="fg-hero-after fg-hero-date">
          {longDate(data.weddingAt, language)}
          <br />
          {data.city}
        </p>
      </div>
      <p className="fg-hint fg-hero-after">{t.wed.scrollGarden}</p>
    </section>
  );
};
