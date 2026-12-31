import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getPartnerAccountFromRequest, publicPartnerAccount } from '@/lib/partner-auth';
import LogoutButton from './LogoutButton';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Partner Portal | Tech Solutionor',
  description: 'Secure Tech Solutionor partner portal entry point.',
};

export default async function PartnerDashboardPage() {
  const cookieStore = await cookies();
  const account = await getPartnerAccountFromRequest({ cookies: cookieStore, headers: new Headers() });
  if (!account) redirect('/partner/login');

  const safe = publicPartnerAccount(account);
  return (
    <main className="min-h-screen bg-[#f7faf7] px-4 py-8 font-jakarta sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-col justify-between gap-5 rounded-3xl bg-[#1B4E2C] p-7 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9be29f]">Tech Solutionor Partner Portal</p>
            <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">Welcome, {safe.displayName}</h1>
            <p className="mt-2 text-sm text-green-50/80">Your secure portal entry point is ready.</p>
          </div>
          <LogoutButton />
        </header>
        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['Account reference', safe.accountReference],
            ['Applicant type', safe.applicantType === 'company' ? 'Company' : 'Individual'],
            ['Partnership category', safe.categoryLabel || safe.categoryId],
            ['Account role', safe.role === 'sub_agent' ? 'Sub-Agent' : 'Agent'],
            ['Account status', safe.status],
            ['Email', safe.email],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-[#dce9de] bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{label}</p>
              <p className="mt-2 break-words text-base font-bold text-slate-900">{value}</p>
            </div>
          ))}
        </section>
        <p className="mt-6 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm leading-6 text-green-900">This is the protected portal foundation. Authorized business modules will be added in a later phase.</p>
      </div>
    </main>
  );
}

