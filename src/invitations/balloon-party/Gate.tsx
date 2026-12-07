'use client';

import { useRef, type CSSProperties } from 'react';
import { gsap, motionOk, useGSAP } from '../shared/gsap';
import { balloons } from './art';
import { useWords } from '../shared/lang';

type GateProps = {
  child: string;
  /** Runs inside the tap, which is what lets the browser start music. */
  onTap: () => void;
  onReveal: () => void;
  onGone: () => void;
};

/** Rows of overlapping balloons, nudged so they do not look like a grid. */
const wall = Array.from({ length: 35 }, (_, i) => {
  const column = i % 5;
  const row = Math.floor(i / 5);
  return {
    left: column * 22 - 10 + (row % 2 ? 9 : 0) + ((i * 7) % 5),
    top: row * 15 - 8 + ((i * 11) % 6),
    turn: ((i * 13) % 17) - 8,
    balloon: balloons[(i * 5 + row) % balloons.length],
  };
});

/** The screen is full of balloons; the tap lets them all go. */
export const Gate = ({ child, onTap, onReveal, onGone }: GateProps) => {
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
      .to('.bp-tag', { scale: 0, rotate: 8, duration: 0.5, ease: 'back.in(2)' }, 0)
      .to('.bp-gate-sky', { opacity: 0, duration: 0.8 }, 0.3)
      .call(onReveal, [], 0.45)
      .to(
        '.bp-wall img',
        {
          y: () => -window.innerHeight * 1.35,
          x: () => gsap.utils.random(-70, 70),
          rotate: () => gsap.utils.random(-25, 25),
          duration: () => gsap.utils.random(1.3, 2),
          ease: 'power1.in',
          stagger: { amount: 0.5, from: 'random' },
        },
        0.2,
      );
  });

  return (
    <div className="bp-gate" ref={root}>
      <div className="bp-gate-sky" />
      <div className="bp-wall" aria-hidden="true">
        {wall.map(({ left, top, turn, balloon }, i) => (
          <img key={i} {...balloon} alt="" style={{ left: `${left}%`, top: `${top}%`, rotate: `${turn}deg` } as CSSProperties} />
        ))}
      </div>
      <div className="bp-tag">
        <p className="bp-tag-name">{child}</p>
        <p>{t.party.hasParty}</p>
        <button type="button" className="bp-button bp-enter" onClick={open}>
          {t.party.release}
        </button>
      </div>
    </div>
  );
};
