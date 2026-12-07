'use client';

import { useRef } from 'react';
import { clockTime, dateParts } from '../format';
import { gsap, motionOk, useGSAP } from '../shared/gsap';
import type { BirthdayInvitation } from '../types';
import { art } from './art';
import { useWords } from '../shared/lang';
import { Ornament } from '../shared/Ornament';
import { ScratchDate } from '../shared/ScratchDate';
import { Edge } from '../shared/Edge';

export const Card = ({ data, onDate }: { data: BirthdayInvitation; onDate: () => void }) => {
  const { t, language } = useWords();
  const root = useRef<HTMLElement>(null);
  const date = dateParts(data.startsAt, language);

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        // The friends pop up from behind the card, as if they were hiding there.
        gsap.from('.bp-friends', {
          yPercent: 80,
          duration: 1.1,
          ease: 'back.out(1.8)',
          scrollTrigger: { trigger: root.current, start: 'top 65%' },
        });
      });
    },
    { scope: root },
  );

  return (
    <>
      <Edge shape="scallop" fill="var(--sun)" />
      <section className="bp-section bp-invite" ref={root}>
        <Ornament kind="rays" className="bp-rays bp-rays-card" />
      <div className="bp-peek">
        <img className="bp-friends" {...art.friends} alt="A baby elephant, a bunny, a bear and a giraffe in party hats" loading="lazy" />
      </div>
      <div className="bp-card">
        <p className="bp-hosts">{data.hosts}</p>
        <p>{t.party.inviteTo}</p>
        <h2>
          {t.party.birthday(data.child, data.age)}
        </h2>
        <ScratchDate foil={['#ff6f61','#ffc93c','#7fd1b9','#4aa8e8','#7b5ea7']} ink="#1c1440" onReveal={onDate}>
          <div className="bp-date">
            <span>{date.weekday}</span>
            <strong>{date.day}</strong>
            <span>
              {date.month} {date.year}
            </span>
          </div>
        </ScratchDate>
        <p className="bp-time">{clockTime(data.startsAt, language)}</p>
        <p>
          {data.venue.name}, {data.city}
        </p>
        {data.dressCode && <p className="bp-dress">{t.party.wear(data.dressCode)}</p>}
      </div>
    </section>
    </>
  );
};
