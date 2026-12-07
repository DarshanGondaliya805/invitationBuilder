'use client';

import { shortDate } from '../format';
import { useReply, type SendReply } from '../shared/useReply';
import { useWords } from '../shared/lang';
import { Words } from '../shared/Words';
import { Edge } from '../shared/Edge';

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
    <>
    <Edge shape="wave" fill="var(--blush)" trim="#d99aab" />
    <section className="fg-section fg-reply">
      <Words className="fg-title" text={t.wed.join} />
      <p>{t.reply.by(shortDate(replyBy, language))}</p>
      <div className="fg-note-card">
        {reply ? (
          <div role="status">
            <h3>{t.reply.thanks(reply.name)}</h3>
            <p>{reply.coming ? t.wed.seeYou(city) : t.wed.missYou}</p>
            {!onSend && <p>{t.reply.sample}</p>}
            <button type="button" className="fg-link" onClick={change}>
              {t.reply.change}
            </button>
          </div>
        ) : (
          <form onSubmit={send}>
            <label className="fg-field">
              {t.reply.name}
              <input name="name" required pattern=".*\S.*" autoComplete="name" />
            </label>
            <fieldset className="fg-choice">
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
            <label className="fg-field">
              {t.reply.guests}
              <input name="guests" type="number" min="1" max="10" defaultValue="2" inputMode="numeric" />
            </label>
            <button type="submit" className="fg-button" disabled={state === 'sending'}>
              {state === 'sending' ? t.reply.sending : t.reply.send}
            </button>
            {state === 'failed' && <p role="alert">{t.reply.failed}</p>}
          </form>
        )}
      </div>
    </section>
    </>
  );
};
