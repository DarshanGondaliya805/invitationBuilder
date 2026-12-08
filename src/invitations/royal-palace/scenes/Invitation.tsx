'use client';

import { useRef } from 'react';
import { clockTime, dateParts } from '../../format';
import { occasionOf } from '../../occasion';
import type { WeddingInvitation } from '../../types';
import { art } from '../art';
import { gsap, motionOk, useGSAP } from '../../shared/gsap';
import { useWords } from '../../shared/lang';
import { Glow } from '../../shared/Glow';
import { Ornament } from '../../shared/Ornament';
import { ScratchDate } from '../../shared/ScratchDate';
import { Roots } from '../../shared/Family';
import { Edge } from '../../shared/Edge';

/** The formal invitation, set the way a printed card would be. */
export const Invitation = ({ data, onDate }: { data: WeddingInvitation; onDate: () => void }) => {
  const { t, language } = useWords();
  const root = useRef<HTMLElement>(null);
  const date = dateParts(data.weddingAt, language);

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        const scrollTrigger = { trigger: '.rp-paper', start: 'top 70%' };
        gsap.from('.rp-paper > :not(img)', { opacity: 0, y: 26, duration: 0.9, stagger: 0.13, scrollTrigger });
        gsap.from('.rp-paper > img', { y: 70, opacity: 0, duration: 1.6, ease: 'power3.out', scrollTrigger });
      });
    },
    { scope: root },
  );

  return (
    <>
      <Edge shape="arch" fill="#6d1226" trim="#d8a84e" />
      <section className="rp-section rp-invite" ref={root}>
        <Ornament kind="mandala" className="rp-mandala" />
        <Glow colors={["#ffd98a","#ffb347"]} count={18} />
      <div className="rp-paper">
        <img className="rp-paper-flowers rp-paper-flowers-left" {...art.florals} alt="" loading="lazy" />
        <img className="rp-paper-flowers rp-paper-flowers-right" {...art.florals} alt="" loading="lazy" />
        <p className="rp-paper-lead">{t.wed.lead(t.couple[occasionOf(data)].noun)}</p>
        <h2>{data.bride.name}</h2>
        <p className="rp-family">{data.bride.family}</p>
        <Roots person={data.bride} className="rp-family x-root" />
        <p className="rp-with">{t.wed.with}</p>
        <h2>{data.groom.name}</h2>
        <p className="rp-family">{data.groom.family}</p>
        <Roots person={data.groom} className="rp-family x-root" />
        <ScratchDate foil={['#b8862f','#ffe9a8','#c8973b','#fff3c9','#a97422']} ink="#4a1220" onReveal={onDate}>
          <div className="rp-date">
            <span>{date.weekday}</span>
            <strong>{date.day}</strong>
            <span>
              {date.month} {date.year}
            </span>
          </div>
        </ScratchDate>
        {data.card?.tithi && <p className="x-tithi">{data.card.tithi}</p>}
        <p className="rp-paper-place">
          {t.wed.timeAt(clockTime(data.weddingAt, language), data.venue.name)}
          <br />
          {data.city}
        </p>
      </div>
    </section>
    </>
  );
};
