import { longDate } from '../../format';
import type { WeddingInvitation } from '../../types';
import { art } from '../art';
import { Fireworks } from '../effects/Fireworks';
import { Lanterns } from '../effects/Lanterns';
import { useWords } from '../../shared/lang';
import { Words } from '../../shared/Words';

export const Finale = ({ data, onReplay }: { data: WeddingInvitation; onReplay: () => void }) => {
  const { t, language } = useWords();

  return (
  <section className="rp-finale">
    <img className="rp-finale-painting" {...art.night} alt="The palace lit up at night" loading="lazy" />
    <Fireworks />
    <Lanterns count={10} />
    <div className="rp-finale-words">
      <Words className="rp-title" text={t.wed.waiting} />
      <p className="rp-finale-names rp-foil">
        {data.bride.name} &amp; {data.groom.name}
      </p>
      <p>
        {longDate(data.weddingAt, language)}, {data.city}
      </p>
      <p>{t.wed.love(data.hosts)}</p>
      <button type="button" className="rp-button" onClick={onReplay}>
        {t.wed.watchAgain}
      </button>
    </div>
  </section>
  );
};
