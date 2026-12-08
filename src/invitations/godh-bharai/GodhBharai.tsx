'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { preload } from 'react-dom';
import type { DesignProps } from '../InvitationView';
import { Petals, type PetalsHandle } from '../shared/Petals';
import { ScrollTrigger } from '../shared/gsap';
import { useMusic } from '../shared/useMusic';
import type { BabyShowerInvitation } from '../types';
import { Card } from './Card';
import { Countdown } from './Countdown';
import { Finale } from './Finale';
import { Gate } from './Gate';
import { Hero } from './Hero';
import { Lap } from './Lap';
import { Moments } from './Moments';
import { Reply } from './Reply';
import { Story } from './Story';
import { art } from './art';
import './godh-bharai.css';
import { useWords } from '../shared/lang';
import { Blessing } from '../shared/Blessing';
import { Family } from '../shared/Family';

/** Marigold, jasmine and rose. */
const petalColors = [
  ['#ffc23d', '#ee7c00'],
  ['#ffe27a', '#f2a007'],
  ['#fffdf4', '#e9ddb8'],
  ['#f2647a', '#b3261e'],
];

export const GodhBharai = ({ data, onReply, music: hasMusic = true, replies = true }: DesignProps<BabyShowerInvitation>) => {
  const [gateShown, setGateShown] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const petals = useRef<PetalsHandle>(null);
  const music = useMusic();
  const { t, language } = useWords();

  for (const { src } of [art.courtyard, art.swing, art.toran]) preload(src, { as: 'image' });

  // A reload should start behind the flowers, not halfway down the page.
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = gateShown ? 'hidden' : '';
    if (!gateShown) ScrollTrigger.refresh();
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [gateShown]);

  const reveal = () => {
    setRevealed(true);
    petals.current?.shower();
  };

  const burst = () => petals.current?.burst();

  const replay = () => {
    window.scrollTo(0, 0);
    setRevealed(false);
    setGateShown(true);
  };

  return (
    // Long names shrink to fit a phone instead of running off the edge.
    <main className="gs"
      lang={language} style={{ '--name-length': Math.max(data.mother.length, 7) } as CSSProperties}>
      <div className="gs-backdrop" aria-hidden="true" style={{ backgroundImage: `url(${art.courtyard.src})` }} />
      {gateShown && (
        <Gate
          mother={data.mother}
          ceremony={data.ceremony}
          onTap={hasMusic ? music.start : () => {}}
          onReveal={reveal}
          onGone={() => setGateShown(false)}
        />
      )}
      <div className="gs-page">
        <Hero data={data} revealed={revealed} />
        {data.blessing && <Blessing line={data.blessing} deity={data.card?.deity} onOffer={burst} />}
        <Card data={data} onDate={burst} />
        <Lap mother={data.mother} onFull={burst} />
        {data.story.length > 0 && <Story chapters={data.story} />}
        <Countdown to={data.startsAt} />
        <Moments mother={data.mother} photos={data.photos} />
        <Family card={data.card} />
        {replies && <Reply city={data.city} replyBy={data.rsvpBy} onSend={onReply} onYes={burst} />}
        <Finale data={data} onReplay={replay} />
      </div>
      <Petals ref={petals} active={revealed} palette={petalColors} className="gs-petals" />
      {revealed && hasMusic && (
        <button
          type="button"
          className={`gs-music ${music.playing ? 'is-playing' : ''}`}
          onClick={music.toggle}
          aria-pressed={music.playing}
          aria-label={t.music}
        >
          <i />
          <i />
          <i />
        </button>
      )}
    </main>
  );
};
