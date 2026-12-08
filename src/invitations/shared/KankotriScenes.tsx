'use client';

import { useRef } from 'react';
import { clockTime, dateParts, longDate } from '../format';
import { kankotriArt, letterOf, titledNames } from '../kankotri';
import { occasionOf } from '../occasion';
import type { Person, WeddingInvitation } from '../types';
import { Divider } from './Divider';
import { Roots } from './Family';
import { Glow } from './Glow';
import { Ornament } from './Ornament';
import { gsap, motionOk, useGSAP } from './gsap';
import { useWords } from './lang';
import { ScratchDate } from './ScratchDate';
import './kankotri-scenes.css';

type CoverProps = {
  data: WeddingInvitation;
  /** True once the doors have opened. */
  revealed: boolean;
  /** Asks the guest to scroll on. */
  hint: string;
  /** Called when the card arrives and when a guest offers flowers. */
  onBless: () => void;
};

/** The first thing behind the doors: the front of the card, filling the screen. */
export const KankotriCover = ({ data, revealed, hint, onBless }: CoverProps) => {
  const { t, language } = useWords();
  const root = useRef<HTMLElement>(null);
  const art = kankotriArt(data.design);
  const [first, second] = titledNames(data, language);

  useGSAP(
    () => {
      if (!revealed) return;
      gsap.matchMedia().add(motionOk, () => {
        const words = gsap.timeline();
        words.from('.x-kk-stage', { scale: 1.3, duration: 3, ease: 'power2.out' }, 0);
        if (data.blessing) {
          words
            .from('.x-kk-ganesh', { y: -60, scale: 0.4, opacity: 0, duration: 0.9, ease: 'back.out(1.5)' }, 0.5)
            .from('.x-kk-om, .x-kk-deity, .x-kk-shloka', { opacity: 0, y: 14, duration: 0.5, stagger: 0.12 }, 1);
        }
        words
          .call(onBless, undefined, 1.2)
          // The big words are uncovered left to right, so joined letters stay whole.
          .fromTo(
            '.x-kk-shubh',
            { clipPath: 'inset(-20% 100% -20% 0)' },
            { clipPath: 'inset(-20% -5% -20% 0)', duration: 0.9, ease: 'power1.inOut' },
            1.4,
          )
          .from('.x-kk-name', { scale: 0.6, opacity: 0, duration: 0.7, stagger: 0.25, ease: 'back.out(1.8)' }, 2)
          .from('.x-kk-with, .x-kk-date, .x-kk-hint', { opacity: 0, y: 16, duration: 0.6, stagger: 0.12 }, 2.4);
      });
    },
    { scope: root, dependencies: [revealed], revertOnUpdate: true },
  );

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        const scrollTrigger = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to('.x-kk-card', { yPercent: 14, ease: 'none', scrollTrigger });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className={`x-kk-cover is-${art.theme}`}>
      <div className="x-kk-card">
        <div className="x-kk-stage">
          <img className="x-kk-painting" src={art.cover} width={1024} height={1536} alt="" />
          <i className="x-kk-flame is-left" aria-hidden="true" />
          <i className="x-kk-flame is-right" aria-hidden="true" />
          <div className="x-kk-words">
            {data.blessing && (
              <>
                <button type="button" className="x-kk-ganesh" onClick={onBless} aria-label={t.card.offer}>
                  <img src="/art/shared/ganesh.webp" width={640} height={640} alt="" />
                </button>
                <p className="x-kk-om">{data.blessing}</p>
              </>
            )}
            {data.card?.deity && <p className="x-kk-deity">{t.card.deity(data.card.deity)}</p>}
            {data.blessing && <p className="x-kk-shloka">{t.card.shloka}</p>}
            <h2 className="x-kk-shubh">{t.card.shubh[occasionOf(data)]}</h2>
            <p className="x-kk-name">{first}</p>
            <p className="x-kk-with">{t.wed.with}</p>
            <p className="x-kk-name">{second}</p>
            <p className="x-kk-date">
              {longDate(data.weddingAt, language)}
              <br />
              {data.city}
            </p>
          </div>
        </div>
      </div>
      <Glow colors={['#ffd98a', '#ffb347']} count={14} />
      <p className="x-kk-hint">{hint}</p>
    </section>
  );
};

const Child = ({ name, person }: { name: string; person: Person }) => (
  <div className="x-kk-child">
    <h3 className="x-kk-name">{name}</h3>
    <p className="x-kk-family">{person.family}</p>
    {(person.grandparents || person.home || person.mosal) && (
      <div className="x-kk-roots">
        <Roots person={person} className="x-kk-root" />
      </div>
    )}
  </div>
);

type LetterProps = {
  data: WeddingInvitation;
  onDate: () => void;
  /** A painting of the couple, for designs that have not shown them yet. */
  couple?: string;
};

/** The inside of the card: the family's letter, with the date hidden under gold foil. */
export const KankotriLetter = ({ data, onDate, couple }: LetterProps) => {
  const { t, language } = useWords();
  const root = useRef<HTMLElement>(null);
  const art = kankotriArt(data.design);
  const [first, second] = titledNames(data, language);
  const letter = letterOf(data, language);
  const date = dateParts(data.weddingAt, language);

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        gsap.fromTo(
          '.x-kk-string',
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom bottom', scrub: true } },
        );
        for (const block of gsap.utils.toArray<HTMLElement>('.x-kk-letter > *', root.current)) {
          gsap.from(block, { opacity: 0, y: 34, duration: 0.9, scrollTrigger: { trigger: block, start: 'top 90%' } });
        }
        for (const edge of gsap.utils.toArray<HTMLElement>('.x-kk-edge', root.current)) {
          gsap.fromTo(
            edge,
            { backgroundSize: '118% auto' },
            { backgroundSize: '100% auto', ease: 'none', scrollTrigger: { trigger: edge, start: 'top bottom', end: 'bottom 40%', scrub: true } },
          );
        }
      });
    },
    { scope: root },
  );

  const colours =
    art.theme === 'floral'
      ? { foil: ['#d98fa0', '#fbe0dc', '#c9a6d8', '#fff0e8', '#d5879c'], ink: '#4d1830' }
      : { foil: ['#b8862f', '#ffe9a8', '#c8973b', '#fff3c9', '#a97422'], ink: '#4a1220' };

  return (
    <section ref={root} className={`x-kk-page is-${art.theme}`}>
      <div className="x-kk-band" aria-hidden="true" />
      <div className="x-kk-edge is-top" style={{ backgroundImage: `url(${art.page})` }} />
      <div className="x-kk-sheet">
        <i className="x-kk-string is-left" aria-hidden="true" />
        <i className="x-kk-string is-right" aria-hidden="true" />
        <div className="x-kk-letter">
          {data.blessing && <p className="x-kk-om">{data.blessing}</p>}
          <p>{letter.opening}</p>
          <Child name={first} person={data.bride} />
          <div className="x-kk-join">
            <Ornament kind="mandala" className="x-kk-mandala" />
            <Divider className="x-kk-divider" />
            <p className="x-kk-joining">{letter.joining}</p>
          </div>
          <Child name={second} person={data.groom} />
          {t.letter.after && <p className="x-kk-after">{t.letter.after}</p>}
          <div className="x-kk-muhurat">
            <h3>{t.letter.muhurat}</h3>
            <p>{letter.fixed}</p>
            <ScratchDate foil={colours.foil} ink={colours.ink} onReveal={onDate}>
              <div className="x-kk-when">
                <span>{date.weekday}</span>
                <strong>{date.day}</strong>
                <span>
                  {date.month} {date.year}
                </span>
              </div>
            </ScratchDate>
            <p className="x-kk-place">
              {t.wed.timeAt(clockTime(data.weddingAt, language), data.venue.name)}, {data.city}
            </p>
          </div>
          <p>{letter.closing}</p>
          <Divider className="x-kk-divider" />
          <p className="x-kk-hosts">{data.hosts}</p>
          {couple && <img className="x-kk-couple" src={couple} alt="" loading="lazy" />}
        </div>
      </div>
      <div className="x-kk-edge is-bottom" style={{ backgroundImage: `url(${art.page})` }} />
      <div className="x-kk-band" aria-hidden="true" />
    </section>
  );
};
