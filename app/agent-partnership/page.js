import PartnerApplicationForm from '../become-a-partner/PartnerApplicationForm';
import AgentPartnershipForm from '../become-a-partner/AgentPartnershipForm';
import { PARTNERSHIP_CATEGORY_BY_ID } from '@/app/become-a-partner/partnershipCategories';

export const metadata = {
  title: 'Agent Partnership | Tech Solutionor',
  description: 'Apply for an agent partnership with Tech Solutionor. Complete the individual or company form, provide payout details, review the policies, and sign electronically.',
  alternates: {
    canonical: 'https://techsolutionor.com/agent-partnership',
  },
};

const AGENTS_CATEGORY_ID = 'agents-and-companies';

export default async function AgentPartnershipPage({ searchParams }) {
  const params = await searchParams;
  const requestedCategory = typeof params?.category === 'string' ? params.category : '';
  const selectedCategory = PARTNERSHIP_CATEGORY_BY_ID[requestedCategory] || null;
  const useAgentFlow = requestedCategory === AGENTS_CATEGORY_ID;

  return (
    <main className="min-h-screen bg-white">
      {useAgentFlow ? (
        <AgentPartnershipForm selectedCategory={selectedCategory} />
      ) : (
        <PartnerApplicationForm
          agentPartnership
          selectedCategory={selectedCategory}
          requestedCategory={requestedCategory}
        />
      )}
    </main>
  );
}
