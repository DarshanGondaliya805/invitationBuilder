'use client';

import { useCountdown } from '../shared/useCountdown';
import { balloons } from './art';
import { useWords } from '../shared/lang';
import { Words } from '../shared/Words';
import { Roll } from '../shared/Roll';
import { Edge } from '../shared/Edge';
import { Glow } from '../shared/Glow';

export const Countdown = ({ to }: { to: string }) => {
  const { t } = useWords();
  const { arrived, parts } = useCountdown(to);

  return (
    <>
    <Edge shape="scallop" fill="var(--cream)" />
    <section className="bp-section bp-countdown">
      <Glow colors={["#ffc93c","#ff6f61","#4aa8e8"]} count={20} />
      <Words className="bp-title" text={arrived ? t.party.today : t.party.starts} />
      <div className="bp-bunch">
        {parts.map(({ label, value }, i) => (
          <div key={label}>
            <img {...balloons[[0, 1, 2, 3][i]]} alt="" loading="lazy" />
            <p>
              <strong>
                <Roll value={value} />
              </strong>
              {t.units[label]}
            </p>
          </div>
        ))}
      </div>
    </section>
    </>
  );
};
