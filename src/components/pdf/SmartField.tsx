'use client';

import { createContext, useContext, useEffect, useId, useRef, useState } from 'react';
import type { Language } from '@/invitations/copy';
import type { Suggestion } from '@/lib/suggest';
import { hasLatin, transliterate } from '@/lib/translit';

/** The language the card is written in. Fields read it to offer the right ideas and the right converter. */
export const CardLanguage = createContext<Language>('en');

const CONVERT_ALL = 'pdf:convert-all';

/** Asks every text box on the page to convert itself. */
export const convertEverything = () => window.dispatchEvent(new Event(CONVERT_ALL));

const scriptNames = { gu: 'Gujarati', hi: 'Hindi' } as const;

type SmartFieldProps = {
  label: string;
  name: string;
  value?: string;
  /** What to write here, in plain words. */
  hint?: string;
  placeholder?: string;
  suggestions?: Suggestion[];
  type?: string;
  /** Several lines, one for each person or number. */
  lines?: boolean;
  required?: boolean;
  maxLength?: number;
  /** Date and phone fields have nothing to convert. */
  plain?: boolean;
};

export const SmartField = ({
  label,
  name,
  value = '',
  hint,
  placeholder,
  suggestions,
  type = 'text',
  lines,
  required,
  maxLength,
  plain,
}: SmartFieldProps) => {
  const language = useContext(CardLanguage);
  const id = useId();
  const [text, setText] = useState(value);
  const [before, setBefore] = useState<string | null>(null);
  const latest = useRef(text);
  latest.current = text;

  const script = language === 'en' ? null : language;

  const convert = () => {
    if (!script || !hasLatin(latest.current)) return;
    setBefore(latest.current);
    setText(transliterate(latest.current, script));
  };

  const convertRef = useRef(convert);
  convertRef.current = convert;
  useEffect(() => {
    if (plain) return;
    const run = () => convertRef.current();
    window.addEventListener(CONVERT_ALL, run);
    return () => window.removeEventListener(CONVERT_ALL, run);
  }, [plain]);

  const use = (idea: Suggestion) => {
    setBefore(null);
    setText(lines && text ? `${text}\n${idea[language]}` : idea[language]);
  };

  const shared = {
    id,
    name,
    value: text,
    required,
    maxLength,
    placeholder,
    lang: language,
    onChange: (event: { target: { value: string } }) => {
      setBefore(null);
      setText(event.target.value);
    },
  };

  return (
    <div className="fm-field fm-smart">
      <label htmlFor={id}>{label}</label>
      {lines ? <textarea rows={3} {...shared} /> : <input type={type} {...shared} />}
      {hint && <small className="fm-hint">{hint}</small>}
      {suggestions && (
        <span className="fm-ideas">
          {suggestions.map((idea) => (
            <button type="button" key={idea.en} onClick={() => use(idea)}>
              {idea[language]}
            </button>
          ))}
        </span>
      )}
      {!plain && script && (
        <span className="fm-convert">
          {before === null && hasLatin(text) && (
            <button type="button" onClick={convert}>
              Change to {scriptNames[script]}
            </button>
          )}
          {before !== null && (
            <>
              <span>Check the spelling. You can type over it.</span>
              <button
                type="button"
                onClick={() => {
                  setText(before);
                  setBefore(null);
                }}
              >
                Undo
              </button>
            </>
          )}
        </span>
      )}
    </div>
  );
};
