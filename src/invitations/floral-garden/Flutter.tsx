import type { CSSProperties } from 'react';

/** Fixed positions, so the server and the guest's phone draw the same picture. */
const spots = [
  [12, 30, 0],
  [82, 22, 2.1],
  [68, 58, 4.3],
  [22, 68, 1.2],
  [48, 18, 3.4],
  [90, 74, 5.2],
  [8, 84, 2.8],
  [58, 80, 0.7],
  [34, 46, 4.9],
  [76, 40, 1.8],
];

/** Small things drifting in the air: butterflies by day, fireflies by night. */
export const Flutter = ({ kind, count }: { kind: 'butterfly' | 'firefly'; count: number }) => (
  <div className="fg-air" aria-hidden="true">
    {spots.slice(0, count).map(([x, y, delay]) => (
      <span
        key={`${x}-${y}`}
        className={`fg-${kind}`}
        style={{ left: `${x}%`, top: `${y}%`, '--delay': `${-delay}s` } as CSSProperties}
      >
        {kind === 'butterfly' && (
          <>
            <i />
            <i />
          </>
        )}
      </span>
    ))}
  </div>
);
