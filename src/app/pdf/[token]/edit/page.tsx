import { notFound, redirect } from 'next/navigation';
import { Shell } from '@/components/Shell';
import { PdfForm } from '@/components/pdf/PdfForm';
import { isPdfOnly } from '@/lib/plans';
import { isWedding } from '@/invitations/types';
import { findByToken, isExpired } from '@/lib/store';
import '@/components/pdf/pdf.css';

export const metadata = { title: 'Change your PDF', robots: { index: false } };

export default async function EditPdfPage({ params }: { params: Promise<{ token: string }> }) {
  const invitation = findByToken((await params).token);
  if (!invitation || isExpired(invitation)) notFound();
  if (!isPdfOnly(invitation.data) || !isWedding(invitation.data)) redirect(`/my/${invitation.token}`);
  return (
    <Shell title="Change your PDF" home>
      <PdfForm token={invitation.token} data={invitation.data} />
    </Shell>
  );
}
