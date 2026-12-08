'use client';

import type { BirthdayInvitation } from '@/invitations/types';
import { OLDEST_CHILD, birthdayPaintingNames, birthdayPaintings } from '@/lib/fields';
import { Field, GallerySection, LanguageSection, SendRow, StorySection, VenueSection, local, useSave, CardSection } from './form-parts';

export const BirthdayForm = ({ token, data }: { token?: string; data?: BirthdayInvitation }) => {
  const { problem, busy, submit } = useSave(token);

  return (
    <form className="fm-form" onSubmit={submit}>
      <input type="hidden" name="occasion" value="birthday" />
      <LanguageSection data={data} />
      <section>
        <h2>The birthday child</h2>
        <Field label="Child's name" name="childName" value={data?.child} required maxLength={24} />
        <label className="fm-field">
          <span>Turning</span>
          <select name="age" defaultValue={data?.age ?? 1}>
            {Array.from({ length: OLDEST_CHILD }, (_, i) => (
              <option key={i} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>
        </label>
        <Field label="Who is inviting" name="hosts" value={data?.hosts} maxLength={80} placeholder="Priya and Rahul Patel" />
      </section>

      <section>
        <h2>The party</h2>
        <Field label="Date and time" name="partyAt" type="datetime-local" value={local(data?.startsAt)} required />
        <Field label="Dress code or theme (optional)" name="dressCode" value={data?.dressCode} maxLength={60} placeholder="Bright colours" />
      </section>

      <VenueSection data={data} />
      <CardSection data={data} party />
      <StorySection
        data={data}
        title="Growing up"
        paintings={birthdayPaintings}
        names={birthdayPaintingNames}
        example={{ when: '6 months', title: 'First smile' }}
      />
      <GallerySection data={data} />
      <SendRow problem={problem} busy={busy} />
    </form>
  );
};
