'use client';

import { useRef, type CSSProperties } from 'react';
import { clockTime, dateParts, shortDate } from '../../format';
import type { WeddingEvent } from '../../types';
import { ceremonyArt } from '../art';
import { ArchOutline } from '../art/ArchClips';
import { gsap, motionOk, useGSAP } from '../../shared/gsap';
import { useWords } from '../../shared/lang';
import { Words } from '../../shared/Words';
import { Glow } from '../../shared/Glow';

export const Events = ({ events }: { events: WeddingEvent[] }) => {
  const { t, language } = useWords();
  const root = useRef<HTMLElement>(null);
  const days = new Set(events.map((event) => shortDate(event.startsAt))).size;

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        const cards = gsap.utils.toArray<HTMLElement>('.rp-card');
        cards.forEach((card, i) => {
          gsap.from(card.querySelector('.rp-medallion'), {
            rotate: -150,
            scale: 0.3,
            opacity: 0,
            duration: 1.4,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 78%' },
          });
          const next = cards[i + 1];
          if (!next) return;
          // An explicit start value: tweening from "no filter" would begin at black.
          gsap.fromTo(
            card.querySelector('.rp-card-face'),
            { scale: 1, filter: 'brightness(1)' },
            {
              scale: 0.9,
              filter: 'brightness(0.6)',
              ease: 'none',
              scrollTrigger: { trigger: next, start: 'top 75%', end: 'top 20%', scrub: true },
            },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section className="rp-section rp-events" ref={root}>
      <Words className="rp-title" text={t.wed.celebrate} />
      <p className="rp-subtitle">
        {t.wed.celebrations(events.length, days)}
      </p>
      <Glow colors={["#ffd98a","#ffb347"]} count={20} />
      <div className="rp-stack">
        {events.map((event, i) => {
          const date = dateParts(event.startsAt, language);
          return (
            <article key={event.kind} className={`rp-card rp-card-${event.kind}`} style={{ '--i': i } as CSSProperties}>
              <div className="rp-card-face">
                <ArchOutline shape="rp-clip-card" />
                <img
                  className="rp-medallion"
                  src={ceremonyArt(event.kind)}
                  width={420}
                  height={420}
                  alt=""
                  loading="lazy"
                />
                <h3>{t.events[event.kind]}</h3>
                <div className="rp-date">
                  <span>{date.weekday}</span>
                  <strong>{date.day}</strong>
                  <span>{date.month}</span>
                </div>
                <p className="rp-card-place">
                  {clockTime(event.startsAt, language)}
                  <br />
                  {event.place}
                </p>
                {event.dressCode && <p className="rp-card-dress">{t.dressCode(event.dressCode)}</p>}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
