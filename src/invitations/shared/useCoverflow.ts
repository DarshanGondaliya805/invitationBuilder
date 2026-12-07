'use client';

import { useEffect, useRef } from 'react';
import { motionOk } from './gsap';

/** Turns a sideways strip of photos into a deck: the middle one faces the guest, the others lean away. */
export const useCoverflow = <Element extends HTMLElement>() => {
  const strip = useRef<Element>(null);

  useEffect(() => {
    const element = strip.current;
    if (!element || !window.matchMedia(motionOk).matches) return;

    const turn = () => {
      const middle = element.getBoundingClientRect().left + element.clientWidth / 2;
      for (const card of element.children as HTMLCollectionOf<HTMLElement>) {
        const box = card.getBoundingClientRect();
        const away = Math.max(-1.2, Math.min(1.2, (box.left + box.width / 2 - middle) / box.width));
        card.style.transform = `perspective(900px) rotateY(${away * -34}deg) scale(${1 - Math.abs(away) * 0.14})`;
      }
    };
    turn();
    element.addEventListener('scroll', turn, { passive: true });
    window.addEventListener('resize', turn);
    return () => {
      element.removeEventListener('scroll', turn);
      window.removeEventListener('resize', turn);
    };
  }, []);

  return strip;
};
