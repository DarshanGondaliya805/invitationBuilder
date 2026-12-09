import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { Shell } from '@/components/Shell';
import { PagesView } from '@/components/pdf/PagesView';
import { PayPdf } from '@/components/pdf/PayPdf';
import { Remember } from '@/components/site/Resume';
import { hostsFirst, findTemplate } from '@/invitations/kankotri';
import { isWedding } from '@/invitations/types';
import { LINK_DAYS } from '@/lib/expiry';
import { paymentMode } from '@/lib/payments';
import { isPdfOnly, pdfPlanOf } from '@/lib/plans';
import { findByToken, isExpired } from '@/lib/store';
import '@/components/pdf/pdf.css';

export const metadata = { title: 'Your PDF invitation', robots: { index: false }, referrer: 'strict-origin' as const };

export default async function PdfOrderPage({ params }: { params: Promise<{ token: string }> }) {
  const invitation = findByToken((await params).token);
  if (!invitation || isExpired(invitation)) notFound();
  const { data, token, slug } = invitation;
  if (!isPdfOnly(data) || !isWedding(data)) redirect(`/my/${token}`);

  const { bride, groom } = hostsFirst(data);
  const template = findTemplate(data.pdf?.template);
  const paid = Boolean(slug);

  return (
    <Shell title={paid ? 'Your PDF is ready' : 'Your PDF preview'} home>
      <Remember token={token} />
      <p>
        {bride.name} and {groom.name}, on the <b>{template.name}</b> card.
        {paid ? ' Download it, print it or send it on WhatsApp.' : ' Look at every page. The mark goes away when you pay.'}
      </p>
      {paid ? (
        <>
          <a className="fm-button" href={`/my/${token}/pdf`} download>
            Download the PDF
          </a>
          <Link className="fm-button is-light" href={`/pdf/${token}/edit`}>
            Change details
          </Link>
          <p className="fm-help">
            Save the address of this page. You can come back and download again for {LINK_DAYS} days. If you change a detail, download again to get the new PDF.
          </p>
        </>
      ) : (
        <>
          <PayPdf token={token} price={pdfPlanOf(invitation.data).price} practice={paymentMode() === 'practice'} />
          <Link className="fm-button is-light" href={`/pdf/${token}/edit`}>
            Change details
          </Link>
          <p className="fm-help">One payment of ₹{pdfPlanOf(invitation.data).price} for this PDF. No other cost.</p>
        </>
      )}
      <PagesView src={paid ? `/my/${token}/print` : `/my/${token}/print?preview=1`} />
    </Shell>
  );
}
