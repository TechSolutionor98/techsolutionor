'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AuthField, AuthNotice, PartnerAuthShell } from '../PartnerAuthShell';

export default function PartnerForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true); setError(''); setMessage('');
    try {
      const response = await fetch('/api/partner-auth/forgot-password', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Could not request a reset.');
      setMessage(result.message || 'If an eligible account exists, reset instructions will be sent shortly.');
    } catch (submitError) { setError(submitError.message); } finally { setBusy(false); }
  }

  return (
    <PartnerAuthShell eyebrow="Partner Portal" title="Reset access securely." description="Request a one-time password reset link for your partner account.">
      <div className="mx-auto max-w-md">
        <h2 className="text-2xl font-bold text-slate-900">Forgot password?</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">For your privacy, the response is the same whether an account exists.</p>
        <form onSubmit={submit} className="mt-8 space-y-5">
          <AuthField label="Account email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
          {error && <AuthNotice error>{error}</AuthNotice>}
          {message && <AuthNotice>{message}</AuthNotice>}
          <button type="submit" disabled={busy} className="min-h-12 w-full rounded-xl bg-[#2E8234] px-5 py-3 font-bold text-white transition hover:bg-[#256f2c] disabled:cursor-wait disabled:opacity-60">{busy ? 'Sending...' : 'Send reset link'}</button>
        </form>
        <Link href="/partner/login" className="mt-5 inline-flex text-sm font-semibold text-[#247B2A] underline underline-offset-4">Back to sign in</Link>
      </div>
    </PartnerAuthShell>
  );
}

