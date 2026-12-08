'use client';

import { useRef } from 'react';
import { clockTime, dateParts } from '../format';
import { occasionOf } from '../occasion';
import { gsap, motionOk, useGSAP } from '../shared/gsap';
import type { WeddingInvitation } from '../types';
import { art } from './art';
import { useWords } from '../shared/lang';
import { Glow } from '../shared/Glow';
import { Ornament } from '../shared/Ornament';
import { ScratchDate } from '../shared/ScratchDate';
import { Roots } from '../shared/Family';
import { Edge } from '../shared/Edge';

/** The couple, then the formal invitation framed by bouquets that grow in from the corners. */
export const Card = ({ data, onDate }: { data: WeddingInvitation; onDate: () => void }) => {
  const { t, language } = useWords();
  const root = useRef<HTMLElement>(null);
  const date = dateParts(data.weddingAt, language);

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        gsap.fromTo(
          '.fg-oval',
          { clipPath: 'ellipse(8% 6% at 50% 50%)' },
          {
            clipPath: 'ellipse(50% 50% at 50% 50%)',
            ease: 'none',
            scrollTrigger: { trigger: '.fg-oval', start: 'top 90%', end: 'center 50%', scrub: 0.5 },
          },
        );
        const scrollTrigger = { trigger: '.fg-paper', start: 'top 70%' };
        gsap.from('.fg-paper > :not(img)', { opacity: 0, y: 24, duration: 0.9, stagger: 0.12, scrollTrigger });
        gsap.from('.fg-corner', { scale: 0, duration: 1.6, stagger: 0.25, ease: 'power3.out', scrollTrigger });
      });
    },
    { scope: root },
  );

  return (
    <>
      <Edge shape="wave" fill="var(--mist)" trim="#d99aab" />
      <section className="fg-section fg-invite" ref={root}>
        <Glow colors={["#f8c95a","#f59fb4"]} count={18} />
      <div className="fg-portrait">
        <Ornament kind="wreath" className="fg-wreath" />
        <div className="fg-oval">
        <img {...art.couple} alt={`${data.bride.name} and ${data.groom.name} in festive clothes`} loading="lazy" />
      </div>
      </div>
      <div className="fg-paper">
        <img className="fg-corner fg-corner-top" {...art.bouquet} alt="" loading="lazy" />
        <p className="fg-lead">
          <strong>{data.hosts}</strong>
          <br />
          {t.wed.lead(t.couple[occasionOf(data)].noun)}
        </p>
        <h2>{data.bride.name}</h2>
        <p className="fg-family">{data.bride.family}</p>
        <Roots person={data.bride} className="fg-family x-root" />
        <p>{t.wed.with}</p>
        <h2>{data.groom.name}</h2>
        <p className="fg-family">{data.groom.family}</p>
        <Roots person={data.groom} className="fg-family x-root" />
        <ScratchDate foil={['#d98fa0','#fbe0dc','#c9a6d8','#fff0e8','#d5879c']} ink="#4d1830" onReveal={onDate}>
          <div className="fg-date">
            <span>{date.weekday}</span>
            <strong>{date.day}</strong>
            <span>
              {date.month} {date.year}
            </span>
          </div>
        </ScratchDate>
        {data.card?.tithi && <p className="x-tithi">{data.card.tithi}</p>}
        <p>
          {t.wed.timeAt(clockTime(data.weddingAt, language), data.venue.name)}
          <br />
          {data.city}
        </p>
        <img className="fg-corner fg-corner-bottom" {...art.bouquet} alt="" loading="lazy" />
      </div>
    </section>
    </>
  );
};
