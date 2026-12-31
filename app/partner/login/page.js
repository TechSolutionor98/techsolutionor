'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { AuthField, AuthNotice, PartnerAuthShell } from '../PartnerAuthShell';
import Toast from '@/components/Admin/Toast';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function PartnerLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);
  const [busy, setBusy] = useState(false);

  function validate() {
    const email = form.email.trim();
    if (!email) return 'Please enter your email address.';
    if (!EMAIL_RE.test(email)) return 'Please enter a valid email address.';
    if (!form.password) return 'Please enter your password.';
    if (form.password.length < 8) return 'Password must be at least 8 characters.';
    return null;
  }

  async function submit(event) {
    event.preventDefault();
    setError('');
    setToast(null);

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      setToast({ message: validationError, type: 'error' });
      return;
    }

    setBusy(true);
    try {
      const response = await fetch('/api/partner-auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email.trim(), password: form.password }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        let message = result.error || 'Could not sign in.';
        if (response.status === 401) {
          message = 'Invalid email or password. Please check your credentials and try again.';
        } else if (response.status === 403) {
          message = result.error || 'Your partner account is not available. Please contact support.';
        } else if (response.status === 429) {
          const wait = result.retryAfter ? ` Try again in ${result.retryAfter} seconds.` : ' Please try again later.';
          message = 'Too many failed login attempts.' + wait;
        }
        setError(message);
        setToast({ message, type: 'error' });
        return;
      }
      setToast({ message: 'Signed in successfully.', type: 'success' });
      router.replace('/partner/dashboard');
      router.refresh();
    } catch (submitError) {
      const message = 'Connection error. Please check your network and try again.';
      setError(message);
      setToast({ message, type: 'error' });
    } finally {
      setBusy(false);
    }
  }

  return (
    <PartnerAuthShell eyebrow="Agent & Sub-Agent Portal" title="Welcome back." description="Sign in to the secure workspace for approved Tech Solutionor partners.">
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
      <div className="mx-auto max-w-md">
        <h2 className="text-2xl font-bold text-slate-900">Partner sign in</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Use the email connected to your approved partnership application.</p>
        <form onSubmit={submit} noValidate className="mt-8 space-y-5">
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

