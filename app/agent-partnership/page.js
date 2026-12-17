import PartnerApplicationForm from '../become-a-partner/PartnerApplicationForm';
import CommonTechHero from '@/app/_components/Technologies/CommonTechHero';

export const metadata = {
  title: 'Agent Partnership | Tech Solutionor',
  description: 'Apply for an agent partnership with Tech Solutionor. Complete the individual or company form, provide payout details, review the policies, and sign electronically.',
  alternates: {
    canonical: 'https://techsolutionor.com/agent-partnership',
  },
};

export default function AgentPartnershipPage() {
  return (
    <main className="min-h-screen bg-white">
      <CommonTechHero
        badge="Partner Program • Global"
        titleLine1="Agent Partnership"
        titleLine2="For Individuals"
        titleAccent="& Companies."
        description="Enter your contact and payout details, review the partnership policies, and sign your application electronically."
        paragraphClassName="max-sm:px-9 sm:max-lg:px-6 text-balance"
        primaryLink={{ href: '#partner-inquiries', label: 'Start Application' }}
      />
      <PartnerApplicationForm agentPartnership />
    </main>
  );
}
