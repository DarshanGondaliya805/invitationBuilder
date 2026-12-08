'use client';

import { useRef } from 'react';
import type { FamilyCard, Person } from '../types';
import { gsap, motionOk, useGSAP } from './gsap';
import { useWords } from './lang';
import { Words } from './Words';

/** Grandparents, village and mosal, under a bride's or groom's name. */
export const Roots = ({ person, className }: { person: Person; className: string }) => {
  const { t } = useWords();
  const rows = [
    [t.card.grandparents, person.grandparents],
    [t.card.home, person.home],
    [t.card.mosal, person.mosal],
  ].filter(([, value]) => value);
  return rows.map(([title, value]) => (
    <p key={title} className={className}>
      {title}: {value}
    </p>
  ));
};

/** A line such as "Rameshbhai - 98765 43210" becomes something a guest can tap to call. */
const Contact = ({ line }: { line: string }) => {
  const number = line.match(/\+?\d[\d\s-]{8,}\d/)?.[0].replace(/[\s-]/g, '');
  return number ? <a href={`tel:${number}`}>{line}</a> : <>{line}</>;
};

const Names = ({ title, names }: { title: string; names?: string[] }) =>
  names && (
    <div className="x-names">
      <h3>{title}</h3>
      <ul>
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  );

const Section = ({ card }: { card: FamilyCard }) => {
  const { t } = useWords();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(motionOk, () => {
        for (const block of gsap.utils.toArray<HTMLElement>('.x-names, .x-note', root.current)) {
          gsap.from(block, { opacity: 0, y: 40, duration: 0.8, scrollTrigger: { trigger: block, start: 'top 88%' } });
        }
        if (!card.children) return;
        gsap.from('.x-tahuko', {
          scale: 0.4,
          rotate: -8,
          opacity: 0,
          duration: 1,
          ease: 'elastic.out(1, 0.55)',
          scrollTrigger: { trigger: '.x-tahuko', start: 'top 85%' },
        });
      });
    },
    { scope: root },
  );

  const { inviters, welcomers, children, contacts, memory, noGifts } = card;

  return (
    <section ref={root} className="x-family">
      <Words text={inviters ? t.card.inviters : t.card.contacts} />
      {inviters && (
        <ul className="x-inviters">
          {inviters.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      )}
      <Names title={t.card.welcomers} names={welcomers} />
      {children && (
        <div className="x-tahuko">
          <h3>{t.card.children}</h3>
          <p>“{card.tahuko ?? t.card.tahuko}”</p>
          <ul>
            {children.map((child, i) => (
              <li key={child} style={{ animationDelay: `${i * 0.4}s` }}>
                {child}
              </li>
            ))}
          </ul>
        </div>
      )}
      <Names title={t.card.memory} names={memory} />
      {contacts && (
        <div className="x-names x-contacts">
          {inviters && <h3>{t.card.contacts}</h3>}
          <ul>
            {contacts.map((line) => (
              <li key={line}>
                <Contact line={line} />
              </li>
            ))}
          </ul>
        </div>
      )}
      {noGifts && <p className="x-note">{t.card.noGifts}</p>}
    </section>
  );
};

/** Who is asking you to come: inviters, the little ones and phone numbers. */
export const Family = ({ card }: { card?: FamilyCard }) => {
  if (!card) return null;
  const { inviters, welcomers, children, contacts, memory, noGifts } = card;
  return inviters || welcomers || children || contacts || memory || noGifts ? <Section card={card} /> : null;
};
