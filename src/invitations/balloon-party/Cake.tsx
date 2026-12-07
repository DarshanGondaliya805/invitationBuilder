'use client';

import { useState, type CSSProperties } from 'react';
import { art, balloons } from './art';
import { useWords } from '../shared/lang';
import { Words } from '../shared/Words';
import { Glow } from '../shared/Glow';
import { Edge } from '../shared/Edge';

const stripes = ['#ff6f61', '#ffc93c', '#7fd1b9', '#7b5ea7', '#4aa8e8'];

/** One candle for every year, standing in a gentle curve on the top of the cake. */
const candles = (age: number) =>
  Array.from({ length: age }, (_, i) => {
    const across = age === 1 ? 0.5 : i / (age - 1);
    const reach = Math.min(54, age * 9);
    return {
      '--x': `${50 - reach / 2 + across * reach}%`,
      // Every other candle stands a little further back.
      '--y': `${4.6 + (i % 2 ? -2 : 1)}%`,
      '--stripe': stripes[i % stripes.length],
      '--order': i,
      zIndex: i % 2 ? 1 : 2,
    } as CSSProperties;
  });

/** The guest blows out the candles with a tap. */
export const Cake = ({ child, age, onWish }: { child: string; age: number; onWish: () => void }) => {
  const { t } = useWords();
  const [wished, setWished] = useState(false);

  const toggle = () => {
    setWished(!wished);
    if (!wished) onWish();
  };

  return (
    <>
    <Edge shape="scallop" fill={wished ? '#3a2a63' : 'var(--grape)'} />
    <section className={`bp-section bp-wish ${wished ? 'is-wished' : ''}`}>
      <Words className="bp-title" text={wished ? t.party.hooray(child) : t.party.blowTitle(child)} />
      <p role="status">{wished ? t.party.wished : t.party.wishFirst}</p>
      <Glow colors={['#ffe27a', '#ff9fd0']} count={24} />
      <div className="bp-cake">
        <img {...art.cake} alt={`A birthday cake with ${age} ${age === 1 ? 'candle' : 'candles'}`} loading="lazy" />
        {candles(age).map((style, i) => (
          <span key={i} className="bp-candle" style={style} aria-hidden="true">
            <i />
          </span>
        ))}
        {wished &&
          balloons.map((balloon, i) => (
            <img key={balloon.src} className="bp-released" {...balloon} alt="" style={{ '--order': i } as CSSProperties} />
          ))}
      </div>
      <button type="button" className="bp-button" onClick={toggle}>
        {wished ? t.party.relight : t.party.blow}
      </button>
    </section>
    </>
  );
};
