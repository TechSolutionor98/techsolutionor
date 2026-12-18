import PartnerApplicationForm from '../become-a-partner/PartnerApplicationForm';
import CommonTechHero from '@/app/_components/Technologies/CommonTechHero';
import { ArrowDown, BriefcaseBusiness, Code2, Handshake, ShieldCheck } from 'lucide-react';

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
        titleLine1="Build Partnerships."
        titleLine2="Unlock"
        titleAccent="Opportunities."
        inlineTitleAccent
        description="Bring your clients the digital solutions they need. We’ll help scope, build, and support the work, while your agreed partner terms are set in writing."
        paragraphClassName="max-sm:px-9 sm:max-lg:px-6 text-balance"
        primaryLink={{ href: '#partner-inquiries', label: 'Apply to partner' }}
      />
      <section aria-labelledby="agent-partnership-explainer" className="bg-white px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#247B2A]"><Handshake aria-hidden="true" className="size-4" /> A clear way to work together</p>
              <h2 id="agent-partnership-explainer" className="font-display text-3xl uppercase leading-[1.02] tracking-tight text-[#111827] sm:text-4xl md:text-5xl">
                Your relationship. <span className="text-[#2E8234]">Our delivery team.</span>
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              The agent program is for independent consultants and companies who connect businesses with technology services. You make the introduction and help us understand the opportunity; our team works with the client on discovery, estimates, and delivery. If a project moves forward, referral credit and any payment are handled under the written terms approved for that partnership.
            </p>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 md:grid-cols-3">
            <article className="bg-white p-6 sm:p-7">
              <BriefcaseBusiness aria-hidden="true" className="size-6 text-[#2E8234]" />
              <h3 className="mt-4 font-display text-xl uppercase tracking-tight text-slate-900">Who it suits</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Consultants, agency owners, and business advisors who understand their clients’ goals and can introduce a relevant project.</p>
            </article>
            <article className="bg-white p-6 sm:p-7">
              <Code2 aria-hidden="true" className="size-6 text-[#2E8234]" />
              <h3 className="mt-4 font-display text-xl uppercase tracking-tight text-slate-900">What we can deliver</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Websites and applications, mobile apps, custom software, e-commerce, POS and business systems, UI/UX, cloud work, and digital growth services.</p>
            </article>
            <article className="bg-white p-6 sm:p-7">
              <ShieldCheck aria-hidden="true" className="size-6 text-[#2E8234]" />
              <h3 className="mt-4 font-display text-xl uppercase tracking-tight text-slate-900">What to expect</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">We review your application, discuss fit and responsibilities, then confirm referral terms, attribution, and payment conditions in a signed agreement before work begins.</p>
            </article>
          </div>

          <div className="mt-8 flex flex-col gap-5 rounded-2xl bg-[#101713] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h3 className="font-display text-xl uppercase tracking-tight sm:text-2xl">From introduction to collaboration</h3>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">Apply and verify your work email. We’ll review your profile, contact you about the opportunity, and agree on the partnership terms. Approved referrals are then tracked and paid according to that agreement.</p>
            </div>
            <a href="#partner-inquiries" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#2E8234] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#256f2c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Start application <ArrowDown aria-hidden="true" className="size-4" /></a>
          </div>
        </div>
      </section>
      <PartnerApplicationForm agentPartnership />
    </main>
  );
}
