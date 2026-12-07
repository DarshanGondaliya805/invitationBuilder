import { InvitationForm } from '@/components/InvitationForm';
import { KindTabs } from '@/components/KindTabs';
import { Shell } from '@/components/Shell';

export const metadata = { title: 'Make your invitation' };

export default function CreatePage() {
  return (
    <Shell title="Make your invitation">
      <p>Fill in your details and see your invitation before you create the link.</p>
      <KindTabs current="/create" />
      <InvitationForm />
    </Shell>
  );
}
