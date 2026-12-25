'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LogoutButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function logout() {
    setBusy(true);
    await fetch('/api/partner-auth/logout', { method: 'POST' }).catch(() => {});
    router.replace('/partner/login');
    router.refresh();
  }
  return <button type="button" onClick={logout} disabled={busy} className="min-h-11 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">{busy ? 'Signing out...' : 'Sign out'}</button>;
}

