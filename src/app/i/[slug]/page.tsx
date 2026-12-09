import { cookies } from 'next/headers';
import { sendReply } from '@/app/actions';
import { Shell } from '@/components/Shell';
import { copy, findLanguage } from '@/invitations/copy';
import { InvitationView } from '@/invitations/InvitationView';
import { isOccasionCard } from '@/invitations/types';
import { applyPlan, planOf } from '@/lib/plans';
import { findBySlug, isExpired, isGuestPass } from '@/lib/store';
import { PinForm } from './PinForm';

// The names stay out of the title: anyone holding the link could read it without the PIN.
export const metadata = { title: 'You are invited', robots: { index: false, follow: false } };

export default async function GuestPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const invitation = findBySlug(slug);

  // The small PDF cards have no link to open.
  if (!invitation || isExpired(invitation) || isOccasionCard(invitation.data)) {
    return (
      <Shell title="This invitation has closed">
        <p>The link has expired or the address is not complete. Please ask the family who sent it.</p>
      </Shell>
    );
  }

  const pass = (await cookies()).get('guest')?.value;
  if (!isGuestPass(invitation, pass)) {
    const language = findLanguage(invitation.data.language);
    const { title, label, button, busy } = copy[language].pin;
    return (
      <Shell title={title} language={language}>
        <PinForm slug={slug} label={label} button={button} busy={busy} />
      </Shell>
    );
  }

  const plan = planOf(invitation.plan);
  return (
    <InvitationView
      data={applyPlan(invitation.data, plan)}
      music={plan.has.music}
      replies={plan.has.replies}
      onReply={sendReply.bind(null, slug)}
    />
  );
}
