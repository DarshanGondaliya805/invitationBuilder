'use client';

import type { BabyShowerInvitation } from '@/invitations/types';
import { showerNames, showerPaintingNames, showerPaintings } from '@/lib/fields';
import { Field, GallerySection, LanguageSection, SendRow, StorySection, VenueSection, local, useSave, CardSection } from './form-parts';

export const BabyShowerForm = ({ token, data }: { token?: string; data?: BabyShowerInvitation }) => {
  const { problem, busy, submit } = useSave(token);

  return (
    <form className="fm-form" onSubmit={submit}>
      <input type="hidden" name="occasion" value="babyshower" />
      <LanguageSection data={data} />
      <section>
        <h2>The parents-to-be</h2>
        <Field label="Mother-to-be's name" name="motherName" value={data?.mother} required maxLength={24} />
        <Field label="Father-to-be's name (optional)" name="fatherName" value={data?.father} maxLength={24} />
        <Field label="Who is inviting" name="hosts" value={data?.hosts} maxLength={80} placeholder="The Shah and Desai families" />
        <Field label="Blessing line at the top (you may clear it)" name="blessing" value={data ? (data.blessing ?? '') : '॥ श्री गणेशाय नमः ॥'} maxLength={80} />
      </section>

      <section>
        <h2>The ceremony</h2>
        <label className="fm-field">
          <span>Call it</span>
          <select name="ceremony" defaultValue={data?.ceremony}>
            {showerNames.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <Field label="Date and time" name="ceremonyAt" type="datetime-local" value={local(data?.startsAt)} required />
        <Field label="Dress code (optional)" name="dressCode" value={data?.dressCode} maxLength={60} placeholder="Shades of green" />
      </section>

      <VenueSection data={data} />
      <CardSection data={data} />
      <StorySection
        data={data}
        title="Your story"
        paintings={showerPaintings}
        names={showerPaintingNames}
        example={{ when: 'The first month', title: 'The happy news' }}
      />
      <GallerySection data={data} />
      <SendRow problem={problem} busy={busy} />
    </form>
  );
};
