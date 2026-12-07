'use client';

import { useCountdown } from '../shared/useCountdown';
import { art } from './art';
import { useWords } from '../shared/lang';
import { Words } from '../shared/Words';
import { Roll } from '../shared/Roll';

export const Countdown = ({ to, title }: { to: string; title: string }) => {
  const { t } = useWords();
  const { arrived, parts } = useCountdown(to);

  return (
    <section className="fg-section fg-countdown">
      <Words className="fg-title" text={arrived ? t.wed.arrived : title} />
      <div className="fg-blooms">
        {parts.map(({ label, value }) => (
          <p key={label}>
            <strong>
              <Roll value={value} />
            </strong>
            {t.units[label]}
          </p>
        ))}
      </div>
      <img className="fg-swing" {...art.swing} alt="" loading="lazy" />
    </section>
  );
};
