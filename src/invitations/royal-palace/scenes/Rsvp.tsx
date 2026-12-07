'use client';

import { useReply, type SendReply } from '../../shared/useReply';
import { shortDate } from '../../format';
import { art } from '../art';
import { useWords } from '../../shared/lang';
import { Words } from '../../shared/Words';

type RsvpProps = {
  city: string;
  replyBy: string;
  onYes: () => void;
  onSend?: SendReply;
};

export const Rsvp = ({ city, replyBy, onYes, onSend }: RsvpProps) => {
  const { t, language } = useWords();
  const { reply, state, send, change } = useReply(onSend, onYes);

  return (
    <section className="rp-section rp-rsvp">
      <Words className="rp-title" text={t.wed.join} />
      <p className="rp-subtitle">{t.reply.by(shortDate(replyBy, language))}</p>
      <div className="rp-reply-card">
        <img className="rp-reply-crest" {...art.florals} alt="" loading="lazy" />
        {reply ? (
          <div className="rp-thanks" role="status">
            <h3>{t.reply.thanks(reply.name)}</h3>
            <p>{reply.coming ? t.wed.seeYou(city) : t.wed.missYou}</p>
            {!onSend && <p className="rp-note">{t.reply.sample}</p>}
            <button type="button" className="rp-link-button" onClick={change}>
              {t.reply.change}
            </button>
          </div>
        ) : (
          <form onSubmit={send}>
            <label className="rp-field">
              {t.reply.name}
              <input name="name" required pattern=".*\S.*" autoComplete="name" />
            </label>
            <fieldset className="rp-choice">
              <legend>{t.reply.answer}</legend>
              <label>
                <input type="radio" name="coming" value="yes" defaultChecked />
                <span>{t.reply.yes}</span>
              </label>
              <label>
                <input type="radio" name="coming" value="no" />
                <span>{t.reply.no}</span>
              </label>
            </fieldset>
            <label className="rp-field rp-guests">
              {t.reply.guests}
              <input name="guests" type="number" min="1" max="10" defaultValue="2" inputMode="numeric" />
            </label>
            <button type="submit" className="rp-button" disabled={state === 'sending'}>
              {state === 'sending' ? t.reply.sending : t.reply.send}
            </button>
            {state === 'failed' && (
              <p className="rp-note" role="alert">
                {t.reply.failed}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
};
