import { notFound } from 'next/navigation';
import { InvitationView } from '@/invitations/InvitationView';
import { findLanguage } from '@/invitations/copy';
import { designs } from '@/invitations/designs';
import { sampleFor } from '@/invitations/samples';

export const metadata = { title: 'Sample invitation' };

type SampleProps = { params: Promise<{ design: string }>; searchParams: Promise<{ lang?: string }> };

export default async function SamplePage({ params, searchParams }: SampleProps) {
  const { design: wanted } = await params;
  const known = wanted === 'balloon-party' || wanted === 'godh-bharai' || designs.some(({ id }) => id === wanted);
  if (!known) notFound();
  return <InvitationView data={sampleFor(wanted, findLanguage((await searchParams).lang))} />;
}
