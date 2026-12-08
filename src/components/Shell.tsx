import Link from 'next/link';
import type { ReactNode } from 'react';
import { BRAND } from '@/lib/brand';
import './shell.css';

type ShellProps = {
  title: string;
  language?: string;
  /** Pages for the customer lead back to the website. Guests' pages do not. */
  home?: boolean;
  children: ReactNode;
};

/** The plain, calm frame around every page that is not the invitation itself. */
export const Shell = ({ title, language, home, children }: ShellProps) => (
  <main className="fm" lang={language}>
    {home && (
      <Link className="fm-home" href="/">
        <img src="/site/logo-wordmark.png" alt={BRAND} width={151} height={60} />
      </Link>
    )}
    <div className="fm-card">
      <h1>{title}</h1>
      {children}
    </div>
  </main>
);
