'use client';

import { shortDate } from '../format';
import { useReply, type SendReply } from '../shared/useReply';
import { useWords } from '../shared/lang';
import { Words } from '../shared/Words';

type ReplyProps = {
  city: string;
  replyBy: string;
  onYes: () => void;
  onSend?: SendReply;
};

export const Reply = ({ city, replyBy, onYes, onSend }: ReplyProps) => {
  const { t, language } = useWords();
  const { reply, state, send, change } = useReply(onSend, onYes);

  return (
    <section className="gs-section gs-reply">
      <Words className="gs-title" text={t.shower.bless} />
      <p>{t.reply.by(shortDate(replyBy, language))}</p>
      <div className="gs-note">
        {reply ? (
          <div role="status">
            <h3>{t.reply.thanks(reply.name)}</h3>
            <p>{reply.coming ? t.shower.welcome(city) : t.shower.prayers}</p>
            {!onSend && <p>{t.reply.sample}</p>}
            <button type="button" className="gs-link" onClick={change}>
              {t.reply.change}
            </button>
          </div>
        ) : (
          <form onSubmit={send}>
            <label className="gs-field">
              {t.reply.name}
              <input name="name" required pattern=".*\S.*" autoComplete="name" />
            </label>
            <fieldset className="gs-choice">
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
            <label className="gs-field">
              {t.reply.guests}
              <input name="guests" type="number" min="1" max="10" defaultValue="2" inputMode="numeric" />
            </label>
            <button type="submit" className="gs-button" disabled={state === 'sending'}>
              {state === 'sending' ? t.reply.sending : t.reply.send}
            </button>
            {state === 'failed' && <p role="alert">{t.reply.failed}</p>}
          </form>
        )}
      </div>
    </section>
  );
};
