'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { copy, languages, type Language } from '@/invitations/copy';
import { Petals } from '@/invitations/shared/Petals';
import { DRAFT_KEY, type Draft } from './draft';

const examples: Record<Language, { bride: string; groom: string; date: string; city: string }> = {
  gu: { bride: 'મીરા', groom: 'આરવ', date: 'શુક્રવાર, 12 ફેબ્રુઆરી 2027', city: 'અમદાવાદ' },
  hi: { bride: 'मीरा', groom: 'आरव', date: 'शुक्रवार, 12 फ़रवरी 2027', city: 'जयपुर' },
  en: { bride: 'Meera', groom: 'Aarav', date: 'Friday, 12 February 2027', city: 'Udaipur' },
};

/** The home page's first screen: type two names and watch them appear on a card. */
export const LiveCard = () => {
  const [language, setLanguage] = useState<Language>('gu');
  const [bride, setBride] = useState('');
  const [groom, setGroom] = useState('');
  const [seen, setSeen] = useState(true);
  const hero = useRef<HTMLElement>(null);
  const t = copy[language];
  const example = examples[language];

  // Petals fall only while the first screen is in view.
  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.15 });
    watcher.observe(hero.current!);
    return () => watcher.disconnect();
  }, []);

  const remember = () => {
    const draft: Draft = { language, bride: bride.trim(), groom: groom.trim() };
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  };

  return (
    <section ref={hero} className="st-hero">
      <Petals active={seen} className="st-petals" />
      <div className="st-wrap st-hero-grid">
        <div className="st-hero-words">
          <p className="st-pill">Gujarati · Hindi · English</p>
          <h1>Your kankotri, alive on every phone</h1>
          <p>
            Fill one simple form. Get an animated invitation with its own link and PIN, and a printed-style PDF, in
            Gujarati, Hindi or English.
          </p>

          <fieldset className="st-try">
            <legend>Try your names on the card</legend>
            <div className="st-chips">
              {languages.map(({ id, label }) => (
                <label key={id}>
                  <input type="radio" name="try-language" checked={language === id} onChange={() => setLanguage(id)} />
                  <span lang={id}>{label}</span>
                </label>
              ))}
            </div>
            <div className="st-names">
              <label>
                <span>Bride</span>
                <input value={bride} onChange={(e) => setBride(e.target.value)} maxLength={24} placeholder={example.bride} />
              </label>
              <label>
                <span>Groom</span>
                <input value={groom} onChange={(e) => setGroom(e.target.value)} maxLength={24} placeholder={example.groom} />
              </label>
            </div>
          </fieldset>

          <p className="st-actions">
            <Link className="st-button" href="/create" onClick={remember}>
              Create my invitation
            </Link>
            <a className="st-button is-quiet" href="#designs">
              See the designs
            </a>
          </p>
          <p className="st-small">Preview free. Pay once, from ₹99, only when you like it.</p>
        </div>

        <div className="st-stage" lang={language} aria-live="polite">
          <img className="st-peek st-peek-left" src="/art/kankotri/pichwai-cover.webp" alt="" />
          <img className="st-peek st-peek-right" src="/art/kankotri/bandhani-cover.webp" alt="" />
          <div className="st-card">
            <img className="st-card-toran" src="/art/royal-palace/toran.webp" alt="" />
            <img className="st-card-ganesh" src="/art/shared/ganesh.webp" alt="Ganesha" />
            <p className="st-card-om">{t.card.ganesh}</p>
            <p className="st-card-shubh">{t.card.shubh.wedding}</p>
            <p className="st-card-names">
              <span key={`b${bride}`}>{bride || example.bride}</span>
              <small>{t.wed.with}</small>
              <span key={`g${groom}`}>{groom || example.groom}</span>
            </p>
            <p className="st-card-date">{example.date}</p>
            <p className="st-card-city">{example.city}</p>
          </div>
          <img className="st-door st-door-left" src="/art/royal-palace/door-left.webp" alt="" />
          <img className="st-door st-door-right" src="/art/royal-palace/door-right.webp" alt="" />
        </div>
      </div>
    </section>
  );
};
