import { notFound } from 'next/navigation';
import { hostsFirst } from '@/invitations/kankotri';
import { isBabyShower, isBirthday, isOccasionCard, isWedding } from '@/invitations/types';
import { applyPlan, planOf } from '@/lib/plans';
import { findByToken, isExpired } from '@/lib/store';
import { BirthdayPages } from './BirthdayPages';
import { CardPages } from './CardPages';
import { FitPages } from './FitPages';
import { Kankotri } from './Kankotri';
import { ShowerPages } from './ShowerPages';
import './print.css';
import './kankotri.css';
import './cards.css';

export const metadata = { title: 'Invitation PDF', robots: { index: false } };

type PrintProps = {
  params: Promise<{ token: string }>;
  /** The public address of the site, for the link and QR code. */
  searchParams: Promise<{ site?: string; preview?: string }>;
};

/** The still, printable version of the invitation. The PDF is a picture of this page. */
export default async function PrintPage({ params, searchParams }: PrintProps) {
  const invitation = findByToken((await params).token);
  const query = await searchParams;
  if (!invitation || isExpired(invitation)) notFound();
  // Only a PDF-only card can be looked at before it is paid for, and then it carries a mark.
  const preview =
    !invitation.slug && Boolean(query.preview) && (isOccasionCard(invitation.data) || (isWedding(invitation.data) && Boolean(invitation.data.pdf)));
  if (!invitation.slug && !preview) notFound();

  if (isOccasionCard(invitation.data)) {
    return (
      <>
        <FitPages />
        <CardPages data={invitation.data} preview={preview} />
      </>
    );
  }

  const data = applyPlan(invitation.data, planOf(invitation.plan));
  const link = `${query.site ?? ''}/i/${invitation.slug ?? ''}`;
  const pages = { link, pin: invitation.pin };
  if (isBirthday(data)) return <BirthdayPages data={data} {...pages} />;
  if (isBabyShower(data)) return <ShowerPages data={data} {...pages} />;
  if (!isWedding(data)) notFound();
  return (
    <>
      <FitPages />
      <Kankotri data={hostsFirst(data)} {...pages} preview={preview} />
    </>
  );
}
