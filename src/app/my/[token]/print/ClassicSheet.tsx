import { copy, findLanguage } from '@/invitations/copy';
import { clockTime } from '@/invitations/format';
import { cardDate, letterOf, titledNames } from '@/invitations/kankotri';
import { occasionOf } from '@/invitations/occasion';
import type { Person, WeddingEvent, WeddingInvitation } from '@/invitations/types';

/** The curtain tied up along the top. Drawn in millimetres, the same size as the page. */
const Drape = () => {
  const hem = 'C140 31 127 25 121 13C110 22 86 22 74 11C62 22 38 22 27 13C21 25 8 31 0 31';
  return (
    <svg className="ks-drape" viewBox="0 0 148 34" aria-hidden="true">
      <defs>
        <pattern id="ks-damask" width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M4 1q2 2 0 3q-2-1 0-3M4 7q2-2 0-3q-2 1 0 3M1 4q2-2 3 0q-1 2-3 0M7 4q-2-2-3 0q1 2 3 0" fill="#fff" opacity=".13" />
        </pattern>
      </defs>
      <path className="ks-cloth" d={`M0 0H148V31${hem}Z`} />
      <path d={`M0 0H148V31${hem}Z`} fill="url(#ks-damask)" />
      <path className="ks-hem" d={`M148 31${hem}`} />
      <path className="ks-hem ks-beads" d={`M148 33${hem.replace(/(\d+) (\d+)/g, (_, x, y) => `${x} ${Number(y) + 2}`)}`} />
      {[27, 74, 121].map((x) => (
        <g className="ks-tassel" key={x} transform={`translate(${x} ${x === 74 ? 11 : 13})`}>
          <circle r="1.4" />
          <path d="M0 1v3l-1.2 3.5h2.4L0 4" />
        </g>
      ))}
    </svg>
  );
};

/** A row of lotus buds along the foot. */
const Border = () => (
  <svg className="ks-border" viewBox="0 0 148 7" aria-hidden="true">
    {Array.from({ length: 18 }, (_, i) => (
      <g key={i} transform={`translate(${5.5 + i * 8.06} 0)`}>
        <path d="M0 .6q2.2 2.600 0 4.8q-2.200-2.200 0-4.800M0 5.400q-3.400.200-3.600-3q2.800.200 3.600 3M0 5.400q3.400.200 3.600-3q-2.800.200-3.600 3" />
        <circle cx="4" cy="5.600" r=".6" />
      </g>
    ))}
    <path className="ks-rule" d="M0 6.600H148" />
  </svg>
);

const Names = ({ title, names }: { title: string; names?: string[] }) =>
  names?.length ? (
    <div>
      <h4>{title}</h4>
      {names.map((name) => (
        <p key={name}>{name}</p>
      ))}
    </div>
  ) : null;

type ClassicSheetProps = {
  /** Already put through hostsFirst. */
  data: WeddingInvitation;
  events: WeddingEvent[];
  ganesh: string;
  /** The picture between the two names. */
  emblem: string;
  /** The wedding procession's horse, one at each lower corner. */
  horse: string;
};

/** The whole kankotri on a single sheet, in the old red-and-cream style. */
export const ClassicSheet = ({ data, events, ganesh, emblem, horse }: ClassicSheetProps) => {
  const { bride, groom, venue, card } = data;
  const language = findLanguage(data.language);
  const t = copy[language];
  const [first, second] = titledNames(data, language);
  const letter = letterOf(data, language, cardDate(data.weddingAt, language));
  const mosal = [bride.mosal, groom.mosal].filter((line): line is string => Boolean(line));

  const kin = (person: Person) => (
    <div>
      {person.family && <p className="ks-family">{person.family}</p>}
      {person.grandparents && (
        <p>
          <b>{t.card.grandparents}:</b> {person.grandparents}
        </p>
      )}
      {person.home && (
        <p>
          <b>{t.card.home}:</b> {person.home}
        </p>
      )}
    </div>
  );

  return (
    <section className="pr-page kt-sheet">
      <Drape />
      <Border />
      <div className="kt-fit">
        <div className="kt-flow">
          <header className="ks-head">
            {data.blessing && (
              <div className="ks-seal is-left">
                <img src={ganesh} alt="" />
              </div>
            )}
            {card?.deity && (
              <div className="ks-seal is-right">
                <svg viewBox="-5 0 10 6.400" aria-hidden="true">
                  <path d="M0 .4q2.200 2.600 0 4.800q-2.200-2.200 0-4.800M0 5.400q-3.400.200-3.600-3q2.800.200 3.600 3M0 5.400q3.400.200 3.600-3q-2.800.200-3.600 3" />
                </svg>
                <span>{card.deity}</span>
              </div>
            )}
            {data.blessing && <p className="ks-om">{data.blessing}</p>}
            <h3>{t.card.shubh[occasionOf(data)]}</h3>
          </header>

          <p className="ks-to">
            <span>{t.card.to}</span>
            <i />
          </p>
          <p className="ks-letter">{letter.opening}</p>

          <div className="ks-couple">
            <h2>{first}</h2>
            <figure>
              <img src={emblem} alt="" />
              <figcaption>{letter.joining}</figcaption>
            </figure>
            <h2>{second}</h2>
          </div>
          <div className="ks-kin">
            {kin(bride)}
            {kin(groom)}
          </div>

          <p className="ks-letter">
            {letter.fixed} {letter.closing}
          </p>

          {events.length > 0 && (
            <>
              <h4 className="ks-title">{t.card.occasions}</h4>
              <ul className="ks-events">
                {events.map((event) => (
                  <li key={event.kind}>
                    <h4>{t.events[event.kind]}</h4>
                    <p>{cardDate(event.startsAt, language)}</p>
                    <p>{clockTime(event.startsAt, language)}</p>
                    <p>{event.place}</p>
                  </li>
                ))}
              </ul>
            </>
          )}

          <div className="ks-columns">
            <Names title={t.card.inviters} names={card?.inviters} />
            <Names title={t.card.welcomers} names={card?.welcomers} />
            <Names title={t.card.memory} names={card?.memory} />
          </div>

          <div className="ks-columns ks-foot-columns">
            <Names title={t.card.venue} names={[venue.name, venue.address].filter(Boolean)} />
            <Names title={t.card.contacts} names={card?.contacts} />
            <Names title={t.card.mosal} names={mosal} />
          </div>

          <footer className="ks-foot">
            <img src={horse} alt="" />
            <div>
              {card?.children && (
                <>
                  <h4 className="ks-title">{t.card.children}</h4>
                  <p className="ks-family">“{card.tahuko ?? t.card.tahuko}”</p>
                  <p>{card.children.join(', ')}</p>
                </>
              )}
              {card?.noGifts && <p className="ks-note">{t.card.noGifts}</p>}
            </div>
            <img src={horse} alt="" />
          </footer>
        </div>
      </div>
    </section>
  );
};
