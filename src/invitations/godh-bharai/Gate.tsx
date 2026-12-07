'use client';

import { useRef, type CSSProperties } from 'react';
import { gsap, motionOk, useGSAP } from '../shared/gsap';
import { useWords } from '../shared/lang';
import { Glow } from '../shared/Glow';

type GateProps = {
  mother: string;
  ceremony: string;
  /** Runs inside the tap, which is what lets the browser start music. */
  onTap: () => void;
  onReveal: () => void;
  onGone: () => void;
};

const STRINGS = 12;

/** A curtain of marigold strings, drawn aside to enter. */
export const Gate = ({ mother, ceremony, onTap, onReveal, onGone }: GateProps) => {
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
      .to('.gs-tag', { y: -40, opacity: 0, duration: 0.5, ease: 'power2.in' }, 0)
      .to('.gs-gate-wall', { opacity: 0, duration: 0.9 }, 0.35)
      .call(onReveal, [], 0.5)
      // The middle strings move first, as if a hand parted them.
      .to(
        '.gs-string',
        {
          x: (i: number) => (i < STRINGS / 2 ? -1 : 1) * root.current!.clientWidth * 0.65,
          rotate: (i: number) => (i < STRINGS / 2 ? 14 : -14),
          duration: 1.6,
          ease: 'power2.inOut',
          stagger: { each: 0.07, from: 'center' },
        },
        0.3,
      );
  });

  return (
    <div className="gs-gate" ref={root}>
      <div className="gs-gate-wall" />
      <div className="gs-curtain" aria-hidden="true">
        {Array.from({ length: STRINGS }, (_, i) => (
          <span key={i} className="gs-string" style={{ '--order': i } as CSSProperties}>
            <i />
          </span>
        ))}
      </div>
      <Glow colors={['#ffe9a8', '#ffffff']} count={20} />
      <div className="gs-tag">
        <p className="gs-tag-name">{t.shower.of(mother, ceremony)}</p>
        <p className="gs-tag-ceremony">{t.shower.names[ceremony] ?? ceremony}</p>
        <button type="button" className="gs-button gs-enter" onClick={open}>
          {t.shower.part}
        </button>
      </div>
    </div>
  );
};
