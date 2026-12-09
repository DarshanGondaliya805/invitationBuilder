'use client';

import { useState } from 'react';
import { local, useSave } from '../form-parts';
import { CardLanguage, SmartField, convertEverything } from './SmartField';
import { findCategory, templatesOf, type CardCategoryId, type CardTemplateId } from '@/invitations/cards';
import { languages, type Language } from '@/invitations/copy';
import type { OccasionCard } from '@/invitations/types';
import { CARD_PLAN } from '@/lib/plans';

const nativeNames = { en: 'English', gu: 'ગુજરાતી', hi: 'हिन्दी' } as const;

type CardFormProps = {
  token?: string;
  data?: OccasionCard;
  category: CardCategoryId;
  template?: CardTemplateId;
};

export const CardForm = ({ token, data, category: categoryId, template: picked }: CardFormProps) => {
  const { problem, busy, submit } = useSave(token);
  const category = findCategory(categoryId)!;
  const choices = templatesOf(categoryId);
  const [language, setLanguage] = useState<Language>(data?.language ?? 'en');
  const [template, setTemplate] = useState<CardTemplateId>(data?.template ?? picked ?? choices[0].id);
  const [second, setSecond] = useState(data?.page2 ?? false);
  const script = language === 'en' ? null : language;

  return (
    <CardLanguage.Provider value={language}>
      <form className="fm-form pf-form" onSubmit={submit}>
        <input type="hidden" name="occasion" value="card" />

        <section>
          <h2>1. Pick a design</h2>
          <div className="pf-templates">
            {choices.map((item) => (
              <label key={item.id} className="pf-template">
                <input type="radio" name="template" value={item.id} checked={template === item.id} onChange={() => setTemplate(item.id)} />
                <img src={`/site/cards/${item.id}.jpg`} alt="" width={160} height={226} />
                <span>{item.name}</span>
                <small>{item.hint}</small>
              </label>
            ))}
          </div>
        </section>

        <section>
          <h2>2. Language</h2>
          <div className="fm-languages">
            {languages.map(({ id }) => (
              <label key={id}>
                <input type="radio" name="language" value={id} checked={language === id} onChange={() => setLanguage(id)} />
                <span lang={id}>{nativeNames[id]}</span>
              </label>
            ))}
          </div>
          {script ? (
            <div className="pf-convert">
              <p>
                Type in English letters. We change it to {script === 'gu' ? 'Gujarati' : 'Hindi'} for you. It is free.
              </p>
              <button type="button" className="fm-button is-light" onClick={convertEverything}>
                Change everything I typed to {script === 'gu' ? 'Gujarati' : 'Hindi'}
              </button>
              <small>Please read each line once and fix any spelling you do not like.</small>
            </div>
          ) : (
            <p className="fm-help">The card is written in English. Choose Gujarati or Hindi to get the free converter.</p>
          )}
        </section>

        <section>
          <h2>3. The details</h2>
          <SmartField label={category.nameLabel} name="title" value={data?.title} required maxLength={50} placeholder={category.namePlaceholder} hint={category.nameHint} />
          <SmartField label={category.detailLabel} name="detail" value={data?.detail} maxLength={60} placeholder={category.detailPlaceholder} />
          <SmartField label="A short message (optional)" name="message" value={data?.message} maxLength={160} placeholder="Your presence will make it special" lines />
          {category.special && (
            <SmartField label={`${category.special.label.en} (optional)`} name={category.special.field} value={data?.special} maxLength={60} placeholder={category.special.placeholder} />
          )}
          <SmartField label="Date and time" name="startsAt" type="datetime-local" value={local(data?.startsAt)} required plain />
          <SmartField label="Dress code (optional)" name="dressCode" value={data?.dressCode} maxLength={60} placeholder="Traditional" />
          <SmartField label="Who is inviting" name="hosts" value={data?.hosts} maxLength={80} placeholder={category.hostsPlaceholder} />
        </section>

        <section>
          <h2>4. Venue</h2>
          <SmartField label="Venue name" name="venueName" value={data?.venue.name} required maxLength={80} placeholder="Sunrise Party Plot" />
          <SmartField label="Full address (used for the map code)" name="venueAddress" value={data?.venue.address} required maxLength={160} hint="Add the area and the city so the map finds it." />
          <SmartField label="City" name="city" value={data?.city} required maxLength={40} placeholder="Surat" />
          <SmartField label="Phone numbers for guests (optional)" name="contacts" value={data?.contacts.join('\n')} lines plain placeholder="Rameshbhai - 98765 43210" hint="Name and number, one on each line." />
          <SmartField label="Please reply by (optional)" name="rsvpBy" type="date" value={data?.rsvpBy.slice(0, 10)} plain />
        </section>

        <section>
          <h2>5. A second page (optional)</h2>
          <label className="fm-tick">
            <input type="checkbox" name="page2" checked={second} onChange={(event) => setSecond(event.target.checked)} />
            Add a second page with the programme and a map code
          </label>
          <div hidden={!second}>
            <SmartField label="Programme, one line for each" name="schedule" value={data?.schedule.join('\n')} lines placeholder={category.schedule.join('\n')} hint="Start each line with the time, then a colon. Example: 5:00 pm: Cake cutting" />
          </div>
        </section>

        {problem && (
          <p className="fm-problem" role="alert">
            {problem}
          </p>
        )}
        <button type="submit" className="fm-button" disabled={busy}>
          {busy ? 'Making your card' : 'See my card preview'}
        </button>
        <p className="fm-help">You see every page first. You pay ₹{CARD_PLAN.price} only when you like it.</p>
      </form>
    </CardLanguage.Provider>
  );
};
