'use client';

import { useRef } from 'react';
import { art } from '../art';
import { gsap, motionOk, useGSAP } from '../../shared/gsap';

/** Nearest archway first, with the size each one starts at. */
const depths = [1, 0.72, 0.52];

/** A walk through three archways to find the couple waiting at the end. */
export const Threshold = ({ bride, groom }: { bride: string; groom: string }) => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
        });
        depths.forEach((from, i) => {
          // Each archway reaches the guest a little after the one before it.
          const passes = 0.34 + i * 0.2;
          timeline
            .fromTo(`.rp-wall-${i}`, { scale: from }, { scale: 2.5, duration: passes, ease: 'power1.in' }, 0)
            .to(`.rp-wall-${i}`, { autoAlpha: 0, duration: 0.07 }, passes - 0.07);
        });
        timeline
          .fromTo('.rp-couple', { scale: 0.55, yPercent: 8 }, { scale: 1, yPercent: 0, duration: 0.74 }, 0)
          .fromTo('.rp-court-names', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.14 }, 0.68)
          .to({}, { duration: 0.18 });
      });
    },
    { scope: root },
  );

  return (
    <section className="rp-threshold" ref={root}>
      <div className="rp-threshold-stage">
        <div className="rp-court">
          <img className="rp-couple" {...art.couple} alt={`${bride} and ${groom} in festive clothes`} />
          <p className="rp-court-names">
            {bride} <span>&amp;</span> {groom}
          </p>
        </div>
        {depths
          .map((scale, i) => <img key={scale} className={`rp-wall rp-wall-${i}`} {...art.arch} alt="" />)
          .reverse()}
      </div>
    </section>
  );
};
