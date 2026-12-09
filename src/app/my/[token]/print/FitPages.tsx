'use client';

import { useEffect } from 'react';
import { fitPages } from '@/lib/fit';

/** The browser preview shrinks long text the same way the PDF printer does. */
export const FitPages = () => {
  useEffect(() => {
    let live = true;
    Promise.all([...document.images].map((image) => image.decode().catch(() => {})))
      .then(() => document.fonts.ready)
      .then(() => live && fitPages());
    return () => {
      live = false;
    };
  }, []);
  return null;
};
