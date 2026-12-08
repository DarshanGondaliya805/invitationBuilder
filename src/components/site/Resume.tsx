'use client';

import Link from 'next/link';
import { useEffect, useSyncExternalStore } from 'react';
import { OWNED_KEY } from './draft';

/** Keeps the owner's private page findable on their own device. */
export const Remember = ({ token }: { token: string }) => {
  useEffect(() => localStorage.setItem(OWNED_KEY, token), [token]);
  return null;
};

const subscribe = () => () => {};

export const Resume = () => {
  const token = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(OWNED_KEY),
    () => null,
  );
  if (!token) return null;
  return (
    <Link className="st-resume" href={`/my/${token}`}>
      My invitation
    </Link>
  );
};
