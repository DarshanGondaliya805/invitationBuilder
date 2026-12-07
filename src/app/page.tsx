import { RoyalPalace } from '@/invitations/royal-palace/RoyalPalace';
import { sampleWedding } from '@/invitations/sample-wedding';

export const metadata = { title: 'You are invited to the wedding of Meera and Aarav' };

export default function Page() {
  return <RoyalPalace data={sampleWedding} />;
}
