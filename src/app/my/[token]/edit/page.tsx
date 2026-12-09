import { notFound, redirect } from 'next/navigation';
import { isOccasionCard } from '@/invitations/types';
import { isPdfOnly } from '@/lib/plans';
import { BabyShowerForm } from '@/components/BabyShowerForm';
import { BirthdayForm } from '@/components/BirthdayForm';
import { InvitationForm } from '@/components/InvitationForm';
import { Shell } from '@/components/Shell';
import { isBabyShower, isBirthday } from '@/invitations/types';
import { findByToken, isExpired } from '@/lib/store';

export const metadata = { title: 'Change your invitation', robots: { index: false } };

export default async function EditPage({ params }: { params: Promise<{ token: string }> }) {
  const invitation = findByToken((await params).token);
  if (!invitation || isExpired(invitation)) notFound();
  if (isOccasionCard(invitation.data)) redirect(`/cards/${invitation.token}/edit`);
  if (isPdfOnly(invitation.data)) redirect(`/pdf/${invitation.token}/edit`);

  return (
    <Shell title="Change your invitation">
      {isBirthday(invitation.data) ? (
        <BirthdayForm token={invitation.token} data={invitation.data} />
      ) : isBabyShower(invitation.data) ? (
        <BabyShowerForm token={invitation.token} data={invitation.data} />
      ) : (
        <InvitationForm token={invitation.token} data={invitation.data} />
      )}
    </Shell>
  );
}
