import PartnerApplicationForm from '../become-a-partner/PartnerApplicationForm';
import { PARTNERSHIP_CATEGORY_BY_ID } from '@/app/become-a-partner/partnershipCategories';

export const metadata = {
  title: 'Agent Partnership | Tech Solutionor',
  description: 'Apply for an agent partnership with Tech Solutionor. Complete the individual or company form, provide payout details, review the policies, and sign electronically.',
  alternates: {
    canonical: 'https://techsolutionor.com/agent-partnership',
  },
};

export default async function AgentPartnershipPage({ searchParams }) {
  const params = await searchParams;
  const requestedCategory = typeof params?.category === 'string' ? params.category : '';
  const selectedCategory = PARTNERSHIP_CATEGORY_BY_ID[requestedCategory] || null;

  return (
    <main className="min-h-screen bg-white">
      <PartnerApplicationForm
        agentPartnership
        selectedCategory={selectedCategory}
        requestedCategory={requestedCategory}
      />
    </main>
  );
}
