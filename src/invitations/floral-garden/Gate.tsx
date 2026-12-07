'use client';

import { useRef } from 'react';
import { gsap, motionOk, useGSAP } from '../shared/gsap';
import { art } from './art';
import { useWords } from '../shared/lang';
import { Glow } from '../shared/Glow';

type GateProps = {
  bride: string;
  groom: string;
  occasion: string;
  /** Runs inside the tap, which is what lets the browser start music. */
  onTap: () => void;
  onReveal: () => void;
  onGone: () => void;
};

/** A curtain of flowers that parts to let the guest into the garden. */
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
      .to('.fg-tag', { scale: 0.6, opacity: 0, y: -30, duration: 0.55, ease: 'back.in(1.6)' }, 0)
      .call(onReveal, [], 0.45)
      .to('.fg-curtain-left', { xPercent: -104, rotate: -7, scale: 1.2, duration: 2.1, ease: 'power2.inOut' }, 0.35)
      .to('.fg-curtain-right', { xPercent: 104, rotate: 7, scale: 1.2, duration: 2.1, ease: 'power2.inOut' }, 0.35)
      .to(root.current, { autoAlpha: 0, duration: 0.4 }, 2.2);
  });

  return (
    <div className="fg-gate" ref={root}>
      <img className="fg-curtain fg-curtain-left" {...art.curtainLeft} alt="" />
      <img className="fg-curtain fg-curtain-right" {...art.curtainRight} alt="" />
      <Glow colors={['#fff2b0', '#ffffff']} count={22} />
      <div className="fg-tag">
        <p className="fg-tag-names">
          {bride}
          <span>&amp;</span>
          {groom}
        </p>
        <p>{t.wed.invitesYou(occasion)}</p>
        <button type="button" className="fg-button fg-enter" onClick={open}>
          {t.wed.openGarden}
        </button>
      </div>
    </div>
  );
};
