'use client';

import { useState } from 'react';
import { GallerySection, local, useSave } from '../form-parts';
import { CardLanguage, SmartField, convertEverything } from './SmartField';
import { languages, type Language } from '@/invitations/copy';
import { findTemplate, inks, templates } from '@/invitations/kankotri';
import { occasionOf, type Occasion } from '@/invitations/occasion';
import type { KankotriTheme, WeddingInvitation } from '@/invitations/types';
import { ceremonies } from '@/lib/fields';
import { PDF_PLAN, PHOTO_PLAN } from '@/lib/plans';
import { suggestions } from '@/lib/suggest';

type PdfFormProps = {
  token?: string;
  data?: WeddingInvitation;
  /** The template chosen on the PDF page. */
  template?: KankotriTheme;
  /** The photo edition adds the couple's own pictures. */
  edition?: 'photo';
};

const nativeNames = { en: 'English', gu: 'ગુજરાતી', hi: 'हिन्दी' } as const;

export const PdfForm = ({ token, data, template: picked, edition: asked }: PdfFormProps) => {
  const { problem, busy, submit } = useSave(token);
  const [language, setLanguage] = useState<Language>(data?.language ?? 'gu');
  const [template, setTemplate] = useState<KankotriTheme>(data?.pdf?.template ?? findTemplate(picked).id);
  const [occasion, setOccasion] = useState<Occasion>(data ? occasionOf(data) : 'wedding');
  const [chosen, setChosen] = useState(() => new Set<string>(data?.events.map((event) => event.kind)));
  const options = data?.pdf;
  const photoEdition = (options?.edition ?? asked) === 'photo';
  const price = photoEdition ? PHOTO_PLAN.price : PDF_PLAN.price;
  const card = data?.card;
  const script = language === 'en' ? null : language;
  // An engagement card needs far less: no grandparents, mosal, children's line or long ceremony list.
  const wedding = occasion === 'wedding';

  return (
    <CardLanguage.Provider value={language}>
      <form className="fm-form pf-form" onSubmit={submit}>
        <input type="hidden" name="product" value="pdf" />
        {photoEdition && <input type="hidden" name="edition" value="photo" />}

        <section>
          <h2>1. Pick a painted card</h2>
          <div className="pf-templates">
            {templates.map((item) => (
              <label key={item.id} className="pf-template">
                <input type="radio" name="template" value={item.id} checked={template === item.id} onChange={() => setTemplate(item.id)} />
                <img src={`/art/kankotri/${item.id}-cover.webp`} alt="" width={160} height={240} />
                <span>{item.name}</span>
                <small>{item.hint}</small>
              </label>
            ))}
          </div>
          <fieldset className="pf-inks">
            <legend>Colour of the big words</legend>
            {inks.map((ink) => (
              <label key={ink.id} title={ink.name}>
                <input type="radio" name="ink" value={ink.id} defaultChecked={(options?.ink ?? 'auto') === ink.id} />
                <i style={ink.colour ? { background: ink.colour } : undefined} className={ink.colour ? '' : 'is-auto'} />
                <span>{ink.name}</span>
              </label>
            ))}
          </fieldset>
          <fieldset className="pf-pages">
            <legend>Pages to print</legend>
            <label>
              <input type="checkbox" name="pages.programme" defaultChecked={options?.pages.programme ?? true} />
              Programme page with a picture for each ceremony
            </label>
            <label>
              <input type="checkbox" name="pages.family" defaultChecked={options?.pages.family ?? true} />
              Family page: inviters, children, phone numbers
            </label>
            <label>
              <input type="checkbox" name="pages.photos" defaultChecked={options?.pages.photos ?? true} />
              Photo page, if you add photos
            </label>
            <small>The front page, the invitation letter and the venue page are always included.</small>
          </fieldset>
        </section>

        {photoEdition && <PhotoSection data={data} />}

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
                Type in English letters, like <b>Rajesh Patel</b>. We change it to {script === 'gu' ? 'Gujarati' : 'Hindi'} for you. It is free.
              </p>
              <button type="button" className="fm-button is-light" onClick={convertEverything}>
                Change everything I typed to {script === 'gu' ? 'Gujarati' : 'Hindi'}
              </button>
              <small>Names and places are good. Please read each line once and fix any spelling you do not like.</small>
            </div>
          ) : (
            <p className="fm-help">The card is written in English. Choose Gujarati or Hindi to get the free converter.</p>
          )}
        </section>

        <section>
          <h2>3. The couple</h2>
          <label className="fm-field">
            <span>This card is for</span>
            <select name="occasion" value={occasion} onChange={(event) => setOccasion(event.target.value as Occasion)}>
              <option value="wedding">A wedding (લગ્ન)</option>
              <option value="engagement">An engagement (સગાઈ)</option>
            </select>
          </label>
          <label className="fm-field">
            <span>Whose family is inviting?</span>
            <select name="from" defaultValue={data ? (data.from ?? 'bride') : 'groom'}>
              <option value="groom">The groom’s family (વર પક્ષ)</option>
              <option value="bride">The bride’s family (કન્યા પક્ષ)</option>
            </select>
            <small className="fm-hint">The inviting family’s child is named first, as on a real kankotri.</small>
          </label>
          <SmartField label="Bride’s name" name="brideName" value={data?.bride.name} required maxLength={24} placeholder="Meera" />
          <SmartField label="Bride’s parents" name="brideFamily" value={data?.bride.family} maxLength={120} placeholder="Daughter of Smt. Kavita and Shri Rajesh Sharma" hint="Write both parents, mother first or father first, the way your family writes it." />
          {wedding && <SmartField label="Bride’s grandparents (optional)" name="brideGrandparents" value={data?.bride.grandparents} maxLength={120} hint="Example: Late Shri Ramanbhai and Smt. Shantaben" />}
          {wedding && <SmartField label="Bride’s village or home address (optional)" name="brideHome" value={data?.bride.home} maxLength={100} hint="Village, taluka and district, or your house address." />}
          {wedding && <SmartField label="Bride’s mosal, the mother’s family (optional)" name="brideMosal" value={data?.bride.mosal} maxLength={120} hint="The family of the mother’s side, for example Mama’s name and village." />}
          <SmartField label="Groom’s name" name="groomName" value={data?.groom.name} required maxLength={24} placeholder="Hardik" />
          <SmartField label="Groom’s parents" name="groomFamily" value={data?.groom.family} maxLength={120} placeholder="Son of Smt. Sunita and Shri Mahesh Mehta" />
          {wedding && <SmartField label="Groom’s grandparents (optional)" name="groomGrandparents" value={data?.groom.grandparents} maxLength={120} />}
          {wedding && <SmartField label="Groom’s village or home address (optional)" name="groomHome" value={data?.groom.home} maxLength={100} />}
          {wedding && <SmartField label="Groom’s mosal, the mother’s family (optional)" name="groomMosal" value={data?.groom.mosal} maxLength={120} />}
        </section>

        <section>
          <h2>4. Blessing and date</h2>
          <SmartField label="Blessing line at the top" name="blessing" value={data ? (data.blessing ?? '') : '॥ श्री गणेशाय नमः ॥'} maxLength={80} plain suggestions={suggestions.blessing} hint="Shown with Ganesha on the front. You may clear it." />
          <SmartField label="Family goddess or god (કુળદેવી)" name="card.deity" value={card?.deity} maxLength={60} suggestions={suggestions.deity} hint="Tap one, or type your own." />
          <SmartField label="Tithi and Vikram Samvat (તિથિ)" name="card.tithi" value={card?.tithi} maxLength={120} suggestions={suggestions.tithi} hint="Ask your pandit for the exact tithi. Tap the example, then change it." />
          <SmartField label="Who is inviting (shown on the front)" name="hosts" value={data?.hosts} maxLength={80} placeholder="The Sharma and Mehta families" hint="Leave empty and we write it from the two family names." />
        </section>

        <section>
          <h2>{wedding ? '5. Celebrations' : '5. The engagement'}</h2>
          <p className="fm-help">
            {wedding
              ? 'Add each function: mandap muhurat, mehndi, garba, jaan, reception. Each gets its own painted picture on the programme page.'
              : 'Give the date, time and place of the engagement. You can add a dinner too.'}
          </p>
          {ceremonies
            .filter(({ kind }) => wedding || kind === 'engagement' || kind === 'dinner')
            .filter(({ kind }) => !(occasion === 'engagement' && kind === 'wedding'))
            .sort((a, b) => Number(b.kind === occasion) - Number(a.kind === occasion))
            .map(({ kind, name, hint }) => {
              const saved = data?.events.find((event) => event.kind === kind);
              const main = kind === occasion;
              const on = main || chosen.has(kind);
              return (
                <fieldset key={kind} className="fm-ceremony">
                  <legend>
                    <label>
                      <input
                        type="checkbox"
                        name={`${kind}.on`}
                        checked={on}
                        disabled={main}
                        onChange={(event) => {
                          const next = new Set(chosen);
                          if (event.target.checked) next.add(kind);
                          else next.delete(kind);
                          setChosen(next);
                        }}
                      />
                      {name}
                    </label>
                  </legend>
                  <div hidden={!on}>
                    <SmartField label="Date and time" name={`${kind}.at`} type="datetime-local" value={local(saved?.startsAt)} required={on} plain />
                    <SmartField label="Place" name={`${kind}.place`} value={saved?.place} required={on} maxLength={80} />
                    <SmartField label="Dress code (optional)" name={`${kind}.dress`} value={saved?.dressCode} maxLength={60} placeholder={hint} suggestions={suggestions.dress} />
                  </div>
                </fieldset>
              );
            })}
        </section>

        <section>
          <h2>6. Venue</h2>
          <SmartField label="Venue name" name="venueName" value={data?.venue.name} required maxLength={80} placeholder="Sunrise Party Plot" />
          <SmartField label="Full address (used for the map code)" name="venueAddress" value={data?.venue.address} required maxLength={160} hint="Add the area and the city so the map finds it." />
          <SmartField label="City" name="city" value={data?.city} required maxLength={40} placeholder="Surat" />
          <SmartField label="Please reply by (optional)" name="rsvpBy" type="date" value={data?.rsvpBy.slice(0, 10)} plain />
        </section>

        <section>
          <h2>7. Family lines</h2>
          <p className="fm-help">All optional. Only the lines you fill in are printed. Put one name on each line.{!wedding && ' Switch to Wedding above for more family lines.'}</p>
          <SmartField label="Inviters (નિમંત્રક)" name="card.inviters" value={card?.inviters?.join('\n')} lines placeholder={'Shri Rameshbhai Patel\nSmt. Kavitaben Patel'} hint="The elders who send the invitation." />
          {wedding && <SmartField label="Awaiting the guests (દર્શનાભિલાષી)" name="card.welcomers" value={card?.welcomers?.join('\n')} lines suggestions={suggestions.welcomers} hint="Relatives who will welcome the guests." />}
          {wedding && <SmartField label="Children of the family (ટહુકો)" name="card.children" value={card?.children?.join('\n')} lines placeholder={'Aarav\nDiya'} hint="Their names are printed under the tahuko line." />}
          {wedding && <SmartField label="The children’s line (leave empty for the usual one)" name="card.tahuko" value={card?.tahuko} maxLength={120} suggestions={suggestions.tahuko} />}
          {wedding && <SmartField label="In loving memory (પુણ્ય સ્મરણ)" name="card.memory" value={card?.memory?.join('\n')} lines hint="Names of family members who are no longer with us." />}
          <SmartField label="Phone numbers for guests" name="card.contacts" value={card?.contacts?.join('\n')} lines plain placeholder="Rameshbhai - 98765 43210" hint="Name and number, one on each line." />
          <label className="fm-tick">
            <input type="checkbox" name="card.noGifts" defaultChecked={card?.noGifts} />
            Ask guests for blessings only, no gifts
          </label>
        </section>

        <GallerySection data={data} />

        {problem && (
          <p className="fm-problem" role="alert">
            {problem}
          </p>
        )}
        <button type="submit" className="fm-button" disabled={busy}>
          {busy ? 'Making your PDF' : 'See my PDF preview'}
        </button>
        <p className="fm-help">You see every page first. You pay ₹{price} only when you like it.</p>
      </form>
    </CardLanguage.Provider>
  );
};

const spots = [
  { who: 'couple', title: 'Couple photo', hint: 'One photo of both of you. Best when it is a vertical photo.' },
  { who: 'bride', title: 'Bride’s photo', hint: 'A clear photo of her face and shoulders.' },
  { who: 'groom', title: 'Groom’s photo', hint: 'A clear photo of his face and shoulders.' },
] as const;

const shapes = [
  { id: 'arch', name: 'Arch', hint: 'Like a palace window' },
  { id: 'round', name: 'Round', hint: 'A soft circle' },
  { id: 'soft', name: 'Rounded square', hint: 'Simple and neat' },
] as const;

/** The extra step of the photo edition: the couple's own pictures and the frame they sit in. */
const PhotoSection = ({ data }: { data?: WeddingInvitation }) => {
  const saved = data?.pdf?.photos;
  return (
    <section className="pf-photos">
      <h2>Your photos</h2>
      <p className="fm-help">
        Add a couple photo, or one photo each for the bride and groom, or all three. They get their own page, cut to the frame you choose.
        Photos that are not blurry and not too dark look best.
      </p>
      <div className="pf-spots">
        {spots.map(({ who, title, hint }) => (
          <div key={who} className="pf-spot">
            <h3>{title}</h3>
            {saved?.[who] && (
              <label className="pf-keep">
                <img src={saved[who]} alt={title} />
                <input type="checkbox" name={`keep.${who}`} defaultChecked />
                <span>Keep this photo</span>
              </label>
            )}
            <input type="file" name={`photo.${who}`} accept="image/*" aria-label={title} />
            <small>{hint}</small>
          </div>
        ))}
      </div>
      <fieldset className="pf-shapes">
        <legend>Shape of the photos</legend>
        {shapes.map(({ id, name, hint }) => (
          <label key={id}>
            <input type="radio" name="shape" value={id} defaultChecked={(data?.pdf?.shape ?? 'arch') === id} />
            <i className={`pf-shape-${id}`} />
            <span>{name}</span>
            <small>{hint}</small>
          </label>
        ))}
      </fieldset>
      <label className="fm-tick">
        <input type="checkbox" name="ganesh" defaultChecked={data?.pdf?.ganesh ?? true} />
        Show Ganesha on the front page
      </label>
    </section>
  );
};
