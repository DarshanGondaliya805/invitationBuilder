'use client';

import { useState, useTransition, type FormEvent } from 'react';
import { enterPin } from '@/app/actions';

type PinFormProps = { slug: string; label: string; button: string; busy: string };

export const PinForm = ({ slug, ...words }: PinFormProps) => {
  const [problem, setProblem] = useState('');
  const [sending, startTransition] = useTransition();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    startTransition(async () => {
      const result = await enterPin(slug, form);
      if (result?.problem) setProblem(result.problem);
    });
  };

  return (
    <form onSubmit={submit}>
      <label>
        {words.label}
        <input className="fm-pin" name="pin" inputMode="numeric" autoComplete="off" pattern="\d{6}" maxLength={6} required />
      </label>
      {problem && (
        <p className="fm-problem" role="alert">
          {problem}
        </p>
      )}
      <button type="submit" className="fm-button" disabled={sending}>
        {sending ? words.busy : words.button}
      </button>
    </form>
  );
};
