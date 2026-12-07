'use client';

import { shortDate } from '../format';
import { useReply, type SendReply } from '../shared/useReply';
import { useWords } from '../shared/lang';
import { Words } from '../shared/Words';
import { Edge } from '../shared/Edge';

type ReplyProps = {
  child: string;
  replyBy: string;
  onYes: () => void;
  onSend?: SendReply;
};

export const Reply = ({ child, replyBy, onYes, onSend }: ReplyProps) => {
  const { t, language } = useWords();
  const { reply, state, send, change } = useReply(onSend, onYes);

  return (
    <>
    <Edge shape="scallop" fill="var(--sky)" />
    <section className="bp-section bp-reply">
      <Words className="bp-title" text={t.party.coming} />
      <p>{t.reply.by(shortDate(replyBy, language))}</p>
      <div className="bp-note">
        {reply ? (
          <div role="status">
            <h3>{t.reply.thanks(reply.name)}</h3>
            <p>{reply.coming ? t.party.cantWait(child) : t.party.hug(child)}</p>
            {!onSend && <p>{t.reply.sample}</p>}
            <button type="button" className="bp-link" onClick={change}>
              {t.reply.change}
            </button>
          </div>
        ) : (
          <form onSubmit={send}>
            <label className="bp-field">
              {t.reply.name}
              <input name="name" required pattern=".*\S.*" autoComplete="name" />
            </label>
            <fieldset className="bp-choice">
              <legend>{t.reply.answer}</legend>
              <label>
                <input type="radio" name="coming" value="yes" defaultChecked />
                <span>{t.party.yes}</span>
              </label>
              <label>
                <input type="radio" name="coming" value="no" />
                <span>{t.party.no}</span>
              </label>
            </fieldset>
            <label className="bp-field">
              {t.party.guests}
              <input name="guests" type="number" min="1" max="10" defaultValue="2" inputMode="numeric" />
            </label>
            <button type="submit" className="bp-button" disabled={state === 'sending'}>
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
