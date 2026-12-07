'use client';

import { useEffect, useRef } from 'react';
import { motionOk } from './gsap';

type Mote = { x: number; y: number; size: number; speed: number; phase: number; color: string };

/** One soft dot of light, drawn once and stamped many times. */
const stamp = (color: string) => {
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 64;
  const context = sprite.getContext('2d')!;
  const shade = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  shade.addColorStop(0, '#fff');
  shade.addColorStop(0.18, color);
  shade.addColorStop(1, 'transparent');
  context.fillStyle = shade;
  context.fillRect(0, 0, 64, 64);
  return sprite;
};

/** Points of light that drift up and twinkle behind a scene. Its parent must be positioned. */
export const Glow = ({ colors, count = 26 }: { colors: string[]; count?: number }) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const key = colors.join(' ');

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context || !window.matchMedia(motionOk).matches) return;

    const sprites = new Map(key.split(' ').map((color) => [color, stamp(color)]));
    const palette = [...sprites.keys()];
    let width = 0;
    let height = 0;
    let motes: Mote[] = [];

    const resize = () => {
      ({ clientWidth: width, clientHeight: height } = element);
      const ratio = Math.min(window.devicePixelRatio, 1.5);
      element.width = width * ratio;
      element.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      motes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 5 + Math.random() * 15,
        speed: 0.12 + Math.random() * 0.4,
        phase: Math.random() * Math.PI * 2,
        color: palette[i % palette.length],
      }));
    };
    const sizes = new ResizeObserver(resize);
    sizes.observe(element);

    let frame = 0;
    const loop = (now: number) => {
      context.clearRect(0, 0, width, height);
      for (const mote of motes) {
        mote.y -= mote.speed;
        if (mote.y < -mote.size) mote.y = height + mote.size;
        const x = mote.x + Math.sin(now / 1400 + mote.phase) * 14;
        context.globalAlpha = 0.25 + 0.7 * Math.abs(Math.sin(now / 900 + mote.phase));
        context.drawImage(sprites.get(mote.color)!, x - mote.size / 2, mote.y - mote.size / 2, mote.size, mote.size);
      }
      frame = requestAnimationFrame(loop);
    };

    // Only the scene on screen is animated, to spare the phone's battery.
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    });
    seen.observe(element);

    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      sizes.disconnect();
    };
  }, [key, count]);

  return <canvas ref={canvas} className="x-glow" aria-hidden="true" />;
};
