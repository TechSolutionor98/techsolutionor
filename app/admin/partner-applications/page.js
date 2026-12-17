import PartnerApplicationsClient from './PartnerApplicationsClient';

export const metadata = {
  title: 'Partner Applications | Tech Solutionor Admin',
};

export default async function PartnerApplicationsPage({ searchParams }) {
  const { applicationId } = await searchParams;
  return <PartnerApplicationsClient applicationId={applicationId} />;
}
