import { notFound } from 'next/navigation';
import { findLanguage } from '@/invitations/copy';
import { templates } from '@/invitations/cards';
import { sampleCard } from '@/invitations/cards-sample';
import { CardPages } from '@/app/my/[token]/print/CardPages';
import { FitPages } from '@/app/my/[token]/print/FitPages';
import '@/app/my/[token]/print/print.css';
import '@/app/my/[token]/print/kankotri.css';
import '@/app/my/[token]/print/cards.css';

export const metadata = { title: 'Sample card', robots: { index: false } };

/** A sample of each card, with made-up details. Also used to make the storefront pictures. */
export default async function SampleCardPage({
  params,
  searchParams,
}: {
  params: Promise<{ template: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const { template } = await params;
  if (!templates.some((item) => item.id === template)) notFound();
  const language = findLanguage((await searchParams).lang);
  return (
    <>
      <FitPages />
      <CardPages data={sampleCard(template as never, language)} />
    </>
  );
}
