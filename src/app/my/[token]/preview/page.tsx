import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import '@/components/shell.css';
import { InvitationView } from '@/invitations/InvitationView';
import { applyPlan, findPlan, isPdfOnly, planOf } from '@/lib/plans';
import { isOccasionCard } from '@/invitations/types';
import { findByToken, isExpired } from '@/lib/store';

export const metadata = { title: 'Preview of your invitation', robots: { index: false } };

type PreviewProps = {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ plan?: string }>;
};

export default async function PreviewPage({ params, searchParams }: PreviewProps) {
  const invitation = findByToken((await params).token);
  if (!invitation || isExpired(invitation)) notFound();
  if (isOccasionCard(invitation.data)) redirect(`/cards/${invitation.token}`);
  if (isPdfOnly(invitation.data)) redirect(`/pdf/${invitation.token}`);

  // Before payment any plan can be tried. After it, only the paid one is shown.
  const chosen = invitation.slug ? undefined : findPlan((await searchParams).plan);
  const plan = chosen ?? planOf(invitation.plan);

  return (
    <>
      <InvitationView data={applyPlan(invitation.data, plan)} music={plan.has.music} replies={plan.has.replies} />
      {!invitation.slug && <div className="fm-watermark" aria-hidden="true" />}
      <nav className="fm-bar" aria-label="Preview">
        <Link href={`/my/${invitation.token}/edit`}>Change details</Link>
        <Link href={`/my/${invitation.token}`}>{invitation.slug ? 'Back' : 'Continue'}</Link>
      </nav>
    </>
  );
}
