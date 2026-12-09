'use client';

import { useEffect, useRef, useState } from 'react';

/** A number that counts up the first time it is seen. Without scripts it simply shows the number. */
export const Counter = ({ to }: { to: number }) => {
  const element = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(to);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const target = element.current!;
    let frame = 0;
    const run = () => {
      const start = performance.now();
      const step = (now: number) => {
        const done = Math.min(1, (now - start) / 1400);
        setShown(Math.round(to * (1 - (1 - done) ** 3)));
        if (done < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };
    setShown(0);
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watcher.disconnect();
        run();
      },
      { threshold: 0.6 },
    );
    watcher.observe(target);
    return () => {
      watcher.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to]);

  return <span ref={element}>{shown}</span>;
};
