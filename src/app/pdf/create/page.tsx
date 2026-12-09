import { Shell } from '@/components/Shell';
import { PdfForm } from '@/components/pdf/PdfForm';
import { findTemplate } from '@/invitations/kankotri';
import '@/components/pdf/pdf.css';

export const metadata = { title: 'Make your PDF invitation', robots: { index: false } };

export default async function CreatePdfPage({ searchParams }: { searchParams: Promise<{ template?: string; edition?: string }> }) {
  const { template, edition } = await searchParams;
  const photo = edition === 'photo';
  return (
    <Shell title={photo ? 'Make your photo PDF invitation' : 'Make your PDF invitation'} home>
      <PdfForm template={findTemplate(template).id} edition={photo ? 'photo' : undefined} />
    </Shell>
  );
}
