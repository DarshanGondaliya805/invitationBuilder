'use client';

import { useRef } from 'react';
import { longDate } from '../../format';
import { occasionOf } from '../../occasion';
import type { WeddingInvitation } from '../../types';
import { art } from '../art';
import { Lanterns } from '../effects/Lanterns';
import { gsap, motionOk, useGSAP } from '../../shared/gsap';
import { useWords } from '../../shared/lang';
import { Glow } from '../../shared/Glow';
import { useDepth } from '../../shared/useDepth';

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
          .from('.rp-hero-painting', { scale: 1.28, duration: 4.2, ease: 'power2.out' }, 0)
          .from('.rp-toran', { yPercent: -100, duration: 2, ease: 'power3.out' }, 0.3)
          .from('.rp-corner-left', { xPercent: -70, yPercent: 50, duration: 2, ease: 'power3.out' }, 0.4)
          .from('.rp-corner-right', { xPercent: 70, yPercent: 50, duration: 2, ease: 'power3.out' }, 0.4)
          .from('.rp-blessing', { opacity: 0, y: 14, duration: 0.8 }, 1)
          // The names are written in, left to right.
          .fromTo(
            '.rp-hero .rp-name',
            { clipPath: 'inset(-30% 100% -30% -10%)' },
            { clipPath: 'inset(-30% -10% -30% -10%)', duration: 1.5, ease: 'power1.inOut', stagger: 0.9 },
            1.3,
          )
          .from('.rp-amp', { scale: 0, rotate: -90, duration: 0.9, ease: 'back.out(2)' }, 2.2)
          .from('.rp-hero-after', { opacity: 0, y: 18, duration: 0.8, stagger: 0.22 }, 3.4);
      });
    },
    { scope: root, dependencies: [revealed], revertOnUpdate: true },
  );

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        const scrollTrigger = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to('.rp-hero-sky', { yPercent: 22, ease: 'none', scrollTrigger });
        gsap.to('.rp-hero-words', { yPercent: -24, opacity: 0, ease: 'none', scrollTrigger });
        gsap.to('.rp-corners', { yPercent: -9, scale: 1.14, ease: 'none', scrollTrigger });
      });
    },
    { scope: root },
  );

  return (
    <section className="rp-hero" ref={root}>
      <div className="rp-hero-sky" data-depth="-10">
        <img className="rp-hero-painting" {...art.dusk} alt="A lake palace glowing with lamps at sunset" />
      </div>
      <Lanterns count={9} />
      <Glow colors={['#ffd98a', '#ffb3c0']} />
      <div className="rp-toran" data-depth="7">
        <img {...art.toran} alt="" />
      </div>
      <div className="rp-hero-words" data-depth="5">
        {data.blessing && <p className="rp-blessing">{data.blessing}</p>}
        <h1>
          <span className="rp-name rp-foil">{data.bride.name}</span>
          <span className="rp-amp">&amp;</span>
          <span className="rp-name rp-foil">{data.groom.name}</span>
        </h1>
        <p className="rp-hero-after">{t.couple[occasionOf(data)].announce}</p>
        <p className="rp-hero-after rp-hero-date">
          {longDate(data.weddingAt, language)}
          <br />
          {data.city}
        </p>
      </div>
      <div className="rp-corners" aria-hidden="true" data-depth="16">
        <div className="rp-corner rp-corner-left">
          <img {...art.florals} alt="" />
        </div>
        <div className="rp-corner rp-corner-right">
          <img {...art.florals} alt="" />
        </div>
      </div>
      <p className="rp-scroll-hint rp-hero-after">{t.wed.scrollPalace}</p>
    </section>
  );
};
