'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { AuthField, AuthNotice, PartnerAuthShell } from '../PartnerAuthShell';

export default function PartnerLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const response = await fetch('/api/partner-auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Could not sign in.');
      router.replace('/partner/dashboard');
      router.refresh();
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <PartnerAuthShell eyebrow="Agent & Sub-Agent Portal" title="Welcome back." description="Sign in to the secure workspace for approved Tech Solutionor partners.">
      <div className="mx-auto max-w-md">
        <h2 className="text-2xl font-bold text-slate-900">Partner sign in</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Use the email connected to your approved partnership application.</p>
        <form onSubmit={submit} className="mt-8 space-y-5">
          <AuthField label="Email address" type="email" autoComplete="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
          <AuthField label="Password" type="password" autoComplete="current-password" required value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
          {error && <AuthNotice error>{error}</AuthNotice>}
          <button type="submit" disabled={busy} className="min-h-12 w-full rounded-xl bg-[#2E8234] px-5 py-3 font-bold text-white transition hover:bg-[#256f2c] disabled:cursor-wait disabled:opacity-60">{busy ? 'Signing in...' : 'Sign in'}</button>
        </form>
        <Link href="/partner/forgot-password" className="mt-5 inline-flex text-sm font-semibold text-[#247B2A] underline underline-offset-4">Forgot your password?</Link>
      </div>
    </PartnerAuthShell>
  );
}

