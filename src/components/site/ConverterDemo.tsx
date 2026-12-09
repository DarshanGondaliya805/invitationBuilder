'use client';

import Link from 'next/link';
import { useState } from 'react';
import { transliterate, type Script } from '@/lib/translit';

const samples = ['Rajesh Patel', 'Kavitaben Mehta', 'Hardik Sharma', 'Sunrise Party Plot, Vesu, Surat'];

/** Lets a visitor try the free English to Gujarati and Hindi converter before they sign up for anything. */
export const ConverterDemo = () => {
  const [text, setText] = useState('Rajesh Patel');
  const [script, setScript] = useState<Script>('gu');

  return (
    <div className="hm-demo">
      <div className="hm-demo-tabs" role="radiogroup" aria-label="Convert to">
        {(['gu', 'hi'] as const).map((id) => (
          <label key={id}>
            <input type="radio" name="demo-script" checked={script === id} onChange={() => setScript(id)} />
            <span lang={id}>{id === 'gu' ? 'ગુજરાતી' : 'हिन्दी'}</span>
          </label>
        ))}
      </div>
      <label className="hm-demo-in">
        <span>Type in English letters</span>
        <input value={text} onChange={(event) => setText(event.target.value)} maxLength={60} placeholder="Rajesh Patel" />
      </label>
      <p className="hm-demo-out" lang={script} aria-live="polite">
        {text.trim() ? transliterate(text, script) : '…'}
      </p>
      <p className="hm-demo-try">
        {samples.map((sample) => (
          <button type="button" key={sample} onClick={() => setText(sample)}>
            {sample}
          </button>
        ))}
      </p>
      <Link className="st-button" href="/pdf/create">
        Use it in my PDF
      </Link>
    </div>
  );
};
