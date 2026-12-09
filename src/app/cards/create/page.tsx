import { notFound } from 'next/navigation';
import { Shell } from '@/components/Shell';
import { CardForm } from '@/components/pdf/CardForm';
import { findCategory, findTemplate, templates } from '@/invitations/cards';
import '@/components/pdf/pdf.css';

export const metadata = { title: 'Make your card', robots: { index: false } };

export default async function CreateCardPage({ searchParams }: { searchParams: Promise<{ template?: string; category?: string }> }) {
  const { template, category } = await searchParams;
  const chosen = templates.find((item) => item.id === template);
  const group = chosen ? findCategory(chosen.category) : findCategory(category);
  if (!group) notFound();
  return (
    <Shell title={`Make your ${group.name.toLowerCase()} card`} home>
      <CardForm category={group.id} template={chosen ? findTemplate(chosen.id).id : undefined} />
    </Shell>
  );
}
