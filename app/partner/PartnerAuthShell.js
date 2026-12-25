'use client';

import Link from 'next/link';
import { useState } from 'react';

export function PartnerAuthShell({ eyebrow = 'Partner Portal', title, description, children }) {
  return (
    <main className="min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-[#f7faf7] px-4 py-10 font-jakarta sm:px-6 sm:py-16">
      <div className="mx-auto grid w-[calc(100vw-2rem)] min-w-0 max-w-5xl grid-cols-1 overflow-hidden rounded-[28px] border border-[#dce9de] bg-white shadow-[0_24px_80px_rgba(27,78,44,0.12)] lg:w-full lg:grid-cols-[0.82fr_1.18fr]">
        <aside className="min-w-0 overflow-hidden bg-[#1B4E2C] p-7 text-white sm:p-10 lg:p-12">
          <Link href="/" className="text-sm font-bold tracking-wide text-white">Tech Solutionor</Link>
          <p className="mt-16 text-xs font-bold uppercase tracking-[0.18em] text-[#9be29f]">{eyebrow}</p>
          <h1 className="mt-4 break-words text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h1>
          <p className="mt-5 max-w-sm break-words text-sm leading-7 text-green-50/80">{description}</p>
          <div className="mt-10 break-words rounded-2xl border border-white/15 bg-white/10 p-4 text-sm leading-6 text-green-50/85">
            Your portal access is tied to your approved partnership account. Keep your sign-in details private.
          </div>
        </aside>
        <section className="min-w-0 p-6 sm:p-10 lg:p-12">{children}</section>
      </div>
    </main>
  );
}

export function AuthField({ label, ...props }) {
  return (
    <label className="block text-sm font-semibold text-slate-800">
      {label}
      <input
        {...props}
        className="mt-2 min-h-12 w-full max-w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 outline-none transition focus:border-[#41B349] focus:ring-4 focus:ring-[#41B349]/15"
      />
    </label>
  );
}

export function AuthNotice({ children, error = false }) {
  return <div role={error ? 'alert' : 'status'} className={`rounded-xl border px-4 py-3 text-sm leading-6 ${error ? 'border-red-200 bg-red-50 text-red-700' : 'border-green-200 bg-green-50 text-green-800'}`}>{children}</div>;
}

