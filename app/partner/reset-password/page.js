import ResetPasswordForm from './ResetPasswordForm';

export const metadata = { title: 'Reset Partner Password | Tech Solutionor' };

export default async function PartnerResetPasswordPage({ searchParams }) {
  const params = await searchParams;
  return <ResetPasswordForm token={typeof params?.token === 'string' ? params.token : ''} />;
}

