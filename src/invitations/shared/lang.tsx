'use client';

import { createContext, useContext, type ReactNode } from 'react';
import { copy, type Language } from '../copy';

const LanguageContext = createContext<Language>('en');

export const Speak = ({ language, children }: { language: Language; children: ReactNode }) => (
  <LanguageContext value={language}>{children}</LanguageContext>
);

/** The invitation's language and its words. */
export const useWords = () => {
  const language = useContext(LanguageContext);
  return { language, t: copy[language] };
};
