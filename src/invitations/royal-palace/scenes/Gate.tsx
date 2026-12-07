'use client';

import { useRef } from 'react';
import { art } from '../art';
import { gsap, motionOk, useGSAP } from '../../shared/gsap';
import { useWords } from '../../shared/lang';
import { Glow } from '../../shared/Glow';

type GateProps = {
  bride: string;
  groom: string;
  occasion: string;
  /** Runs inside the tap, which is what lets the browser start music. */
  onTap: () => void;
  onReveal: () => void;
  onGone: () => void;
};

export const Gate = ({ bride, groom, occasion, onTap, onReveal, onGone }: GateProps) => {
  const { t } = useWords();
  const root = useRef<HTMLDivElement>(null);
  const opened = useRef(false);
  const { contextSafe } = useGSAP({ scope: root });

  const open = contextSafe(() => {
    if (opened.current) return;
    opened.current = true;
    onTap();

    if (!window.matchMedia(motionOk).matches) {
      onReveal();
      onGone();
      return;
    }

    gsap
      .timeline({ onComplete: onGone })
      .to('.rp-gate-words', { opacity: 0, y: -12, duration: 0.35 }, 0)
      .to('.rp-seal-core', { scale: 0.9, duration: 0.14, yoyo: true, repeat: 1 }, 0)
      .to('.rp-seal-wave', { scale: 3.4, opacity: 0, duration: 1.1, stagger: 0.14, ease: 'power2.out' }, 0.1)
      .to('.rp-seal', { scale: 1.7, opacity: 0, duration: 0.7, ease: 'power2.in' }, 0.45)
      // A line of light shows between the doors just before they give way.
      .fromTo('.rp-gate-seam', { scaleY: 0, opacity: 1 }, { scaleY: 1, duration: 0.6, ease: 'power2.inOut' }, 0.5)
      .to('.rp-gate-seam', { scaleX: 26, opacity: 0, duration: 1.1, ease: 'power1.in' }, 1.1)
      .call(onReveal, [], 1.15)
      .to('.rp-door-left', { rotateY: -108, duration: 2.3, ease: 'power2.inOut' }, 1.1)
      .to('.rp-door-right', { rotateY: 108, duration: 2.3, ease: 'power2.inOut' }, 1.1)
      .to('.rp-doors', { scale: 1.12, duration: 2.3, ease: 'power2.inOut' }, 1.1)
      .to('.rp-door-shade', { opacity: 0.8, duration: 1.8 }, 1.2)
      .to('.rp-gate-scrim', { opacity: 0, duration: 0.8 }, 1.1)
      .to(root.current, { autoAlpha: 0, duration: 0.45 }, 3.05);
  });

  return (
    <div className="rp-gate" ref={root}>
      <div className="rp-doors" aria-hidden="true">
        <div className="rp-door rp-door-left" style={{ backgroundImage: `url(${art.doorLeft.src})` }}>
          <span className="rp-door-shade" />
        </div>
        <div className="rp-door rp-door-right" style={{ backgroundImage: `url(${art.doorRight.src})` }}>
          <span className="rp-door-shade" />
        </div>
      </div>
      <div className="rp-gate-scrim" />
      <Glow colors={["#ffd98a","#ffb347"]} count={22} />
      <div className="rp-gate-seam" />
      <div className="rp-gate-words rp-gate-top">
        <p className="rp-gate-names">
          {bride} <span>&amp;</span> {groom}
        </p>
        <p>{t.wed.invitesYou(occasion)}</p>
      </div>
      <button type="button" className="rp-seal" onClick={open} aria-label={t.wed.openLabel}>
        <span className="rp-seal-wave" />
        <span className="rp-seal-wave" />
        <span className="rp-seal-core">
          <span className="rp-seal-letters">
            {bride.charAt(0)}
            <small>&amp;</small>
            {groom.charAt(0)}
          </span>
        </span>
      </button>
      <p className="rp-gate-words rp-gate-bottom">
        <span>{t.wed.openSeal}</span>
      </p>
    </div>
  );
};
