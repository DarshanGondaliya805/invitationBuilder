import { BabyShowerForm } from '@/components/BabyShowerForm';
import { KindTabs } from '@/components/KindTabs';
import { Shell } from '@/components/Shell';

export const metadata = { title: 'Make a baby shower invitation' };

export default function CreateBabyShowerPage() {
  return (
    <Shell title="Make a baby shower invitation" home>
      <p>Fill in your details and see your invitation before you create the link.</p>
      <KindTabs current="/create/baby-shower" />
      <BabyShowerForm />
      <p className="fm-help">
        <a href="/sample/godh-bharai" target="_blank" rel="noopener">
          See a sample baby shower invitation
        </a>
      </p>
    </Shell>
  );
}
