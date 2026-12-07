'use client';

import { Fragment, useRef } from 'react';
import { gsap, motionOk, useGSAP } from './gsap';

type WordsProps = { text: string; className?: string; as?: 'h2' | 'h3' | 'p' };

/**
 * A heading that arrives word by word. It never splits inside a word:
 * Gujarati and Hindi letters join with their vowel marks and must stay together.
 */
export const Words = ({ text, className, as: Tag = 'h2' }: WordsProps) => {
  const root = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        gsap.from('span', {
          opacity: 0,
          yPercent: 70,
          rotate: 6,
          filter: 'blur(8px)',
          duration: 0.9,
          stagger: 0.13,
          ease: 'back.out(1.7)',
          clearProps: 'filter',
          scrollTrigger: { trigger: root.current, start: 'top 88%' },
        });
      });
    },
    { scope: root, dependencies: [text], revertOnUpdate: true },
  );

  return (
    <Tag ref={root} className={className}>
      {text.split(' ').map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          {i > 0 && ' '}
          <span className="x-word">{word}</span>
        </Fragment>
      ))}
    </Tag>
  );
};
