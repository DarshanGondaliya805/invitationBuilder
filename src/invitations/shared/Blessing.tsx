'use client';

import { useRef } from 'react';
import { Glow } from './Glow';
import { gsap, motionOk, useGSAP } from './gsap';
import { useWords } from './lang';
import { Ornament } from './Ornament';

type BlessingProps = {
  /** The line at the top of the card. A family that clears it gets no Ganesha. */
  line: string;
  deity?: string;
  onOffer: () => void;
};

/** Every auspicious card begins with Ganesha. Guests can offer him flowers. */
export const Blessing = ({ line, deity, onOffer }: BlessingProps) => {
  const { t } = useWords();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: 'top 65%' } })
          .from('.x-halo', { scale: 0, rotate: -120, duration: 1.4, ease: 'power3.out' })
          .from('.x-ganesh img', { scale: 0.5, opacity: 0, y: 40, duration: 1.2, ease: 'back.out(1.6)' }, 0.3)
          .from('.x-blessing > p, .x-shloka span', { opacity: 0, y: 22, duration: 0.8, stagger: 0.22 }, 0.9);
      });
    },
    { scope: root },
  );

  const offer = () => {
    onOffer();
    if (window.matchMedia(motionOk).matches) {
      gsap.fromTo('.x-ganesh img', { scale: 1.08 }, { scale: 1, duration: 0.9, ease: 'elastic.out(1, 0.4)' });
    }
  };

  return (
    <section ref={root} className="x-blessing">
      <Glow colors={['#ffd98a', '#ff9d3c']} count={22} />
      <div className="x-shrine">
        <div className="x-halo">
          <Ornament kind="rays" className="x-halo-rays" />
          <Ornament kind="mandala" className="x-halo-mandala" />
        </div>
        <button type="button" className="x-ganesh" onClick={offer} aria-label={t.card.offer}>
          <img src="/art/shared/ganesh.webp" width={640} height={640} alt="" loading="lazy" />
        </button>
      </div>
      <p className="x-om">{line}</p>
      {deity && <p className="x-deity">{t.card.deity(deity)}</p>}
      <p className="x-shloka">
        {t.card.shloka.split('\n').map((part) => (
          <span key={part}>{part}</span>
        ))}
      </p>
      <p className="x-offer">{t.card.offer}</p>
    </section>
  );
};
