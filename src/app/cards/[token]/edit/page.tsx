import { notFound, redirect } from 'next/navigation';
import { Shell } from '@/components/Shell';
import { CardForm } from '@/components/pdf/CardForm';
import { isOccasionCard } from '@/invitations/types';
import { findByToken, isExpired } from '@/lib/store';
import '@/components/pdf/pdf.css';

export const metadata = { title: 'Change your card', robots: { index: false } };

export default async function EditCardPage({ params }: { params: Promise<{ token: string }> }) {
  const invitation = findByToken((await params).token);
  if (!invitation || isExpired(invitation)) notFound();
  if (!isOccasionCard(invitation.data)) redirect(`/my/${invitation.token}`);
  return (
    <Shell title="Change your card" home>
      <CardForm token={invitation.token} data={invitation.data} category={invitation.data.category} />
    </Shell>
  );
}
