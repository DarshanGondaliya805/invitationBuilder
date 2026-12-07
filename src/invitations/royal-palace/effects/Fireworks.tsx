'use client';

import { useEffect, useRef } from 'react';
import { motionOk } from '../../shared/gsap';

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  rocket?: boolean;
};

const colors = ['#ffe9ad', '#f58a1f', '#ff7d9c', '#6fe0d0', '#c9a2ff'];
const pick = () => colors[Math.floor(Math.random() * colors.length)];

export const Fireworks = () => {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context || !window.matchMedia(motionOk).matches) return;

    let particles: Particle[] = [];
    let frame = 0;
    let sinceLaunch = 60;

    const resize = () => {
      element.width = element.clientWidth;
      element.height = element.clientHeight;
    };

    const explode = ({ x, y, color }: Particle) => {
      for (let i = 0; i < 56; i++) {
        const angle = (Math.PI * 2 * i) / 56;
        const speed = Math.random() * 2.6 + 0.8;
        particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, color });
      }
    };

    const loop = () => {
      const { width, height } = element;
      context.globalCompositeOperation = 'destination-out';
      context.fillStyle = 'rgba(0, 0, 0, 0.18)';
      context.fillRect(0, 0, width, height);
      context.globalCompositeOperation = 'lighter';

      if (++sinceLaunch > 48) {
        sinceLaunch = Math.random() * 18;
        particles.push({
          x: width * (0.12 + Math.random() * 0.76),
          y: height * 0.8,
          vx: 0,
          vy: -(Math.sqrt(height) * 0.26 + Math.random() * 2),
          life: 1,
          color: pick(),
          rocket: true,
        });
      }

      const alive: Particle[] = particles;
      particles = [];
      for (const p of alive) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.rocket ? 0.09 : 0.035;
        if (!p.rocket) p.life -= 0.016;
        context.globalAlpha = Math.max(p.life, 0);
        context.fillStyle = p.color;
        context.beginPath();
        context.arc(p.x, p.y, p.rocket ? 2.2 : 1.8, 0, Math.PI * 2);
        context.fill();
        if (p.rocket && p.vy > -1) explode(p);
        else if (p.life > 0) particles.push(p);
      }
      context.globalAlpha = 1;
      frame = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener('resize', resize);

    // Only draw while the sky is on screen, to spare phone batteries.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvas} className="rp-fireworks" aria-hidden="true" />;
};
