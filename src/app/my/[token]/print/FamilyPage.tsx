import { copy, findLanguage } from '@/invitations/copy';
import type { Invitation } from '@/invitations/types';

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

/** Who is asking you to come: the back of a kankotri. */
export const FamilyPage = ({ data, painting }: { data: Invitation; painting?: string }) => {
  const { card, venue } = data;
  if (!card) return null;
  const language = findLanguage(data.language);
  const t = copy[language].card;

  return (
    <section className={painting ? 'pr-page kt-painted kt-page' : 'pr-page pr-paper kt-plain'}>
      {painting && <img className="pr-sky" src={painting} alt="" />}
      <div className="kt-fit">
        <div className="kt-flow">
          <div className="kt-block">
            <h4>{t.venue}</h4>
            <p className="kt-strong">{venue.name}</p>
            <p>{venue.address}</p>
          </div>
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
