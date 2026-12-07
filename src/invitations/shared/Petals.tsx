'use client';

import { useEffect, useImperativeHandle, useRef, type Ref } from 'react';
import { motionOk } from './gsap';

type Petal = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  size: number;
  angle: number;
  spin: number;
  flip: number;
  color: string[];
};

export type PetalsHandle = {
  /** A thick fall from the top of the screen. */
  shower: () => void;
  /** A pop from the middle of the screen. */
  burst: () => void;
};

/** Marigold, saffron and two roses: light at one end, deep at the other. */
const colors = [
  ['#ffc05a', '#e86a0c'],
  ['#ffe27a', '#f2a007'],
  ['#ff9fb4', '#d63a63'],
  ['#e9475c', '#8e0f25'],
];
const ambient = 14;

const random = (min: number, max: number) => min + Math.random() * (max - min);

const petal = (palette: string[][], overrides: Partial<Petal>): Petal => ({
  x: random(0, window.innerWidth),
  y: random(-window.innerHeight, -20),
  vx: random(-0.3, 0.3),
  vy: random(0.7, 1.5),
  gravity: 0,
  size: random(5, 10),
  angle: random(0, Math.PI * 2),
  spin: random(-0.04, 0.04),
  flip: random(0, Math.PI * 2),
  color: palette[Math.floor(Math.random() * palette.length)],
  ...overrides,
});

type Shape = 'petal' | 'confetti';

const draw = (context: CanvasRenderingContext2D, { x, y, size, angle, flip, color }: Petal, shape: Shape) => {
  context.save();
  context.translate(x, y);
  context.rotate(angle);
  context.scale(1, 0.3 + Math.abs(Math.cos(flip)) * 0.7);
  context.beginPath();
  if (shape === 'confetti') {
    context.rect(-size * 0.45, -size, size * 0.9, size * 1.7);
  } else {
    context.moveTo(0, -size);
    context.bezierCurveTo(size, -size * 0.7, size * 0.8, size * 0.7, 0, size);
    context.bezierCurveTo(-size * 0.8, size * 0.7, -size, -size * 0.7, 0, -size);
  }
  const shade = context.createLinearGradient(0, -size, 0, size);
  shade.addColorStop(0, color[0]);
  shade.addColorStop(1, color[1]);
  context.fillStyle = shade;
  context.fill();
  context.restore();
};

type PetalsProps = { active: boolean; ref?: Ref<PetalsHandle>; palette?: string[][]; className?: string; shape?: Shape };

export const Petals = ({ active, ref, palette = colors, className = 'rp-petals', shape = 'petal' }: PetalsProps) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const petals = useRef<Petal[]>([]);

  useImperativeHandle(
    ref,
    () => ({
      shower: () => {
        for (let i = 0; i < 80; i++) {
          petals.current.push(petal(palette, { y: random(-window.innerHeight * 0.7, 0), vy: random(2, 4.5) }));
        }
      },
      burst: () => {
        for (let i = 0; i < 90; i++) {
          petals.current.push(
            petal(palette, {
              x: window.innerWidth / 2,
              y: window.innerHeight * 0.6,
              vx: random(-6, 6),
              vy: random(-11, -2),
              gravity: 0.16,
            }),
          );
        }
      },
    }),
    [palette],
  );

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!active || !element || !context || !window.matchMedia(motionOk).matches) return;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      element.width = window.innerWidth * ratio;
      element.height = window.innerHeight * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let frame = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const step = Math.min((now - last) / 16.7, 3);
      last = now;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);

      petals.current = petals.current.filter((p) => p.y < window.innerHeight + 30);
      if (petals.current.length < ambient) petals.current.push(petal(palette, {}));

      for (const p of petals.current) {
        p.vy = p.gravity ? Math.min(p.vy + p.gravity * step, 2.4) : p.vy;
        p.vx *= p.gravity ? 0.97 : 1;
        p.flip += 0.05 * step;
        p.angle += p.spin * step;
        p.x += (p.vx + Math.sin(p.flip * 0.7) * 0.6) * step;
        p.y += p.vy * step;
        draw(context, p, shape);
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      petals.current = [];
    };
  }, [active, palette, shape]);

  return <canvas ref={canvas} className={className} aria-hidden="true" />;
};
