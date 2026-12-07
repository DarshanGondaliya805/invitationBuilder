'use client';

import type { RefObject } from 'react';
import { gsap, motionOk, useGSAP } from './gsap';

/**
 * Layers marked data-depth shift against each other as the guest moves a mouse or tilts the phone,
 * which makes a flat painting feel like a room. Depth is the most the layer moves, in pixels.
 */
export const useDepth = (root: RefObject<HTMLElement | null>) => {
  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        const layers = gsap.utils.toArray<HTMLElement>('[data-depth]', root.current).map((layer) => ({
          depth: Number(layer.dataset.depth),
          x: gsap.quickTo(layer, 'x', { duration: 0.9, ease: 'power3.out' }),
          y: gsap.quickTo(layer, 'y', { duration: 0.9, ease: 'power3.out' }),
        }));
        const move = (x: number, y: number) => {
          for (const layer of layers) {
            layer.x(x * layer.depth);
            layer.y(y * layer.depth);
          }
        };
        const clamp = (value: number) => Math.max(-1, Math.min(1, value));
        const pointer = (event: PointerEvent) =>
          move((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1);
        // iPhones ask permission before sharing tilt, so there the layers only follow a finger.
        const tilt = ({ gamma, beta }: DeviceOrientationEvent) => {
          if (gamma !== null && beta !== null) move(clamp(gamma / 25), clamp((beta - 45) / 25));
        };
        window.addEventListener('pointermove', pointer, { passive: true });
        window.addEventListener('deviceorientation', tilt);
        return () => {
          window.removeEventListener('pointermove', pointer);
          window.removeEventListener('deviceorientation', tilt);
        };
      });
    },
    { scope: root },
  );
};
