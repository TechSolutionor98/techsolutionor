'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { AuthField, AuthNotice, PartnerAuthShell } from '../PartnerAuthShell';

export default function ActivateForm({ token = '' }) {
  const router = useRouter();
  const [form, setForm] = useState({ password: '', confirmation: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError('');
    if (form.password !== form.confirmation) { setError('Passwords do not match.'); return; }
    setBusy(true);
    try {
      const response = await fetch('/api/partner-auth/activate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token, password: form.password }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Could not activate your account.');
      router.replace('/partner/dashboard');
      router.refresh();
    } catch (submitError) { setError(submitError.message); } finally { setBusy(false); }
  }

  return (
    <PartnerAuthShell eyebrow="Secure activation" title="Set your password." description="Activate the partner account created for your approved application.">
      <div className="mx-auto max-w-md">
        <h2 className="text-2xl font-bold text-slate-900">Activate account</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Choose a password with at least 12 characters, including an uppercase letter, lowercase letter, and number.</p>
        <form onSubmit={submit} className="mt-8 space-y-5">
          <AuthField label="New password" type="password" autoComplete="new-password" required minLength={12} value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
          <AuthField label="Confirm password" type="password" autoComplete="new-password" required minLength={12} value={form.confirmation} onChange={(event) => setForm({ ...form, confirmation: event.target.value })} />
          {error && <AuthNotice error>{error}</AuthNotice>}
          <button type="submit" disabled={busy || !token} className="min-h-12 w-full rounded-xl bg-[#2E8234] px-5 py-3 font-bold text-white transition hover:bg-[#256f2c] disabled:cursor-not-allowed disabled:opacity-60">{busy ? 'Activating...' : 'Activate account'}</button>
        </form>
      </div>
    </PartnerAuthShell>
  );
}

