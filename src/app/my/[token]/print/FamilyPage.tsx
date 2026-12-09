import { copy, findLanguage } from '@/invitations/copy';
import type { FamilyCard, Invitation } from '@/invitations/types';

const Names = ({ title, names }: { title: string; names?: string[] }) =>
  names && (
    <div className="kt-block">
      <h4>{title}</h4>
      <ul className={names.length > 3 ? 'kt-names kt-two' : 'kt-names'}>
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  );

/** How many lines a family page would hold. */
export const familyLines = (card: FamilyCard) =>
  [card.inviters, card.welcomers, card.memory, card.contacts].reduce((sum, list) => sum + (list?.length ?? 0), 0) + (card.children ? 3 : 0);

/** Who is asking you to come: the back of a kankotri. */
export const FamilyPage = ({ data, painting, hideVenue }: { data: Invitation; painting?: string; hideVenue?: boolean }) => {
  const { card, venue } = data;
  if (!card) return null;
  const language = findLanguage(data.language);
  const t = copy[language].card;
  // A page with only a few lines gets larger type so it does not look empty.
  const roomy = familyLines(card) <= 8;

  return (
    <section className={painting ? 'pr-page kt-painted kt-page' : 'pr-page pr-paper kt-plain'}>
      {painting && <img className="pr-sky" src={painting} alt="" />}
      <div className="kt-fit">
        <div className={roomy ? 'kt-flow kt-roomy' : 'kt-flow'}>
          {!hideVenue && (
            <div className="kt-block">
              <h4>{t.venue}</h4>
              <p className="kt-strong">{venue.name}</p>
              <p>{venue.address}</p>
            </div>
          )}
          <Names title={t.inviters} names={card.inviters} />
          <Names title={t.welcomers} names={card.welcomers} />
          {card.children && (
            <div className="kt-tahuko">
              <h4>{t.children}</h4>
              <p className="kt-strong">“{card.tahuko ?? t.tahuko}”</p>
              <p>{card.children.join(', ')}</p>
            </div>
          )}
          <Names title={t.memory} names={card.memory} />
          <Names title={t.contacts} names={card.contacts} />
          {card.noGifts && <p className="kt-note">{t.noGifts}</p>}
        </div>
      </div>
    </section>
  );
};
