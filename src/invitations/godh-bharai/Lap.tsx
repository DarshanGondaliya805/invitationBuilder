'use client';

import { useState, type CSSProperties } from 'react';
import { art, offerings } from './art';
import { useWords } from '../shared/lang';
import { Words } from '../shared/Words';
import { Edge } from '../shared/Edge';
import { Ornament } from '../shared/Ornament';

/** Godh Bharai means filling the lap: the guest does it by tapping each offering. */
export const Lap = ({ mother, onFull }: { mother: string; onFull: () => void }) => {
  const { t } = useWords();
  const [given, setGiven] = useState<string[]>([]);
  const full = given.length === offerings.length;

  const give = (label: string) => {
    if (given.includes(label)) return;
    const next = [...given, label];
    setGiven(next);
    if (next.length === offerings.length) onFull();
  };

  return (
    <>
    <Edge shape="lotus" fill="var(--peach)" trim="#f29f05" />
    <section className={`gs-section gs-lap ${full ? 'is-full' : ''}`}>
      <Words className="gs-title" text={full ? t.shower.filled : t.shower.fill} />
      <p role="status">{full ? t.shower.thanks(mother) : t.shower.tap}</p>
      <div className="gs-godh">
        <Ornament kind="mandala" className="gs-halo" />
        <img {...art.lap} alt="The mother-to-be holding her chunri open for gifts" loading="lazy" />
        {offerings
          .filter(({ label }) => given.includes(label))
          .map(({ label, src, width, height, x, y, size }) => (
            <img
              key={label}
              className="gs-gift"
              src={src}
              width={width}
              height={height}
              alt={t.shower.gifts[offerings.findIndex((offering) => offering.label === label)]}
              style={{ left: `${x}%`, top: `${y}%`, width: `${size}%` } as CSSProperties}
            />
          ))}
      </div>
      <div className="gs-thali">
        {offerings.map(({ label, src, width, height }, i) => (
          <button key={label} type="button" onClick={() => give(label)} disabled={given.includes(label)}>
            <img src={src} width={width} height={height} alt="" loading="lazy" />
            {t.shower.gifts[i]}
          </button>
        ))}
      </div>
      {full && (
        <button type="button" className="gs-link" onClick={() => setGiven([])}>
          {t.shower.again}
        </button>
      )}
    </section>
    </>
  );
};
