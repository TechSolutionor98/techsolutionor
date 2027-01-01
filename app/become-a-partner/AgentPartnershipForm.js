"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BadgeCheck, Building2, ChevronDown, CircleAlert, Clock3, FileSignature, Landmark, LoaderCircle, MailCheck, ShieldCheck, UserRound, X } from "lucide-react";
import { partnerCountry, validatePartnerPhone, isWorkEmail, nationalPhone } from "@/lib/partner-profile";
import { PARTNERSHIP_CATEGORY_BY_ID } from "./partnershipCategories";
import {
  AGENTS_CATEGORY_ID, AGENT_STEPS, AGENT_COMMON_FIELDS, AGENT_COMPANY_FIELDS, AGENT_EXPERIENCE_FIELDS,
  AGENT_OPPORTUNITY_FIELDS, AGENT_NETWORK_FIELDS, AGENT_REFERENCE_FIELDS, AGENT_REFERENCE_ROWS,
  AGENT_CLIENT_REFERENCE_FIELDS, AGENT_CATEGORY_FIELDS, AGENT_CATEGORY_FIELD_BY_ID,
  AGENT_PAYOUT_FIELDS, AGENT_COMPANY_FIELD_IDS, validateAgentField,
} from "./agentPartnershipConfig";
import { CountrySelect, ConfiguredField, Field, MultiSelect, SignaturePad, inputClass, labelClass, validatePayoutField } from "./partnerFormControls";
import usePartnerEmail from "./usePartnerEmail";

const PARTNER_POLICIES = [
  ["Review and approval", "Submitting this application is a request to join the Tech Solutionor Partner Network. It does not guarantee acceptance, a commission rate, exclusivity, or a project. The partnership begins only after Tech Solutionor confirms approval and both parties sign a final written agreement."],
  ["Referrals and fees", "Referral eligibility, commission percentage, attribution, payment timing, currency, taxes, refunds, and any recurring commission are governed by the written terms agreed for the specific partnership. No commission is earned on unapproved, cancelled, refunded, or unpaid work unless the final agreement says otherwise."],
  ["Confidentiality and conduct", "I will protect non-public business, customer, pricing, and technical information, use it only for the partnership, obtain permission before making commitments or using Tech Solutionor branding, and comply with applicable laws and customer confidentiality obligations."],
  ["Bank information", "I confirm I am authorized to provide the payout details in this application. Tech Solutionor may use them to verify and process approved partner payments and restrict access to personnel who need them for partnership administration."],
  ["Changes and termination", "Either party may decline or end a proposed relationship subject to the final written agreement and applicable law. Any approved payment obligations already accrued will be handled under that agreement."],
];

function emptyCategoryValues() {
  return Object.fromEntries(AGENT_CATEGORY_FIELDS.map((field) => [field.id, field.type === "multi" ? [] : ""]));
}

const initialValues = {
  categoryId: "agents-and-companies", applicantType: "individual", fullName: "", email: "", phone: "", country: "",
  bankName: "", accountHolder: "", accountNumber: "", iban: "", swift: "", bankCountry: "", currency: "",
  signature: "", acceptsTerms: false, confirmsAuthority: false, acceptsPrivacy: false,
};
function PartnerIntro({ category, stepIndex, steps }) {
  return <aside aria-labelledby="partner-intro-title" className="min-w-0 pr-11 sm:pr-9 lg:pr-0 lg:pt-6"><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#247B2A]"><ShieldCheck aria-hidden="true" className="size-5 shrink-0" />Tech Solutionor Agent Partnership</div><h2 id="partner-intro-title" className="mt-4 text-balance font-display text-3xl uppercase leading-[1.02] tracking-tight text-slate-900 sm:text-4xl">Apply for <span className="block text-[#247B2A]">agent partnership</span></h2><p className="mt-3 max-w-md text-base leading-7 text-slate-600">Apply as an independent sales professional or on behalf of your company. We'll email you whenever your application status changes.</p><div className="mt-5 rounded-xl border border-green-200 bg-green-50/70 p-4"><p className="text-[11px] font-bold uppercase tracking-[0.12em] text-green-800">Selected partnership program</p><p className="mt-1 text-sm font-semibold text-slate-900">{category?.title || "Agents & Companies"}</p><p className="mt-2 text-xs leading-5 text-slate-600">{category?.summary || "Turn your professional network into new business opportunities by referring clients to Tech Solutionor and developing business with our team."}</p></div><ol className="mt-7 space-y-4">{steps.map((item, index) => <li key={item.id} className="flex gap-4" aria-current={index === stepIndex ? "step" : undefined}><span className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-bold ${index <= stepIndex ? "bg-[#2E8234] text-white" : "bg-green-50 text-[#247B2A]"}`}>{index + 1}</span><div><h3 className={`text-sm font-bold ${index === stepIndex ? "text-slate-900" : "text-slate-700"}`}>{item.title}</h3><p className="mt-0.5 text-xs leading-5 text-slate-500">{item.description}</p></div></li>)}</ol><p className="mt-6 text-xs text-slate-600">Fields marked <span className="font-bold text-red-600">*</span> are required. Optional questions help us understand the opportunity.</p></aside>;
}

function PartnerPolicies() {
  return <aside id="partner-policies" aria-labelledby="policies-heading" tabIndex={-1} className="min-w-0 scroll-mt-28 outline-none focus-visible:ring-2 focus-visible:ring-green-700 lg:pt-6"><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#247B2A]"><ShieldCheck className="size-5" aria-hidden="true" /> Important notes</div><h2 id="policies-heading" className="mt-3 font-display text-xl uppercase tracking-tight text-slate-900 sm:text-2xl">Partner policies and agreement<span aria-hidden="true" className="ml-1 text-red-600">*</span></h2><p className="mt-2 text-sm leading-6 text-slate-600">Review each policy before signing your application.</p><div className="mt-4 divide-y divide-slate-100">{PARTNER_POLICIES.map(([title, text], index) => <details key={title} className="group" open={index === 0}><summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 py-3 text-sm font-semibold text-slate-800 hover:text-green-800 [&::-webkit-details-marker]:hidden"><span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-lg bg-green-50 text-xs text-green-800">{index + 1}</span>{title}<ChevronDown aria-hidden="true" className="ml-auto size-4 shrink-0 text-slate-500 group-open:rotate-180" /></summary><p className="pb-4 text-sm leading-6 text-slate-600">{text}</p></details>)}</div><p className="mt-4 text-xs leading-5 text-slate-600">These notes summarize the application terms. The final company-approved partnership agreement governs the relationship.</p></aside>;
}

function ApplicationConfirmation({ category, applicantType, applicationId }) {
  const card = useRef(null);
  useEffect(() => { card.current?.focus({ preventScroll: true }); card.current?.scrollIntoView({ block: "center", behavior: "instant" }); }, []);
  return <section id="partner-inquiries" className="grid min-h-[calc(100svh-6rem)] place-items-center bg-[#faf9f8] px-4 py-12 font-jakarta sm:py-14"><div ref={card} tabIndex={-1} role="region" aria-labelledby="review-heading" aria-describedby="review-message" className="w-full max-w-2xl scroll-mt-24 rounded-3xl border border-stone-200/70 bg-white px-7 py-12 text-center outline-none sm:px-16 sm:py-[84px]"><div className="mx-auto grid size-20 place-items-center rounded-full bg-[#fceee5] text-[#cf5114] sm:size-24"><Clock3 aria-hidden="true" className="size-11 sm:size-12" /></div><h2 id="review-heading" className="mt-7 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Application Under Review</h2><p id="review-message" className="mx-auto mt-5 max-w-[490px] text-pretty leading-7 text-slate-600 sm:text-xl sm:leading-[30px]">Your agent application has been submitted for the <strong>{category?.title || "Agents & Companies"}</strong> as an <strong>{applicantType === "company" ? "Company" : "Individual"}</strong>. Our team will contact you by email with the next steps.</p>{applicationId && <p className="mt-4 text-xs font-semibold tracking-wide text-slate-500">Application reference: {applicationId}</p>}<Link href="/" className="mt-9 inline-flex min-h-12 items-center rounded-2xl border border-slate-300 px-6 py-3 font-medium text-slate-900 transition hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-green-700 sm:min-h-[60px] sm:text-xl">Back to home</Link></div></section>;
}

function Stepper({ steps, current, onSelect }) {
  return <nav aria-label="Application progress" className="min-w-0 shrink-0"><ol className="flex flex-wrap gap-1.5">{steps.map((item, index) => { const done = index < current; const active = index === current; return <li key={item.id}><button type="button" disabled={index > current} onClick={() => onSelect(index)} aria-current={active ? "step" : undefined} aria-label={`Step ${index + 1}: ${item.title}${done ? " (completed)" : ""}`} className={`min-h-9 rounded-lg px-2.5 text-xs font-semibold transition ${active ? "bg-[#2E8234] text-white" : done ? "bg-green-50 text-[#247B2A] hover:bg-green-100" : "bg-slate-100 text-slate-400"} disabled:cursor-not-allowed`}>{index + 1}</button></li>; })}</ol></nav>;
}
function VerificationDialog({ dialogRef, verification, email, codeInput, onConfirm }) {
  return <dialog ref={dialogRef} aria-labelledby="partner-verification-title" aria-describedby="partner-code-hint" className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-3xl bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/50 backdrop:backdrop-blur-sm" onClose={() => verification.editCode("")}><form onSubmit={onConfirm} className="relative p-6 text-center sm:p-8"><button type="button" aria-label="Close verification" onClick={() => dialogRef.current.close()} className="absolute right-3 top-3 grid size-11 place-items-center rounded-full text-slate-500 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-green-700"><X aria-hidden="true" className="size-5" /></button><div className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-green-50 text-[#2E8234]"><MailCheck aria-hidden="true" className="size-7" /></div><h3 id="partner-verification-title" className="text-xl font-bold tracking-tight sm:text-2xl">Verify your email address</h3><p id="partner-code-hint" role="status" className="mt-2 text-sm leading-6 text-slate-600">{verification.busy === "send" ? "Sending a six-digit code to" : verification.sent ? "Enter the six-digit code sent to" : "Confirm your email address"}<strong className="block break-all font-semibold text-slate-900">{email}</strong></p>{verification.sent && <div className="mt-5"><label htmlFor="partner-code" className="sr-only">Email verification code</label><input ref={codeInput} id="partner-code" name="verificationCode" required type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" placeholder="000000" value={verification.code} readOnly={Boolean(verification.busy)} onChange={(event) => verification.editCode(event.target.value)} aria-invalid={Boolean(verification.error)} aria-describedby={verification.error ? "partner-email-error" : "partner-code-expiry"} className="h-14 w-full rounded-xl border border-slate-300 bg-white pl-[0.4em] text-center font-mono text-2xl font-semibold tracking-[0.4em] text-slate-900 outline-none placeholder:text-slate-300 focus:border-green-700 focus:ring-4 focus:ring-green-600/10" /><p id="partner-code-expiry" className="mt-3 text-xs text-slate-500">The code expires in 10 minutes.</p></div>}{verification.error && <p id="partner-email-error" role="alert" className="mt-3 text-sm text-red-700">{verification.error}</p>}{verification.sent || verification.busy ? <button type="submit" disabled={Boolean(verification.busy) || verification.code.length !== 6} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2E8234] px-4 py-3 font-semibold text-white transition hover:bg-[#256f2c] disabled:cursor-not-allowed disabled:opacity-60">{verification.busy ? <><LoaderCircle className="size-4 animate-spin" />{verification.busy === "send" ? "Sending code..." : "Verifying..."}</> : <>Verify &amp; continue <ArrowRight aria-hidden="true" className="size-4" /></>}</button> : <button type="button" onClick={verification.send} className="mt-5 min-h-12 w-full rounded-xl bg-[#2E8234] font-semibold text-white hover:bg-[#256f2c]">Try again</button>}<div className="mt-2 flex items-center justify-between gap-2 text-sm font-semibold"><button type="button" className="min-h-11 text-slate-600 hover:underline" onClick={() => { dialogRef.current.close(); document.getElementById("partner-profile")?.elements.email.focus(); }}>Edit email</button>{verification.sent && <button type="button" disabled={Boolean(verification.busy || verification.wait)} onClick={verification.send} className="min-h-11 text-[#247B2A] hover:underline disabled:text-slate-500 disabled:no-underline">{verification.wait ? `Resend in ${verification.wait}s` : "Resend code"}</button>}</div></form></dialog>;
}

const APPLICANT_TYPES = [
  { id: "individual", title: "Individual", description: "Independent sales professionals, business development agents, freelancers and referral partners." },
  { id: "company", title: "Company", description: "Sales-focused companies and agencies, including those managing Sub-Agent networks." },
];

function GetStartedStep({ values, verification, onChange, onBlur, errors, onContinue, onConfirmEmail, dialogRef, codeInput }) {
  return <form id="partner-profile" onSubmit={onContinue} className="space-y-7 px-5 py-7 sm:px-10 sm:py-8"><fieldset><legend className="mb-3 text-base font-bold text-slate-900">I am applying as<span aria-hidden="true" className="ml-1 text-red-600">*</span></legend><div className="grid gap-3 sm:grid-cols-2">{APPLICANT_TYPES.map(({ id, title, description }) => { const Icon = id === "company" ? Building2 : UserRound; const active = values.applicantType === id; return <label key={id} className={`flex min-h-20 cursor-pointer items-start gap-3 rounded-xl border p-3 transition focus-within:ring-2 focus-within:ring-green-700 focus-within:ring-offset-2 ${active ? "border-[#2E8234] bg-green-50/60" : "border-slate-200 bg-white hover:border-slate-300"}`}><input className="sr-only" type="radio" name="applicantType" value={id} checked={active} onChange={onChange} /><span className={`mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg ${active ? "bg-[#2E8234] text-white" : "bg-slate-100 text-slate-500"}`}><Icon aria-hidden="true" className="size-4" /></span><span><span className="block text-sm font-bold text-slate-900">{title}</span><span className="mt-1 block text-xs leading-5 text-slate-600">{description}</span></span></label>; })}</div></fieldset><fieldset><legend className="mb-4 text-base font-bold text-slate-900">Contact information</legend><div className="grid gap-5 sm:grid-cols-2"><Field label="Full name" name="fullName" value={values.fullName} onChange={onChange} onBlur={onBlur} error={errors.fullName} autoComplete="name" maxLength={120} required /><Field label="Email address" name="email" type="email" value={values.email} onChange={onChange} onBlur={onBlur} error={errors.email} autoComplete="email" maxLength={254} required hint="We send your verification code and application updates to this address." /></div></fieldset>{verification.token && <p role="status" className="flex items-center gap-2 text-sm font-semibold text-[#247B2A]"><BadgeCheck className="h-5 w-5" />Email verified. Continue to the next step.</p>}</form>;
}

function BusinessInformationStep({ values, onChange, onCategoryChange, onBlur, errors, country, onContinue }) {
  return <form id="partner-business" onSubmit={(event) => { event.preventDefault(); onContinue?.(); }} className="space-y-7 px-5 py-7 sm:px-10 sm:py-8" noValidate><fieldset><legend className="mb-4 text-base font-bold text-slate-900">Contact and location</legend><div className="grid gap-5 sm:grid-cols-2"><Field label="Full name" name="fullName" value={values.fullName} onChange={onChange} onBlur={onBlur} error={errors.fullName} autoComplete="name" maxLength={120} required /><label className={`${labelClass} min-w-0`}>Email address<span aria-hidden="true" className="ml-1 text-red-600">*</span><input className={`${inputClass} cursor-not-allowed bg-slate-50`} name="email" value={values.email} readOnly aria-readonly="true" autoComplete="email" /><span className="mt-1.5 block text-xs text-slate-500">Verified email. Change it on Step 1 if needed.</span></label><CountrySelect name="country" label="Country" value={values.country} onChange={onChange} onBlur={onBlur} error={errors.country} /><label className={`${labelClass} min-w-0`}>Phone number<span aria-hidden="true" className="ml-1 text-red-600">*</span><span className={`mt-2.5 flex min-h-[50px] items-center overflow-hidden rounded-xl border shadow-sm transition focus-within:border-[#36963D] focus-within:ring-4 focus-within:ring-[#36963D]/10 ${errors.phone ? "border-red-500" : "border-slate-200"} ${country ? "bg-white" : "bg-slate-50"}`}>{country && <span className="shrink-0 border-r border-slate-200 px-3 text-base font-semibold text-[#247B2A]">{country.code}</span>}<input name="phone" type="tel" required disabled={!country} autoComplete="tel-national" inputMode="tel" className="w-full min-w-0 bg-transparent px-3 py-3 text-base text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-500 disabled:cursor-not-allowed" value={values.phone} onChange={onChange} onBlur={onBlur} placeholder={country?.sample || "Select a country first"} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : country ? "phone-hint" : undefined} /></span>{country && !errors.phone && <span id="phone-hint" className="mt-1.5 block text-xs font-normal text-slate-600">Enter {country.minDigits === country.maxDigits ? country.maxDigits : `${country.minDigits}-${country.maxDigits}`} digits after {country.code}.</span>}{errors.phone && <span id="phone-error" role="alert" className="mt-1.5 block text-xs font-medium text-red-600">{errors.phone}</span>}</label><Field label="City" name="city" value={values.categoryData.city} onChange={onCategoryChange} onBlur={onBlur} error={errors.city} autoComplete="address-level2" maxLength={120} required /><Field label="State / region" name="stateRegion" value={values.categoryData.stateRegion} onChange={onCategoryChange} onBlur={onBlur} error={errors.stateRegion} autoComplete="address-level1" maxLength={120} /><label className={`${labelClass} sm:col-span-2`}>Business address<span className="font-normal text-slate-400"> (optional)</span><textarea className={`${inputClass} min-h-24 resize-y`} name="businessAddress" value={values.categoryData.businessAddress} onChange={onCategoryChange} onBlur={onBlur} maxLength={400} autoComplete="street-address" /></label><Field label="Current occupation or business activity" name="occupation" value={values.categoryData.occupation} onChange={onCategoryChange} onBlur={onBlur} error={errors.occupation} maxLength={160} autoComplete="organization-title" required /><Field label="LinkedIn or professional profile URL" name="profileUrl" type="url" value={values.categoryData.profileUrl} onChange={onCategoryChange} onBlur={onBlur} error={errors.profileUrl} placeholder="https://www.linkedin.com/in/your-profile" maxLength={300} required={false} /></div></fieldset>{values.applicantType === "company" && <fieldset><legend className="mb-1 text-base font-bold text-slate-900">Company information</legend><p className="mb-4 text-sm leading-6 text-slate-500">Provide the registered business details and the representative applying on its behalf.</p><div className="grid gap-5 sm:grid-cols-2">{AGENT_COMPANY_FIELDS.map((field) => <ConfiguredField key={field.id} field={field} name={field.id} value={values.categoryData[field.id]} onChange={onCategoryChange} onBlur={onBlur} error={errors[field.id]} required={Boolean(field.required)} />)}</div></fieldset>}</form>;
}
function ExperienceStep({ values, onChange, onBlur, errors, onContinue }) {
  return <form id="partner-experience" onSubmit={(event) => { event.preventDefault(); onContinue?.(); }} className="space-y-7 px-5 py-7 sm:px-10 sm:py-8" noValidate><fieldset><legend className="mb-1 text-base font-bold text-slate-900">Professional experience</legend><p className="mb-4 text-sm leading-6 text-slate-500">Tell us about your background and why you want to partner with Tech Solutionor.</p><div className="grid gap-5 sm:grid-cols-2">{AGENT_EXPERIENCE_FIELDS.map((field) => <ConfiguredField key={field.id} field={field} name={field.id} value={values.categoryData[field.id]} onChange={onChange} onBlur={onBlur} error={errors[field.id]} required={Boolean(field.required)} />)}</div></fieldset></form>;
}

function OpportunitiesStep({ values, onChange, onBlur, onMulti, errors, onContinue }) {
  return <form id="partner-opportunities" onSubmit={(event) => { event.preventDefault(); onContinue?.(); }} className="space-y-7 px-5 py-7 sm:px-10 sm:py-8" noValidate><fieldset><legend className="mb-1 text-base font-bold text-slate-900">Sales and business opportunities</legend><p className="mb-4 text-sm leading-6 text-slate-500">Describe the services, markets and referral volumes you expect to bring.</p><div className="grid gap-5 sm:grid-cols-2">{AGENT_OPPORTUNITY_FIELDS.map((field) => field.type === "multi" ? <MultiSelect key={field.id} field={field} values={values.categoryData[field.id]} onChange={onMulti} error={errors[field.id]} required={Boolean(field.required)} /> : <ConfiguredField key={field.id} field={field} name={field.id} value={values.categoryData[field.id]} onChange={onChange} onBlur={onBlur} error={errors[field.id]} required={Boolean(field.required)} />)}</div></fieldset></form>;
}

function NetworkStep({ values, onChange, onBlur, errors, onContinue }) {
  const data = values.categoryData;
  return <form id="partner-network" onSubmit={(event) => { event.preventDefault(); onContinue?.(); }} className="space-y-7 px-5 py-7 sm:px-10 sm:py-8" noValidate><fieldset><legend className="mb-1 text-base font-bold text-slate-900">Agent network</legend><p className="mb-4 text-sm leading-6 text-slate-500">These answers help us understand your sales network. They do not create any accounts or invitations.</p><div className="grid gap-5 sm:grid-cols-2">{AGENT_NETWORK_FIELDS.map((field) => <ConfiguredField key={field.id} field={field} name={field.id} value={data[field.id]} onChange={onChange} onBlur={onBlur} error={errors[field.id]} required={Boolean(field.required) || Boolean(field.requiredWhen && data[field.requiredWhen.field] === field.requiredWhen.equals)} />)}</div></fieldset><fieldset><legend className="mb-1 text-base font-bold text-slate-900">Professional references<span className="font-normal text-slate-400"> (optional)</span></legend><p className="mb-4 text-sm leading-6 text-slate-500">Add up to three references who can speak to your professional experience.</p><div className="space-y-6">{AGENT_REFERENCE_ROWS.map((row, index) => <div key={row.key} className="rounded-xl border border-slate-200 p-4"><p className="mb-3 text-sm font-bold text-slate-800">{row.label}</p><div className="grid gap-5 sm:grid-cols-3">{[row.nameId, row.companyId, row.contactId].map((id) => <ConfiguredField key={id} field={AGENT_CATEGORY_FIELD_BY_ID[id]} name={id} label={AGENT_CATEGORY_FIELD_BY_ID[id].label.replace("Reference ", "")} value={data[id]} onChange={onChange} onBlur={onBlur} error={errors[id]} required={false} />)}</div></div>)}</div></fieldset><fieldset><legend className="mb-4 text-base font-bold text-slate-900">Client references</legend><div className="grid gap-5 sm:grid-cols-2">{AGENT_CLIENT_REFERENCE_FIELDS.map((field) => <ConfiguredField key={field.id} field={field} name={field.id} value={data[field.id]} onChange={onChange} onBlur={onBlur} error={errors[field.id]} required={false} />)}</div></fieldset></form>;
}

function PayoutStep({ values, onChange, onBlur, errors, onSignatureChange, onContinue }) {
  return <form id="partner-payout" onSubmit={(event) => { event.preventDefault(); onContinue?.(); }} className="space-y-7 px-5 py-7 sm:px-10 sm:py-8" noValidate><fieldset><legend className="mb-4 flex items-center gap-2 text-base font-bold text-slate-900"><Landmark className="h-5 w-5 text-[#36963D]" />Bank details for partner payouts<span aria-hidden="true" className="text-red-600">*</span></legend><p className="mb-5 text-sm leading-6 text-slate-500">Provide the account that should receive eligible payouts. Double-check the account and routing details before submitting.</p><div className="grid gap-5 sm:grid-cols-2"><Field label="Bank name" name="bankName" value={values.bankName} onChange={onChange} onBlur={onBlur} error={errors.bankName} autoComplete="organization" required /><Field label="Account holder name" name="accountHolder" value={values.accountHolder} onChange={onChange} onBlur={onBlur} error={errors.accountHolder} autoComplete="name" required /><Field label="Account number" name="accountNumber" value={values.accountNumber} onChange={onChange} onBlur={onBlur} error={errors.accountNumber} autoComplete="off" required /><Field label="IBAN" name="iban" value={values.iban} onChange={onChange} onBlur={onBlur} error={errors.iban} autoComplete="off" required={false} /><Field label="SWIFT / BIC" name="swift" value={values.swift} onChange={onChange} onBlur={onBlur} error={errors.swift} autoComplete="off" required={false} /><CountrySelect name="bankCountry" label="Bank country" value={values.bankCountry} onChange={onChange} onBlur={onBlur} error={errors.bankCountry} /><Field label="Payout currency" name="currency" value={values.currency} onChange={onChange} onBlur={onBlur} error={errors.currency} placeholder="e.g. USD, AED, PKR" maxLength={3} required /></div></fieldset><fieldset className="min-w-0 space-y-3"><legend className="w-full border-t border-slate-100 pt-5 text-base font-bold text-slate-900">Acknowledgements</legend><a href="#partner-policies" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-green-800 underline underline-offset-4 lg:hidden">Review partner policies and agreement</a>{[{ name: "acceptsTerms", text: "I have read and agree to the partner policies and agreement." }, { name: "confirmsAuthority", text: values.applicantType === "company" ? "I am authorized to submit this application and provide payout details on behalf of the company." : "I confirm the information and payout account details are accurate and belong to me or are authorized for my use." }, { name: "acceptsPrivacy", text: "I understand my application and bank details will be used to review and administer this partnership application." }].map(({ name, text }) => <label key={name} className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-700"><input className="mt-1 h-4 w-4 shrink-0 accent-[#2E8234]" type="checkbox" name={name} checked={values[name]} onChange={onChange} /><span>{text}<span aria-hidden="true" className="ml-1 text-red-600">*</span></span></label>)}</fieldset><div><label className={labelClass}>Draw your full legal name as your electronic signature<span aria-hidden="true" className="ml-1 text-red-600">*</span></label><SignaturePad value={values.signature} onChange={onSignatureChange} onBlur={onSignatureChange} error={errors.signature} /></div><p className="text-xs leading-5 text-slate-500">Drawing your signature records your electronic acceptance of these application acknowledgements. A final partnership agreement may be sent separately for signature.</p></form>;
}
function displayValue(value) {
  if (Array.isArray(value)) return value.length ? value.join(", ") : "Not provided";
  if (typeof value === "string") return value.trim() ? value.trim() : "Not provided";
  if (value === true) return "Yes";
  if (value === false) return "No";
  return value === undefined || value === null ? "Not provided" : String(value);
}

function reviewSections(values) {
  const data = values.categoryData;
  const sections = [];
  const rowsFor = (fields) => fields.map((field) => ({ label: field.label, value: displayValue(field.id === "applicantType" ? values.applicantType : data[field.id]) }));
  sections.push({ key: "get-started", title: "Get started", step: 0, rows: [{ label: "Applicant type", value: values.applicantType === "company" ? "Company" : "Individual" }, { label: "Full name", value: displayValue(values.fullName) }, { label: "Email address", value: displayValue(values.email) }, { label: "Email verification", value: "Verified" }] });
  const contactRows = [{ label: "Phone number", value: values.phone ? `${values.country || ""} ${values.phone}`.trim() : "Not provided" }, { label: "Country", value: displayValue(values.country) }].concat(rowsFor(AGENT_COMMON_FIELDS.filter((field) => !["fullName", "phone", "country"].includes(field.id))));
  if (values.applicantType === "company") contactRows.push(...rowsFor(AGENT_COMPANY_FIELDS));
  sections.push({ key: "business-information", title: "Personal and business information", step: 1, rows: contactRows });
  sections.push({ key: "professional-experience", title: "Professional experience", step: 2, rows: rowsFor(AGENT_EXPERIENCE_FIELDS) });
  sections.push({ key: "sales-opportunities", title: "Sales and business opportunities", step: 3, rows: rowsFor(AGENT_OPPORTUNITY_FIELDS) });
  const networkRows = rowsFor(AGENT_NETWORK_FIELDS);
  const referenceRows = AGENT_REFERENCE_ROWS.map((row) => ({ label: row.label, value: [data[row.nameId], data[row.companyId], data[row.contactId]].some((item) => String(item || "").trim()) ? [data[row.nameId], data[row.companyId], data[row.contactId]].map((item) => item || "-").join(" | ") : "Not provided" }));
  sections.push({ key: "network-references", title: "Agent network and references", step: 4, rows: [...networkRows, ...referenceRows, ...rowsFor(AGENT_CLIENT_REFERENCE_FIELDS)] });
  sections.push({ key: "payout-agreement", title: "Payout and agreement", step: 5, rows: [{ label: "Bank name", value: displayValue(values.bankName) }, { label: "Account holder", value: displayValue(values.accountHolder) }, { label: "Account number", value: values.accountNumber ? `•••• ${values.accountNumber.slice(-4)}` : "Not provided" }, { label: "IBAN", value: values.iban ? `•••• ${values.iban.slice(-4)}` : "Not provided" }, { label: "SWIFT / BIC", value: displayValue(values.swift) }, { label: "Bank country", value: displayValue(values.bankCountry) }, { label: "Payout currency", value: displayValue(values.currency) }, { label: "Acknowledgements", value: [values.acceptsTerms, values.confirmsAuthority, values.acceptsPrivacy].every(Boolean) ? "Accepted" : "Incomplete" }, { label: "Electronic signature", value: values.signature ? "Signed" : "Not signed" }] });
  return sections;
}

function ReviewStep({ values, onEdit }) {
  const sections = reviewSections(values);
  return <div className="space-y-6 px-5 py-7 sm:px-10 sm:py-8"><p className="text-sm leading-6 text-slate-600">Review each section below. Use Edit to return to any step and update your answers before submitting.</p><div className="space-y-4">{sections.map((section) => <section key={section.key} aria-labelledby={`review-${section.key}`} className="rounded-2xl border border-slate-200"><div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 sm:px-5"><h3 id={`review-${section.key}`} className="text-sm font-bold text-slate-900">{section.title}</h3><button type="button" onClick={() => onEdit(section.step)} className="min-h-9 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-[#247B2A] transition hover:bg-green-50 focus-visible:ring-2 focus-visible:ring-green-700">Edit</button></div><dl className="grid gap-x-6 gap-y-3 px-4 py-4 sm:grid-cols-2 sm:px-5">{section.rows.map((row, index) => <div key={`${section.key}-${row.label}-${index}`} className="min-w-0"><dt className="text-[11px] font-bold uppercase tracking-wide text-slate-500">{row.label}</dt><dd className="mt-0.5 break-words text-sm text-slate-800">{row.value}</dd></div>)}</dl></section>)}</div></div>;
}

const STEP_FIELD_GROUPS = [
  ["applicantType", "fullName", "email"],
  ["fullName", "phone", "country", "city", "stateRegion", "businessAddress", "occupation", "profileUrl", "companyName", "businessType", "companySize", "representativeName", "representativeDesignation", "website", "yearEstablished", "registrationNumber"],
  AGENT_EXPERIENCE_FIELDS.map((field) => field.id),
  AGENT_OPPORTUNITY_FIELDS.map((field) => field.id),
  [...AGENT_NETWORK_FIELDS.map((field) => field.id), ...AGENT_REFERENCE_FIELDS.map((field) => field.id), ...AGENT_CLIENT_REFERENCE_FIELDS.map((field) => field.id)],
  [...AGENT_PAYOUT_FIELDS, "acceptsTerms", "confirmsAuthority", "acceptsPrivacy"],
];

function makeSubmissionToken() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  return `sub-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

export default function AgentPartnershipForm({ selectedCategory = null }) {
  const category = PARTNERSHIP_CATEGORY_BY_ID[AGENTS_CATEGORY_ID] || selectedCategory || null;
  const [values, setValues] = useState(() => ({ ...initialValues, categoryData: emptyCategoryValues() }));
  const [stepIndex, setStepIndex] = useState(0);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submissionId, setSubmissionId] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submissionToken] = useState(makeSubmissionToken);
  const verification = usePartnerEmail(values.email);
  const headerRef = useRef(null);
  const verificationDialog = useRef(null);
  const codeInput = useRef(null);
  const country = partnerCountry(values.country);

  useEffect(() => {
    if (verificationDialog.current?.open && verification.sent && !verification.busy) {
      codeInput.current?.focus();
      codeInput.current?.select();
    }
  }, [verification.sent, verification.busy]);

  const validateField = (id, value, next) => {
    if (next.applicantType === "individual" && AGENT_COMPANY_FIELD_IDS.includes(id)) return "";
    if (id === "applicantType") return ["individual", "company"].includes(value) ? "" : "Choose individual or company.";
    if (id === "fullName") return value.trim().length >= 2 ? "" : "Enter your full legal name.";
    if (id === "email") return value.trim() && isWorkEmail(value) ? "" : "Enter a valid email address, such as name@example.com.";
    if (id === "phone") { if (!value) return "This field is required."; const result = validatePartnerPhone(value, next.country); return result.valid ? "" : result.error; }
    if (id === "country") return value ? "" : "Select your country.";
    if (AGENT_PAYOUT_FIELDS.includes(id)) return validatePayoutField(id, value, next);
    if (["acceptsTerms", "confirmsAuthority", "acceptsPrivacy"].includes(id)) return value === true ? "" : "Please accept each acknowledgement before signing.";
    const field = AGENT_CATEGORY_FIELD_BY_ID[id];
    if (!field) return "";
    return validateAgentField(field, value, next.categoryData);
  };

  const setCategoryValue = (id, value) => setValues((current) => ({ ...current, categoryData: { ...current.categoryData, [id]: value } }));

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    if (name === "email") verification.reset();
    const nextValue = type === "checkbox" ? checked : value;
    setValues((current) => {
      const next = { ...current, [name]: nextValue };
      if (name === "country") { next.phone = ""; setTouched((t) => ({ ...t, phone: false })); setFieldErrors((e) => ({ ...e, phone: "" })); }
      if (name === "phone" && country) {
        const international = /^(\+|00)/.test(value.trim());
        const number = international ? nationalPhone(value, country) : value;
        if (number.startsWith("+")) { setFieldErrors((e) => ({ ...e, phone: "Use the dialing code for your selected country." })); setTouched((t) => ({ ...t, phone: true })); return { ...current, phone: "" }; }
        const digits = number.replace(/\D/g, "");
        if (digits.length > country.maxDigits && event.nativeEvent?.inputType === "insertText" && event.nativeEvent.data?.length === 1) return current;
        next.phone = digits.length === country.maxDigits + 1 && digits.startsWith("0") ? digits.slice(1) : digits.slice(0, country.maxDigits);
      }
      return next;
    });
    if (touched[name]) setFieldErrors((current) => ({ ...current, [name]: validateField(name, nextValue, values) }));
    if (error) setError("");
  };

  const handleCategoryChange = (event) => {
    const { name, value, type, checked } = event.target;
    const nextValue = type === "checkbox" ? checked : value;
    setCategoryValue(name, nextValue);
    if (touched[name]) setFieldErrors((current) => ({ ...current, [name]: validateField(name, nextValue, { ...values, categoryData: { ...values.categoryData, [name]: nextValue } }) }));
    if (error) setError("");
  };

  const handleMultiChange = (id, list) => {
    setCategoryValue(id, list);
    if (touched[id]) setFieldErrors((current) => ({ ...current, [id]: validateField(id, list, { ...values, categoryData: { ...values.categoryData, [id]: list } }) }));
    if (error) setError("");
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    if (!name) return;
    setTouched((current) => ({ ...current, [name]: true }));
    setFieldErrors((current) => ({ ...current, [name]: validateField(name, values[name], values) }));
  };

  const validateStep = (index, candidate = values) => {
    const ids = STEP_FIELD_GROUPS[index] || [];
    const nextErrors = {};
    for (const id of ids) {
      const raw = id in candidate ? candidate[id] : candidate.categoryData[id];
      const message = validateField(id, raw, candidate);
      if (message) nextErrors[id] = message;
    }
    setTouched((current) => ({ ...current, ...Object.fromEntries(ids.map((id) => [id, true])) }));
    setFieldErrors((current) => ({ ...current, ...Object.fromEntries(ids.map((id) => [id, nextErrors[id] || ""])) }));
    return Object.keys(nextErrors).length === 0;
  };

  const focusHeader = () => requestAnimationFrame(() => headerRef.current?.focus());

  const goTo = (index) => {
    if (index < 0 || index >= AGENT_STEPS.length || index > stepIndex) return;
    setStepIndex(index); setError(""); focusHeader();
  };

  const handleContinue = () => {
    if (submitting) return;
    if (!validateStep(stepIndex)) return;
    if (stepIndex === 0 && !verification.token) {
      if (verificationDialog.current && !verificationDialog.current.open) verificationDialog.current.showModal();
      if (!verification.sent) verification.send(); else codeInput.current?.focus();
      return;
    }
    setStepIndex((current) => Math.min(current + 1, AGENT_STEPS.length - 1));
    setError(""); focusHeader();
  };

  const confirmEmail = async (event) => {
    event.preventDefault();
    if (!verification.sent || verification.busy || verification.code.length !== 6) return;
    if (await verification.verify()) {
      if (!verificationDialog.current?.open) return;
      verificationDialog.current.close();
      setStepIndex(1); setError(""); focusHeader();
    }
  };

  const handleSignature = (signature) => {
    setValues((current) => ({ ...current, signature }));
    if (touched.signature) setFieldErrors((current) => ({ ...current, signature: validateField("signature", signature, values) }));
    if (error) setError("");
  };

  const buildPayload = () => {
    const data = {};
    for (const field of AGENT_CATEGORY_FIELDS) {
      if (values.applicantType === "individual" && AGENT_COMPANY_FIELD_IDS.includes(field.id)) continue;
      const raw = values.categoryData[field.id];
      const value = Array.isArray(raw) ? raw.join(", ") : typeof raw === "string" ? raw.trim() : raw;
      if (value !== "" && value !== undefined && value !== null) data[field.id] = value;
    }
    const payload = {
      categoryId: AGENTS_CATEGORY_ID, applicantType: values.applicantType, fullName: values.fullName, email: values.email, phone: values.phone, country: values.country,
      partnerModel: category?.model || "Agents & Companies",
      categoryData: data,
      bankName: values.bankName, accountHolder: values.accountHolder, accountNumber: values.accountNumber, iban: values.iban, swift: values.swift, bankCountry: values.bankCountry, currency: values.currency,
      signature: values.signature, acceptsTerms: values.acceptsTerms, confirmsAuthority: values.confirmsAuthority, acceptsPrivacy: values.acceptsPrivacy,
      emailVerificationToken: verification.token, submissionToken,
    };
    if (values.applicantType === "company") {
      payload.companyName = data.companyName; payload.jobTitle = data.representativeDesignation; payload.website = data.website;
      payload.companyProfile = { city: data.city, stateRegion: data.stateRegion, businessAddress: data.businessAddress, businessType: data.businessType, companySize: data.companySize, registrationNumber: data.registrationNumber, representativeDesignation: data.representativeDesignation, representativeName: data.representativeName, yearEstablished: data.yearEstablished };
    } else {
      payload.individualProfile = { city: data.city, stateRegion: data.stateRegion, businessAddress: data.businessAddress, occupation: data.occupation, professionalProfile: data.profileUrl || "", preferredBusinessMarket: data.targetIndustries || "" };
    }
    return payload;
  };

  const submitApplication = async () => {
    if (submitting) return;
    for (let index = 0; index < AGENT_STEPS.length - 1; index += 1) {
      if (!validateStep(index)) { setStepIndex(index); setError("Please complete the highlighted fields before submitting."); focusHeader(); return; }
    }
    setSubmitting(true); setError("");
    try {
      const response = await fetch("/api/partner-applications", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(buildPayload()) });
      const result = await response.json();
      if (result.code === "EMAIL_VERIFICATION_REQUIRED") { verification.reset(result.error); setStepIndex(0); return; }
      if (!response.ok || !result.ok) throw new Error(result.error || "We could not submit your application. Please try again.");
      setSubmissionId(result.id || ""); setSuccess(true);
    } catch (submitError) {
      setError(submitError.message || "We could not submit your application. Please try again.");
    } finally { setSubmitting(false); }
  };

  if (success) return <ApplicationConfirmation category={category} applicantType={values.applicantType} applicationId={submissionId} />;

  const step = AGENT_STEPS[stepIndex];
  const isPayout = step.id === "payout-agreement";
  const isReview = step.id === "review-submit";
  const continueDisabled = submitting;

  return <section id="partner-inquiries" className="w-full bg-white py-12 font-jakarta sm:py-16 lg:py-20"><div className="mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12 lg:px-8">{isPayout ? <PartnerPolicies /> : <PartnerIntro category={category} stepIndex={stepIndex} steps={AGENT_STEPS} />}<div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_16px_50px_rgba(15,23,42,0.07)] sm:rounded-[26px]"><div ref={headerRef} tabIndex={-1} className="scroll-mt-28 border-b border-slate-100 bg-white px-5 py-6 outline-none sm:px-10"><div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.12em] text-[#247B2A]"><span>Application - Step {stepIndex + 1} of {AGENT_STEPS.length}</span><Stepper steps={AGENT_STEPS} current={stepIndex} onSelect={goTo} /></div><h3 className="mt-2 font-display text-xl uppercase tracking-tight text-slate-900 sm:text-2xl">{step.title}</h3><p className="mt-1 text-sm text-slate-600">{step.description}</p><p className="mt-2 text-xs text-slate-500">Selected program: <span className="font-semibold text-slate-700">{category?.title || "Agents & Companies"}</span></p></div><div>{stepIndex === 0 && <GetStartedStep values={values} verification={verification} onChange={handleChange} onBlur={handleBlur} errors={fieldErrors} onContinue={handleContinue} onConfirmEmail={confirmEmail} dialogRef={verificationDialog} codeInput={codeInput} />}{step.id === "business-information" && <BusinessInformationStep values={values} onChange={handleChange} onCategoryChange={handleCategoryChange} onBlur={handleBlur} errors={fieldErrors} country={country} onContinue={handleContinue} />}{step.id === "professional-experience" && <ExperienceStep values={values} onChange={handleCategoryChange} onBlur={handleBlur} errors={fieldErrors} onContinue={handleContinue} />}{step.id === "sales-opportunities" && <OpportunitiesStep values={values} onChange={handleCategoryChange} onBlur={handleBlur} onMulti={handleMultiChange} errors={fieldErrors} onContinue={handleContinue} />}{step.id === "network-references" && <NetworkStep values={values} onChange={handleCategoryChange} onBlur={handleBlur} errors={fieldErrors} onContinue={handleContinue} />}{isPayout && <PayoutStep values={values} onChange={handleChange} onBlur={handleBlur} errors={fieldErrors} onSignatureChange={handleSignature} onContinue={handleContinue} />}{isReview && <ReviewStep values={values} onEdit={goTo} />}</div><div className="flex flex-col gap-3 border-t border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-10">{error ? <p role="alert" className="flex items-start gap-2 text-sm text-red-700"><CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />{error}</p> : <span />}<div className="flex flex-col-reverse gap-3 sm:flex-row">{stepIndex > 0 && <button type="button" onClick={() => goTo(stepIndex - 1)} disabled={submitting} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"><ArrowLeft className="h-4 w-4" /> Back</button>}{isReview ? <button type="button" onClick={submitApplication} disabled={submitting} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#2E8234] px-6 py-3 font-semibold text-white transition hover:bg-[#256f2c] disabled:cursor-wait disabled:opacity-70">{submitting ? <><LoaderCircle className="h-4 w-4 animate-spin" /> Sending application...</> : <>Submit application <FileSignature className="h-4 w-4" /></>}</button> : <button type="button" onClick={handleContinue} disabled={continueDisabled} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#2E8234] px-6 py-3 font-semibold text-white transition hover:bg-[#256f2c] focus:ring-4 focus:ring-[#36963D]/25">{verification.token && stepIndex === 0 ? <><BadgeCheck className="h-4 w-4" /> Continue <ArrowRight aria-hidden="true" className="h-4 w-4" /></> : <>Continue <ArrowRight aria-hidden="true" className="h-4 w-4" /></>}</button>}</div></div></div><VerificationDialog dialogRef={verificationDialog} verification={verification} email={values.email} codeInput={codeInput} onConfirm={confirmEmail} /></div></section>;
}