'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { preload } from 'react-dom';
import type { DesignProps } from '../InvitationView';
import { Petals, type PetalsHandle } from '../shared/Petals';
import { ScrollTrigger } from '../shared/gsap';
import { useMusic } from '../shared/useMusic';
import type { BirthdayInvitation } from '../types';
import { Cake } from './Cake';
import { Card } from './Card';
import { Countdown } from './Countdown';
import { Finale } from './Finale';
import { Gate } from './Gate';
import { Hero } from './Hero';
import { Moments } from './Moments';
import { Reply } from './Reply';
import { Story } from './Story';
import { art, balloons } from './art';
import './balloon-party.css';
import { Family } from '../shared/Family';
import { useWords } from '../shared/lang';

const confetti = [
  ['#ff8b7e', '#f0503f'],
  ['#ffd866', '#f5ad0f'],
  ['#9fe3cf', '#3fb695'],
  ['#b497dd', '#74529f'],
  ['#8fd0ff', '#3d9be0'],
];

export const BalloonParty = ({ data, onReply, music: hasMusic = true, replies = true }: DesignProps<BirthdayInvitation>) => {
  const [gateShown, setGateShown] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const pieces = useRef<PetalsHandle>(null);
  const music = useMusic('party');
  const { t, language } = useWords();

  for (const { src } of [art.sky, art.hotAir, art.bunting, ...balloons]) preload(src, { as: 'image' });

  // A reload should start behind the balloons, not halfway down the page.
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
    pieces.current?.shower();
  };

  const burst = () => pieces.current?.burst();

  const replay = () => {
    window.scrollTo(0, 0);
    setRevealed(false);
    setGateShown(true);
  };

  return (
    // Long names shrink to fit a phone instead of running off the edge.
    <main className="bp"
      lang={language} style={{ '--name-length': Math.max(data.child.length, 6) } as CSSProperties}>
      <div className="bp-backdrop" aria-hidden="true" style={{ backgroundImage: `url(${art.sky.src})` }} />
      {gateShown && (
        <Gate
          child={data.child}
          onTap={hasMusic ? music.start : () => {}}
          onReveal={reveal}
          onGone={() => setGateShown(false)}
        />
      )}
      <div className="bp-page">
        <Hero data={data} revealed={revealed} />
        <Card data={data} onDate={burst} />
        {data.story.length > 0 && <Story child={data.child} chapters={data.story} />}
        <Countdown to={data.startsAt} />
        <Cake child={data.child} age={data.age} onWish={burst} />
        <Moments child={data.child} photos={data.photos} />
        <Family card={data.card} />
        {replies && <Reply child={data.child} replyBy={data.rsvpBy} onSend={onReply} onYes={burst} />}
        <Finale data={data} onReplay={replay} />
      </div>
      <Petals ref={pieces} active={revealed} palette={confetti} className="bp-confetti" shape="confetti" />
      {revealed && hasMusic && (
        <button
          type="button"
          className={`bp-music ${music.playing ? 'is-playing' : ''}`}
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
