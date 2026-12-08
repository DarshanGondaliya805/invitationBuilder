'use client';

import { useState, useTransition, type FormEvent } from 'react';
import { saveInvitation } from '@/app/actions';
import { findLanguage, languages } from '@/invitations/copy';
import type { Invitation } from '@/invitations/types';
import { GALLERY_PHOTOS, STORY_CHAPTERS } from '@/lib/fields';

/** Shrinks a phone photo before it is sent, so uploading stays quick on mobile data. */
const shrink = async (file: File) => {
  try {
    const picture = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(picture.width, picture.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(picture.width * scale);
    canvas.height = Math.round(picture.height * scale);
    canvas.getContext('2d')!.drawImage(picture, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/jpeg', 0.85));
    return blob ? new File([blob], file.name, { type: 'image/jpeg' }) : file;
  } catch {
    return file; // The server explains what is wrong with it.
  }
};

const shrinkAll = async (form: FormData) => {
  const small = new FormData();
  for (const [name, value] of form.entries()) {
    small.append(name, value instanceof File && value.size > 0 ? await shrink(value) : value);
  }
  return small;
};

type FieldProps = {
  label: string;
  name: string;
  value?: string;
  type?: string;
  required?: boolean;
  maxLength?: number;
  placeholder?: string;
};

export const Field = ({ label, value, ...input }: FieldProps) => (
  <label className="fm-field">
    <span>{label}</span>
    <input {...input} defaultValue={value} />
  </label>
);

export const local = (iso?: string) => iso?.slice(0, 16);

/** Sends the form and remembers what the server says is wrong. */
export const useSave = (token?: string) => {
  const [problem, setProblem] = useState('');
  const [busy, startTransition] = useTransition();

  // Submitting by hand keeps everything typed if the server finds a problem.
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setProblem('');
    startTransition(async () => {
      const result = await saveInvitation(token ?? null, await shrinkAll(form));
      if (result?.problem) setProblem(result.problem);
    });
  };

  return { problem, busy, submit };
};

export const LanguageSection = ({ data }: { data?: Invitation }) => (
  <section>
    <h2>Language</h2>
    <div className="fm-languages">
      {languages.map(({ id, label }) => (
        <label key={id}>
          <input type="radio" name="language" value={id} defaultChecked={findLanguage(data?.language) === id} />
          <span lang={id}>{label}</span>
        </label>
      ))}
    </div>
    <p className="fm-help">
      The invitation’s own words use this language. Type names and your own words in the same language.
    </p>
  </section>
);

type ListProps = { label: string; name: string; value?: string[]; placeholder?: string };

const List = ({ label, name, value, placeholder }: ListProps) => (
  <label className="fm-field">
    <span>{label}</span>
    <textarea name={name} rows={3} maxLength={800} defaultValue={value?.join('\n')} placeholder={placeholder} />
  </label>
);

/** What a family prints on a kankotri. A birthday only asks for phone numbers. */
export const CardSection = ({ data, party = false }: { data?: Invitation; party?: boolean }) => {
  const card = data?.card;
  return (
    <section>
      <h2>{party ? 'Contact details' : 'Kankotri details'}</h2>
      <p className="fm-help">
        All optional. Whatever you fill in is printed on the PDF and shown in the invitation. Write in the language you
        chose above.
      </p>
      {!party && (
        <>
          <Field label="Family goddess or god (કુળદેવી)" name="card.deity" value={card?.deity} maxLength={60} placeholder="અંબે માતાજી" />
          <Field label="Tithi and Vikram Samvat (તિથિ)" name="card.tithi" value={card?.tithi} maxLength={120} placeholder="વિ.સં. ૨૦૮૩, મહા સુદ પાંચમ, શુક્રવાર" />
          <List label="Inviters (નિમંત્રક), one on each line" name="card.inviters" value={card?.inviters} placeholder={'શ્રી રમેશભાઈ પટેલ\nશ્રીમતી કવિતાબેન પટેલ'} />
          <List label="Awaiting the guests (દર્શનાભિલાષી), one on each line" name="card.welcomers" value={card?.welcomers} />
          <List label="Children of the family (ટહુકો), one on each line" name="card.children" value={card?.children} placeholder={'આરવ\nદિયા'} />
          <Field label="The children's line (leave empty for the usual one)" name="card.tahuko" value={card?.tahuko} maxLength={120} placeholder="મારા કાકાના લગ્નમાં જરૂર જરૂર આવજો!" />
          <List label="In loving memory (પુણ્ય સ્મરણ), one on each line" name="card.memory" value={card?.memory} />
        </>
      )}
      <List label="Phone numbers for guests, one on each line" name="card.contacts" value={card?.contacts} placeholder="Rameshbhai - 98765 43210" />
      <label className="fm-tick">
        <input type="checkbox" name="card.noGifts" defaultChecked={card?.noGifts} />
        Ask guests for blessings only, no gifts
      </label>
    </section>
  );
};

export const VenueSection = ({ data }: { data?: Invitation }) => (
  <section>
    <h2>Venue</h2>
    <Field label="Venue name" name="venueName" value={data?.venue.name} required maxLength={80} />
    <Field label="Full address (used for directions)" name="venueAddress" value={data?.venue.address} required maxLength={160} />
    <Field label="City" name="city" value={data?.city} required maxLength={40} />
    <Field label="Ask guests to reply by (optional)" name="rsvpBy" type="date" value={data?.rsvpBy.slice(0, 10)} />
  </section>
);

type StoryProps = {
  data?: Invitation;
  title: string;
  /** The design's built-in paintings, and what to call them. */
  paintings: string[];
  names: string[];
  example: { when: string; title: string };
};

export const StorySection = ({ data, title, paintings, names, example }: StoryProps) => (
  <section>
    <h2>{title}</h2>
    <p className="fm-help">Up to {STORY_CHAPTERS} moments. Leave one empty to skip it.</p>
    {Array.from({ length: STORY_CHAPTERS }, (_, i) => {
      const chapter = data?.story[i];
      const image = chapter ? (chapter.image ?? '') : data ? '' : paintings[i];
      const ownPhoto = image.startsWith('/photos/');
      return (
        <details key={i} open={i === 0 || Boolean(chapter)}>
          <summary>Moment {i + 1}</summary>
          <Field label="When" name={`story.${i}.when`} value={chapter?.when} maxLength={30} placeholder={example.when} />
          <Field label="Title" name={`story.${i}.title`} value={chapter?.title} maxLength={60} placeholder={example.title} />
          <label className="fm-field">
            <span>What happened</span>
            <textarea name={`story.${i}.text`} rows={3} maxLength={220} defaultValue={chapter?.text} />
          </label>
          <label className="fm-field">
            <span>Your photo of this moment</span>
            <input type="file" name={`story.${i}.photo`} accept="image/*" />
          </label>
          <label className="fm-field">
            <span>If you add no new photo, show</span>
            <select name={`story.${i}.image`} defaultValue={image}>
              {ownPhoto && <option value={image}>The photo you added</option>}
              {paintings.map((src, number) => (
                <option key={src} value={src}>
                  Painting: {names[number]}
                </option>
              ))}
              <option value="">No picture</option>
            </select>
          </label>
        </details>
      );
    })}
  </section>
);

export const GallerySection = ({ data }: { data?: Invitation }) => (
  <section>
    <h2>Photo gallery</h2>
    <p className="fm-help">Optional, up to {GALLERY_PHOTOS} photos. Untick a photo to remove it.</p>
    <div className="fm-thumbs">
      {data?.photos.map((photo) => (
        <label key={photo.src}>
          <img src={photo.src} alt="Your gallery photo" />
          <input type="checkbox" name="keptPhoto" value={photo.src} defaultChecked />
        </label>
      ))}
    </div>
    <label className="fm-field">
      <span>Add photos</span>
      <input type="file" name="gallery" accept="image/*" multiple />
    </label>
  </section>
);

export const SendRow = ({ problem, busy }: { problem: string; busy: boolean }) => (
  <>
    {problem && (
      <p className="fm-problem" role="alert">
        {problem}
      </p>
    )}
    <button type="submit" className="fm-button" disabled={busy}>
      {busy ? 'Making your invitation' : 'See my invitation'}
    </button>
  </>
);
