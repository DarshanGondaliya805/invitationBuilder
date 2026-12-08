'use client';

import { useRef } from 'react';
import { gsap, motionOk, useGSAP } from './gsap';

const ring = (count: number) => Array.from({ length: count }, (_, i) => (360 / count) * i);

/** Rings of petals that draw themselves, line by line. */
export const Mandala = () => (
  <>
    {[34, 62, 66, 92, 97].map((r) => (
      <circle key={r} cx="0" cy="0" r={r} pathLength="1" />
    ))}
    {ring(12).map((angle) => (
      <path key={`a${angle}`} transform={`rotate(${angle})`} pathLength="1" d="M0 -8C11 -18 9 -29 0 -34C-9 -29 -11 -18 0 -8Z" />
    ))}
    {ring(18).map((angle) => (
      <path key={`b${angle}`} transform={`rotate(${angle})`} pathLength="1" d="M0 -36C13 -45 10 -56 0 -62C-10 -56 -13 -45 0 -36Z" />
    ))}
    {ring(28).map((angle) => (
      <path key={`c${angle}`} transform={`rotate(${angle})`} pathLength="1" d="M-9 -68C-8 -82 -3 -88 0 -92C3 -88 8 -82 9 -68" />
    ))}
  </>
);

/** A circle of leaves and blossoms. */
const Wreath = () => (
  <>
    <circle cx="0" cy="0" r="82" pathLength="1" />
    {ring(36).map((angle, i) => (
      <path
        key={angle}
        transform={`rotate(${angle}) translate(0 -82) rotate(${i % 2 ? 55 : 120})`}
        pathLength="1"
        d="M0 0C7 -6 7 -15 0 -20C-7 -15 -7 -6 0 0Z"
      />
    ))}
    {ring(9).map((angle) => (
      <g key={angle} transform={`rotate(${angle + 5}) translate(0 -82)`}>
        {ring(5).map((turn) => (
          <path key={turn} transform={`rotate(${turn})`} pathLength="1" d="M0 0C6 -3 6 -11 0 -11C-6 -11 -6 -3 0 0Z" />
        ))}
      </g>
    ))}
  </>
);

/** Slow wheels of light. */
const Rays = () => (
  <>
    {ring(18).map((angle) => (
      <path key={angle} transform={`rotate(${angle})`} d="M0 0L-9 -100H9Z" />
    ))}
  </>
);

const shapes = { mandala: Mandala, wreath: Wreath, rays: Rays };

export const Ornament = ({ kind, className = '' }: { kind: keyof typeof shapes; className?: string }) => {
  const root = useRef<SVGSVGElement>(null);
  const Shape = shapes[kind];

  useGSAP(
    () => {
      if (kind === 'rays') return;
      gsap.matchMedia().add(motionOk, () => {
        gsap.fromTo(
          'path, circle',
          { strokeDasharray: 1, strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 1.8,
            stagger: { amount: 1.8 },
            ease: 'power1.inOut',
            scrollTrigger: { trigger: root.current, start: 'top 85%' },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <svg ref={root} className={`x-ornament x-${kind} ${className}`} viewBox="-100 -100 200 200" aria-hidden="true">
      <g className="x-spin">
        <Shape />
      </g>
    </svg>
  );
};
