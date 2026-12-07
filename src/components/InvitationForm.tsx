'use client';

import { useState } from 'react';
import { designs, findDesign } from '@/invitations/designs';
import { occasionOf, type Occasion } from '@/invitations/occasion';
import type { WeddingInvitation } from '@/invitations/types';
import { ceremonies, paintings } from '@/lib/fields';
import { Field, GallerySection, LanguageSection, SendRow, StorySection, VenueSection, local, useSave } from './form-parts';

export const InvitationForm = ({ token, data }: { token?: string; data?: WeddingInvitation }) => {
  const { problem, busy, submit } = useSave(token);
  const [chosen, setChosen] = useState(() => new Set<string>(data?.events.map((e) => e.kind)));
  const [occasion, setOccasion] = useState<Occasion>(data ? occasionOf(data) : 'wedding');
  const [design, setDesign] = useState(findDesign(data?.design).id);

  return (
    <form className="fm-form" onSubmit={submit}>
      <LanguageSection data={data} />
      <section>
        <h2>Design</h2>
        <div className="fm-designs">
          {designs.map((item) => (
            <div key={item.id}>
              <label className="fm-design">
                <input type="radio" name="design" value={item.id} checked={design === item.id} onChange={() => setDesign(item.id)} />
                <img src={item.thumbnail} alt="" />
                <span>{item.name}</span>
                <small>{item.hint}</small>
              </label>
              <a href={`/sample/${item.id}`} target="_blank" rel="noopener">
                See a sample
              </a>
            </div>
          ))}
        </div>
        <label className="fm-field">
          <span>This invitation is for</span>
          <select name="occasion" value={occasion} onChange={(e) => setOccasion(e.target.value as Occasion)}>
            <option value="wedding">A wedding</option>
            <option value="engagement">An engagement</option>
          </select>
        </label>
      </section>

      <section>
        <h2>The couple</h2>
        <Field label="Bride's name" name="brideName" value={data?.bride.name} required maxLength={24} />
        <Field label="Bride's parents" name="brideFamily" value={data?.bride.family} maxLength={120} placeholder="Daughter of Smt. Kavita and Shri Rajesh Sharma" />
        <Field label="Groom's name" name="groomName" value={data?.groom.name} required maxLength={24} />
        <Field label="Groom's parents" name="groomFamily" value={data?.groom.family} maxLength={120} placeholder="Son of Smt. Sunita and Shri Mahesh Mehta" />
        <Field label="Blessing line at the top (you may clear it)" name="blessing" value={data ? (data.blessing ?? '') : '॥ श्री गणेशाय नमः ॥'} maxLength={80} />
        <Field label="Who is inviting" name="hosts" value={data?.hosts} maxLength={80} placeholder="The Sharma and Mehta families" />
      </section>

      <section>
        <h2>Celebrations</h2>
        {ceremonies
          .filter(({ kind }) => !(occasion === 'engagement' && kind === 'wedding'))
          // The main ceremony comes first and cannot be unticked.
          .sort((a, b) => Number(b.kind === occasion) - Number(a.kind === occasion))
          .map(({ kind, name, hint }) => {
          const saved = data?.events.find((e) => e.kind === kind);
          const on = kind === occasion || chosen.has(kind);
          return (
            <fieldset key={kind} className="fm-ceremony">
              <legend>
                <label>
                  <input
                    type="checkbox"
                    name={`${kind}.on`}
                    checked={on}
                    disabled={kind === occasion}
                    onChange={(e) => {
                      const next = new Set(chosen);
                      if (e.target.checked) next.add(kind);
                      else next.delete(kind);
                      setChosen(next);
                    }}
                  />
                  {name}
                </label>
              </legend>
              <div hidden={!on}>
                <Field label="Date and time" name={`${kind}.at`} type="datetime-local" value={local(saved?.startsAt)} required={on} />
                <Field label="Place" name={`${kind}.place`} value={saved?.place} required={on} maxLength={80} />
                <Field label="Dress code (optional)" name={`${kind}.dress`} value={saved?.dressCode} maxLength={60} placeholder={hint} />
              </div>
            </fieldset>
          );
        })}
      </section>

      <VenueSection data={data} />
      <StorySection
        data={data}
        title="Your story"
        paintings={paintings}
        names={findDesign(design).paintings}
        example={{ when: 'Winter 2023', title: '' }}
      />
      <GallerySection data={data} />
      <SendRow problem={problem} busy={busy} />
    </form>
  );
};
