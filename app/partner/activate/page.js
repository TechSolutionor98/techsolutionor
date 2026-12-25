import ActivateForm from './ActivateForm';

export const metadata = { title: 'Activate Partner Account | Tech Solutionor' };

export default async function PartnerActivatePage({ searchParams }) {
  const params = await searchParams;
  return <ActivateForm token={typeof params?.token === 'string' ? params.token : ''} />;
}

