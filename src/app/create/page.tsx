import { InvitationForm } from '@/components/InvitationForm';
import { KindTabs } from '@/components/KindTabs';
import { Shell } from '@/components/Shell';

export const metadata = { title: 'Make your invitation' };

export default async function CreatePage({ searchParams }: { searchParams: Promise<{ design?: string }> }) {
  const { design } = await searchParams;
  return (
    <Shell title="Make your invitation" home>
      <p>Fill in your details and see your invitation before you create the link.</p>
      <KindTabs current="/create" />
      <InvitationForm design={design} />
    </Shell>
  );
}
