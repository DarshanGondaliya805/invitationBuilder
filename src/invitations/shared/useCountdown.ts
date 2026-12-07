'use client';

import { useEffect, useState } from 'react';

const units = [
  { label: 'days' as const, size: 86_400_000, wrap: Infinity },
  { label: 'hours' as const, size: 3_600_000, wrap: 24 },
  { label: 'minutes' as const, size: 60_000, wrap: 60 },
  { label: 'seconds' as const, size: 1_000, wrap: 60 },
];

export const useCountdown = (to: string) => {
  // Empty until mounted: the server can't know the guest's current second.
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setLeft(Math.max(0, new Date(to).getTime() - Date.now()));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [to]);

  return {
    arrived: left === 0,
    parts: units.map(({ label, size, wrap }) => ({
      label,
      value: left === null ? '' : String(Math.floor(left / size) % wrap).padStart(2, '0'),
    })),
  };
};
