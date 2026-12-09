import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { Shell } from '@/components/Shell';
import { PagesView } from '@/components/pdf/PagesView';
import { PayPdf } from '@/components/pdf/PayPdf';
import { Remember } from '@/components/site/Resume';
import { findTemplate } from '@/invitations/cards';
import { isOccasionCard } from '@/invitations/types';
import { LINK_DAYS } from '@/lib/expiry';
import { paymentMode } from '@/lib/payments';
import { CARD_PLAN } from '@/lib/plans';
import { findByToken, isExpired } from '@/lib/store';
import '@/components/pdf/pdf.css';

export const metadata = { title: 'Your card', robots: { index: false }, referrer: 'strict-origin' as const };

export default async function CardOrderPage({ params }: { params: Promise<{ token: string }> }) {
  const invitation = findByToken((await params).token);
  if (!invitation || isExpired(invitation)) notFound();
  const { data, token, slug } = invitation;
  if (!isOccasionCard(data)) redirect(`/my/${token}`);
  const template = findTemplate(data.template);
  const paid = Boolean(slug);

  return (
    <Shell title={paid ? 'Your card is ready' : 'Your card preview'} home>
      <Remember token={token} />
      <p>
        <b>{data.title}</b>, on the <b>{template.name}</b> design.
        {paid ? ' Download it, print it or send it on WhatsApp.' : ' Look at every page. The mark goes away when you pay.'}
      </p>
      {paid ? (
        <>
          <a className="fm-button" href={`/my/${token}/pdf`} download>
            Download the PDF
          </a>
          <Link className="fm-button is-light" href={`/cards/${token}/edit`}>
            Change details
          </Link>
          <p className="fm-help">Save the address of this page. You can come back and download again for {LINK_DAYS} days.</p>
        </>
      ) : (
        <>
          <PayPdf token={token} price={CARD_PLAN.price} practice={paymentMode() === 'practice'} />
          <Link className="fm-button is-light" href={`/cards/${token}/edit`}>
            Change details
          </Link>
          <p className="fm-help">One payment of ₹{CARD_PLAN.price} for this card. No other cost.</p>
        </>
      )}
      <PagesView src={paid ? `/my/${token}/print` : `/my/${token}/print?preview=1`} />
    </Shell>
  );
}
