'use client';

import { useRef } from 'react';
import { clockTime, dateParts } from '../format';
import { gsap, motionOk, useGSAP } from '../shared/gsap';
import type { BabyShowerInvitation } from '../types';
import { useWords } from '../shared/lang';
import { Glow } from '../shared/Glow';
import { Ornament } from '../shared/Ornament';
import { ScratchDate } from '../shared/ScratchDate';
import { Edge } from '../shared/Edge';

export const Card = ({ data, onDate }: { data: BabyShowerInvitation; onDate: () => void }) => {
  const { t, language } = useWords();
  const root = useRef<HTMLElement>(null);
  const date = dateParts(data.startsAt, language);

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        gsap.from('.gs-paper > *', {
          opacity: 0,
          y: 24,
          duration: 0.7,
          stagger: 0.12,
          scrollTrigger: { trigger: root.current, start: 'top 60%' },
        });
      });
    },
    { scope: root },
  );

  return (
    <>
      <Edge shape="lotus" fill="var(--leaf)" trim="#f29f05" />
      <section className="gs-section gs-invite" ref={root}>
        <Ornament kind="mandala" className="gs-mandala" />
        <Glow colors={["#ffb627","#ff8a3c"]} count={18} />
      <div className="gs-paper">
        <p className="gs-hosts">{data.hosts}</p>
        <p>{t.shower.inviteTo}</p>
        <h2>{data.mother}</h2>
        {data.father && <p className="gs-with">{t.shower.and(data.father)}</p>}
        <p>{t.shower.waitFor}</p>
        <ScratchDate foil={['#c98a12','#ffd873','#e0a020','#fff0b8','#b97b0a']} ink="#4a2a08" onReveal={onDate}>
          <div className="gs-date">
            <span>{date.weekday}</span>
            <strong>{date.day}</strong>
            <span>
              {date.month} {date.year}
            </span>
          </div>
        </ScratchDate>
        <p className="gs-time">{clockTime(data.startsAt, language)}</p>
        <p>
          {data.venue.name}, {data.city}
        </p>
        {data.dressCode && <p className="gs-dress">{t.dressCode(data.dressCode)}</p>}
      </div>
    </section>
    </>
  );
};
