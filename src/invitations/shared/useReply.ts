'use client';

import { useState, type FormEvent } from 'react';

export type SendReply = (reply: { name: string; coming: boolean; guests: number }) => Promise<boolean>;

/** The guest's answer. The form needs fields called name, coming ("yes" or "no") and guests. */
export const useReply = (onSend: SendReply | undefined, onYes: () => void) => {
  const [reply, setReply] = useState<{ name: string; coming: boolean } | null>(null);
  const [state, setState] = useState<'ready' | 'sending' | 'failed'>('ready');

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const coming = form.get('coming') === 'yes';
    const answer = { name: String(form.get('name')).trim(), coming };
    if (onSend) {
      setState('sending');
      const saved = await onSend({ ...answer, guests: Number(form.get('guests')) || 1 }).catch(() => false);
      setState(saved ? 'ready' : 'failed');
      if (!saved) return;
    }
    setReply(answer);
    if (coming) onYes();
  };

  return { reply, state, send, change: () => setReply(null) };
};
