'use client';

import { useRef, type CSSProperties } from 'react';
import { clockTime, shortDate } from '../format';
import { gsap, motionOk, useGSAP } from '../shared/gsap';
import type { WeddingEvent } from '../types';
import { ceremonyArt } from './art';
import { useWords } from '../shared/lang';
import { Words } from '../shared/Words';

/** Scrolling down strolls sideways past the ceremonies. */
export const Events = ({ events }: { events: WeddingEvent[] }) => {
  const { t, language } = useWords();
  const root = useRef<HTMLElement>(null);
  const strolls = events.length > 1;

  useGSAP(
    () => {
      if (!strolls) return;
      gsap.matchMedia().add(motionOk, () => {
        const track = root.current!.querySelector<HTMLElement>('.fg-track')!;
        const last = track.lastElementChild as HTMLElement;
        gsap.to(track, {
          x: () => track.clientWidth / 2 - (last.offsetLeft + last.offsetWidth / 2),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });
      });
    },
    { scope: root, dependencies: [strolls] },
  );

  return (
    <section
      className={`fg-events ${strolls ? 'is-strolling' : ''}`}
      ref={root}
      style={{ '--count': events.length } as CSSProperties}
    >
      <div className="fg-stage">
        <Words className="fg-title" text={t.wed.celebrate} />
        <ol className="fg-track" aria-label={t.wed.celebrate}>
          {events.map((event) => (
            <li key={event.kind} className="fg-event">
              <img src={ceremonyArt(event.kind)} width={440} height={440} alt="" />
              <h3>{t.events[event.kind]}</h3>
              <p>
                {shortDate(event.startsAt, language)}
                <br />
                {clockTime(event.startsAt, language)}
              </p>
              <p>{event.place}</p>
              {event.dressCode && <p className="fg-dress">{t.dressCode(event.dressCode)}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
