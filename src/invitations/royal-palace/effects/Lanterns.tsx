import type { CSSProperties } from 'react';

/** Integer hashing places the lanterns the same way on the server and in the browser. */
const scatter = (n: number, salt: number) => (((n * salt) >>> 0) % 1000) / 1000;

/** Paper sky lanterns drifting upward. */
export const Lanterns = ({ count = 8 }: { count?: number }) => (
  <div className="rp-lanterns" aria-hidden="true">
    {Array.from({ length: count }, (_, i) => (
      <i
        key={i}
        style={
          {
            left: `${4 + scatter(i + 5, 2654435761) * 90}%`,
            '--size': `${9 + scatter(i + 9, 1597334677) * 13}px`,
            '--drift': `${(scatter(i + 2, 3812015801) - 0.5) * 90}px`,
            animationDuration: `${13 + scatter(i + 7, 2246822519) * 11}s`,
            animationDelay: `${-scatter(i + 1, 3266489917) * 24}s`,
          } as CSSProperties
        }
      />
    ))}
  </div>
);
