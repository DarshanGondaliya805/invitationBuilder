import type { ReactNode } from 'react';
import './shell.css';

/** The plain, calm frame around every page that is not the invitation itself. */
export const Shell = ({ title, language, children }: { title: string; language?: string; children: ReactNode }) => (
  <main className="fm" lang={language}>
    <div className="fm-card">
      <h1>{title}</h1>
      {children}
    </div>
  </main>
);
