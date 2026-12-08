import { notFound } from 'next/navigation';
import { hostsFirst } from '@/invitations/kankotri';
import { isBabyShower, isBirthday } from '@/invitations/types';
import { applyPlan, planOf } from '@/lib/plans';
import { findByToken, isExpired } from '@/lib/store';
import { BirthdayPages } from './BirthdayPages';
import { Kankotri } from './Kankotri';
import { ShowerPages } from './ShowerPages';
import './print.css';
import './kankotri.css';

export const metadata = { title: 'Invitation PDF', robots: { index: false } };

type PrintProps = {
  params: Promise<{ token: string }>;
  /** The public address of the site, for the link and QR code. */
  searchParams: Promise<{ site?: string }>;
};

/** The still, printable version of the invitation. The PDF is a picture of this page. */
export default async function PrintPage({ params, searchParams }: PrintProps) {
  const invitation = findByToken((await params).token);
  if (!invitation?.slug || isExpired(invitation)) notFound();

  const data = applyPlan(invitation.data, planOf(invitation.plan));
  const link = `${(await searchParams).site ?? ''}/i/${invitation.slug}`;
  const pages = { link, pin: invitation.pin };
  if (isBirthday(data)) return <BirthdayPages data={data} {...pages} />;
  if (isBabyShower(data)) return <ShowerPages data={data} {...pages} />;
  return <Kankotri data={hostsFirst(data)} {...pages} />;
}
