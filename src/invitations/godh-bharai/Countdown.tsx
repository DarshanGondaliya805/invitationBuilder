'use client';

import { useCountdown } from '../shared/useCountdown';
import { art } from './art';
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
    <Edge shape="lotus" fill="var(--peach)" trim="#f29f05" />
    <section className="gs-section gs-countdown">
      <Glow colors={["#ffb627","#ff8a3c"]} count={20} />
      <Words className="gs-title" text={arrived ? t.shower.today : t.shower.until} />
      <img className="gs-cradle" {...art.cradle} alt="A decorated cradle, waiting" loading="lazy" />
      <div className="gs-diyas">
        {parts.map(({ label, value }) => (
          <p key={label}>
            <strong>
              <Roll value={value} />
            </strong>
            {t.units[label]}
          </p>
        ))}
      </div>
    </section>
    </>
  );
};
