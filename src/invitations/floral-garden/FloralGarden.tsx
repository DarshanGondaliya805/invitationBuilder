'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { preload } from 'react-dom';
import type { DesignProps } from '../InvitationView';
import { occasionOf } from '../occasion';
import { Petals, type PetalsHandle } from '../shared/Petals';
import { ScrollTrigger } from '../shared/gsap';
import { useMusic } from '../shared/useMusic';
import { Countdown } from './Countdown';
import { Events } from './Events';
import { Finale } from './Finale';
import { Gate } from './Gate';
import { Moments } from './Moments';
import { Reply } from './Reply';
import { Story } from './Story';
import { art } from './art';
import './floral-garden.css';
import { useWords } from '../shared/lang';
import { KankotriCover, KankotriLetter } from '../shared/KankotriScenes';
import { Family } from '../shared/Family';

/** Blush, ivory and wisteria petals. */
const petalColors = [
  ['#ffd6dc', '#ee8fa6'],
  ['#fffaf0', '#f3d9c4'],
  ['#d9ccf2', '#9d86c9'],
  ['#ffc2cd', '#d9607f'],
];

export const FloralGarden = ({ data, onReply, music: hasMusic = true, replies = true }: DesignProps) => {
  const [gateShown, setGateShown] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const petals = useRef<PetalsHandle>(null);
  const music = useMusic();
  const { t, language } = useWords();

  for (const { src } of [art.curtainLeft, art.curtainRight]) preload(src, { as: 'image' });

  // A reload should start at the closed curtain, not halfway through the garden.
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

  const replay = () => {
    window.scrollTo(0, 0);
    setRevealed(false);
    setGateShown(true);
  };

  return (
    // Long names shrink to fit a phone instead of running off the edge.
    <main
      className="fg"
      lang={language}
      style={{ '--name-length': Math.max(data.bride.name.length, data.groom.name.length, 7) } as CSSProperties}
    >
      <div className="fg-backdrop" aria-hidden="true" style={{ backgroundImage: `url(${art.morning.src})` }} />
      {gateShown && (
        <Gate
          bride={data.bride.name}
          groom={data.groom.name}
          occasion={t.couple[occasionOf(data)].noun}
          onTap={hasMusic ? music.start : () => {}}
          onReveal={reveal}
          onGone={() => setGateShown(false)}
        />
      )}
      <div className="fg-page">
        <KankotriCover data={data} revealed={revealed} hint={t.wed.scrollGarden} onBless={() => petals.current?.burst()} />
        <KankotriLetter data={data} onDate={() => petals.current?.burst()} couple={art.couple.src} />
        {data.story.length > 0 && <Story chapters={data.story} />}
        <Events events={data.events} />
        <Countdown to={data.weddingAt} title={t.couple[occasionOf(data)].countdown} />
        <Moments photos={data.photos} />
        <Family card={data.card} />
        {replies && (
          <Reply city={data.city} replyBy={data.rsvpBy} onSend={onReply} onYes={() => petals.current?.burst()} />
        )}
        <Finale data={data} onReplay={replay} />
      </div>
      <Petals ref={petals} active={revealed} palette={petalColors} className="fg-petals" />
      {revealed && hasMusic && (
        <button
          type="button"
          className={`fg-music ${music.playing ? 'is-playing' : ''}`}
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
