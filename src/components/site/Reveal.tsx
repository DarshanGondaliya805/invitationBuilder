'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

type RevealProps = { as?: 'div' | 'li' | 'h2'; className?: string; children: ReactNode };

/** Rises into place the first time it is scrolled to. Without scripts it is simply there. */
export const Reveal = ({ as: Tag = 'div', className = '', children }: RevealProps) => {
  const element = useRef<HTMLElement>(null);
  const [state, setState] = useState('');

  useEffect(() => {
    const target = element.current!;
    // Anything already on screen stays put, so nothing blinks.
    if (target.getBoundingClientRect().top < window.innerHeight) return;
    setState('is-waiting');
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setState('is-here');
        watcher.disconnect();
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    watcher.observe(target);
    return () => watcher.disconnect();
  }, []);

  return (
    <Tag ref={element as never} className={`${className} ${state}`.trim() || undefined}>
      {children}
    </Tag>
  );
};
