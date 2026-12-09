import { headers } from 'next/headers';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { PlanPicker } from '@/components/PlanPicker';
import { Shell } from '@/components/Shell';
import { Remember } from '@/components/site/Resume';
import { copy, findLanguage } from '@/invitations/copy';
import { longDate } from '@/invitations/format';
import { hostsFirst } from '@/invitations/kankotri';
import { occasionOf } from '@/invitations/occasion';
import { isBabyShower, isBirthday, type WeddingInvitation } from '@/invitations/types';
import { isOccasionCard } from '@/invitations/types';
import { LINK_DAYS } from '@/lib/expiry';
import { paymentMode } from '@/lib/payments';
import { includesFor, isPdfOnly, leftOut, planOf, plans, suggestedPlan } from '@/lib/plans';
import { findByToken, isExpired, replies } from '@/lib/store';

export const metadata = { title: 'Your invitation', robots: { index: false }, referrer: 'strict-origin' as const };

export default async function MyInvitationPage({ params }: { params: Promise<{ token: string }> }) {
  const invitation = findByToken((await params).token);
  if (!invitation || isExpired(invitation)) notFound();
  if (isOccasionCard(invitation.data)) redirect(`/cards/${invitation.token}`);
  if (isPdfOnly(invitation.data)) redirect(`/pdf/${invitation.token}`);

  const { token, slug, pin, data, expiresAt } = invitation;
  // This page is in English; the message for guests is in the invitation's language.
  const t = copy[findLanguage(data.language)];
  const names = (wedding: WeddingInvitation) => {
    const { bride, groom } = hostsFirst(wedding);
    return [bride.name, groom.name] as const;
  };
  const text = isBirthday(data)
    ? { ready: `${data.child}'s invitation is ready`, noun: 'party', invite: t.party.invitation(data.child, data.age) }
    : isBabyShower(data)
      ? {
          ready: `${data.mother}'s invitation is ready`,
          noun: 'ceremony',
          invite: t.shower.invitation(data.mother, t.shower.names[data.ceremony] ?? data.ceremony),
        }
      : {
          ready: `${names(data).join(' and ')}, your invitation is ready`,
          noun: occasionOf(data),
          invite: t.wed.invitation(t.couple[occasionOf(data)].noun, t.wed.and(...names(data))),
        };
  const actions = (
    <>
      <Link className="fm-button is-light" href={`/my/${token}/preview`}>
        See the invitation
      </Link>
      <Link className="fm-button is-light" href={`/my/${token}/edit`}>
        Change details
      </Link>
    </>
  );

  if (!slug) {
    return (
      <Shell title={text.ready} home>
        <Remember token={token} />
        <p>
          Pay once to get your link, PIN and PDF. The link stays open for {LINK_DAYS} days, or until a week after the
          {' '}{text.noun} if that is later.
        </p>
        <PlanPicker
          token={token}
          practice={paymentMode() === 'practice'}
          suggested={suggestedPlan(data).id}
          plans={plans.map((plan) => ({
            id: plan.id,
            name: plan.name,
            price: plan.price,
            includes: includesFor(plan, data),
            leftOut: leftOut(data, plan),
          }))}
        />
        {actions}
      </Shell>
    );
  }

  const head = await headers();
  const origin = `${head.get('x-forwarded-proto') ?? 'http'}://${head.get('host')}`;
  const link = `${origin}/i/${slug}`;
  const message = `${text.invite}\n${link}\nPIN: ${pin}`;
  const plan = planOf(invitation.plan);
  const answers = replies(invitation.id);
  const people = answers.reduce((total, reply) => total + reply.guests, 0);

  return (
    <Shell title="Your link is live" home>
      <Remember token={token} />
      <div className="fm-share">
        <p>
          Link
          <a href={link}>
            <strong>{link}</strong>
          </a>
        </p>
        <p>
          PIN
          <strong>{pin}</strong>
        </p>
        <p>Open until {longDate(new Date(expiresAt).toISOString())}.</p>
      </div>
      <a className="fm-button" href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">
        Send on WhatsApp
      </a>
      <a className="fm-button is-light" href={`/my/${token}/pdf`} download>
        Download the PDF
      </a>
      {actions}
      <p className="fm-help" style={{ marginTop: 18 }}>
        Save the address of this page. It is your private way back to change details and read replies, so do not send it
        to guests.
      </p>
      <h2>Replies</h2>
      {!plan.has.replies ? (
        <p>Your {plan.name} plan does not include guest replies.</p>
      ) : answers.length ? (
        <>
          <p>
            {people} {people === 1 ? 'person is' : 'people are'} coming.
          </p>
          <ul className="fm-replies">
            {answers.map((reply) => (
              <li key={reply.name}>
                <span>{reply.name}</span>
                <span>{reply.coming ? `Coming (${reply.guests})` : 'Cannot come'}</span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p>No replies yet. They appear here when guests answer.</p>
      )}
    </Shell>
  );
}
