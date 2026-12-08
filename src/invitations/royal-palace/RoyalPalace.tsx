'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { preload } from 'react-dom';
import type { WeddingInvitation } from '../types';
import { art } from './art';
import { ArchClips } from './art/ArchClips';
import { Petals, type PetalsHandle } from '../shared/Petals';
import { useMusic } from '../shared/useMusic';
import type { SendReply } from '../shared/useReply';
import { occasionOf } from '../occasion';
import { ScrollTrigger } from '../shared/gsap';
import { Countdown } from './scenes/Countdown';
import { Events } from './scenes/Events';
import { Finale } from './scenes/Finale';
import { Gallery } from './scenes/Gallery';
import { Gate } from './scenes/Gate';
import { Rsvp } from './scenes/Rsvp';
import { Story } from './scenes/Story';
import { Threshold } from './scenes/Threshold';
import { Venue } from './scenes/Venue';
import './royal-palace.css';
import { useWords } from '../shared/lang';
import { KankotriCover, KankotriLetter } from '../shared/KankotriScenes';
import { Family } from '../shared/Family';

type RoyalPalaceProps = {
  data: WeddingInvitation;
  /** Saves a guest's reply. Left out in the demo and the preview, where nothing is saved. */
  onReply?: SendReply;
  /** Parts a cheaper plan leaves out. */
  music?: boolean;
  replies?: boolean;
};

export const RoyalPalace = ({ data, onReply, music: hasMusic = true, replies = true }: RoyalPalaceProps) => {
  const [gateShown, setGateShown] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const petals = useRef<PetalsHandle>(null);
  const music = useMusic();
  const { t, language } = useWords();

  // The doors are the first thing a guest sees.
  for (const { src } of [art.doorLeft, art.doorRight]) preload(src, { as: 'image' });

  // A reload should start at the closed doors, not halfway down the story.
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
      className="rp"
      lang={language}
      style={{ '--name-length': Math.max(data.bride.name.length, data.groom.name.length, 5) } as CSSProperties}
    >
      <div className="rp-backdrop" aria-hidden="true" style={{ backgroundImage: `url(${art.dusk.src})` }} />
      <ArchClips />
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
      <div className="rp-page">
        <KankotriCover data={data} revealed={revealed} hint={t.wed.scrollPalace} onBless={() => petals.current?.burst()} />
        <KankotriLetter data={data} onDate={() => petals.current?.burst()} />
        <Threshold bride={data.bride.name} groom={data.groom.name} />
        {data.story.length > 0 && <Story chapters={data.story} />}
        <Events events={data.events} />
        <Countdown to={data.weddingAt} title={t.couple[occasionOf(data)].countdown} />
        <Gallery photos={data.photos} />
        <Venue venue={data.venue} />
        <Family card={data.card} />
        {replies && (
          <Rsvp city={data.city} replyBy={data.rsvpBy} onSend={onReply} onYes={() => petals.current?.burst()} />
        )}
        <Finale data={data} onReplay={replay} />
      </div>
      <Petals ref={petals} active={revealed} />
      {revealed && hasMusic && (
        <button
          type="button"
          className={`rp-music ${music.playing ? 'is-playing' : ''}`}
          onClick={music.toggle}
          aria-pressed={music.playing}
          aria-label={t.music}
        >
          <i />
          <i />
          <i />
          <i />
        </button>
      )}
    </main>
  );
};
