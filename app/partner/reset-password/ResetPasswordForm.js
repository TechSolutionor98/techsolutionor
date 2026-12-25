'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { AuthField, AuthNotice, PartnerAuthShell } from '../PartnerAuthShell';

export default function ResetPasswordForm({ token = '' }) {
  const router = useRouter();
  const [form, setForm] = useState({ password: '', confirmation: '' });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault(); setError(''); setMessage('');
    if (form.password !== form.confirmation) { setError('Passwords do not match.'); return; }
    setBusy(true);
    try {
      const response = await fetch('/api/partner-auth/reset-password', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token, password: form.password }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Could not reset your password.');
      setMessage(result.message || 'Password reset successfully.');
      setTimeout(() => router.replace('/partner/login'), 900);
    } catch (submitError) { setError(submitError.message); } finally { setBusy(false); }
  }

  return (
    <PartnerAuthShell eyebrow="Partner Portal" title="Choose a new password." description="Your existing sessions are revoked after a successful password reset.">
      <div className="mx-auto max-w-md">
        <h2 className="text-2xl font-bold text-slate-900">Reset password</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Use the one-time link from your email.</p>
        <form onSubmit={submit} className="mt-8 space-y-5">
          <AuthField label="New password" type="password" autoComplete="new-password" required minLength={12} value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
          <AuthField label="Confirm password" type="password" autoComplete="new-password" required minLength={12} value={form.confirmation} onChange={(event) => setForm({ ...form, confirmation: event.target.value })} />
          {error && <AuthNotice error>{error}</AuthNotice>}
          {message && <AuthNotice>{message}</AuthNotice>}
          <button type="submit" disabled={busy || !token} className="min-h-12 w-full rounded-xl bg-[#2E8234] px-5 py-3 font-bold text-white transition hover:bg-[#256f2c] disabled:cursor-not-allowed disabled:opacity-60">{busy ? 'Resetting...' : 'Reset password'}</button>
        </form>
      </div>
    </PartnerAuthShell>
  );
}

