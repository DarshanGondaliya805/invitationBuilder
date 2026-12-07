'use client';

import { useRef } from 'react';
import { useCountdown } from '../../shared/useCountdown';
import { art } from '../art';
import { gsap, motionOk, useGSAP } from '../../shared/gsap';
import { useWords } from '../../shared/lang';
import { Words } from '../../shared/Words';
import { Roll } from '../../shared/Roll';
import { Ornament } from '../../shared/Ornament';

export const Countdown = ({ to, title }: { to: string; title: string }) => {
  const { t } = useWords();
  const root = useRef<HTMLElement>(null);
  const { arrived, parts } = useCountdown(to);

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        // Two elephants walk in from the sides to greet each other.
        const scrollTrigger = { trigger: root.current, start: 'top 80%', end: 'bottom bottom', scrub: 0.8 };
        gsap.from('.rp-elephant-left', { xPercent: -105, ease: 'none', scrollTrigger });
        gsap.from('.rp-elephant-right', { xPercent: 105, ease: 'none', scrollTrigger });
      });
    },
    { scope: root },
  );

  return (
    <section className="rp-section rp-countdown" ref={root}>
      <Words className="rp-title" text={arrived ? t.wed.arrived : title} />
      <Ornament kind="mandala" className="rp-mandala rp-mandala-count" />
      <div className="rp-windows">
        {parts.map(({ label, value }) => (
          <div key={label} className="rp-window">
            <div className="rp-window-frame">
              <Roll className="rp-window-value" value={value} />
            </div>
            <span>{t.units[label]}</span>
          </div>
        ))}
      </div>
      <div className="rp-procession" aria-hidden="true">
        <div className="rp-elephant-left">
          <img {...art.elephant} alt="" loading="lazy" />
        </div>
        <div className="rp-elephant-right">
          <img {...art.elephant} alt="" loading="lazy" />
        </div>
      </div>
    </section>
  );
};
