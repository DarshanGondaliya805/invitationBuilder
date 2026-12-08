import { BirthdayForm } from '@/components/BirthdayForm';
import { KindTabs } from '@/components/KindTabs';
import { Shell } from '@/components/Shell';

export const metadata = { title: 'Make a birthday invitation' };

export default function CreateBirthdayPage() {
  return (
    <Shell title="Make a birthday invitation" home>
      <p>Fill in your details and see your invitation before you create the link.</p>
      <KindTabs current="/create/birthday" />
      <BirthdayForm />
      <p className="fm-help">
        <a href="/sample/balloon-party" target="_blank" rel="noopener">
          See a sample birthday invitation
        </a>
      </p>
    </Shell>
  );
}
