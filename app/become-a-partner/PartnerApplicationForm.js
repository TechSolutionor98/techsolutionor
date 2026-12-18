"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BadgeCheck, Building2, ChevronDown, CircleAlert, Clock3, Eraser, FileSignature, Landmark, LoaderCircle, ShieldCheck, UserRound, MailCheck, X } from "lucide-react";
import { COUNTRY_DIAL_CODES } from "@/lib/country-phone";
import { isWorkEmail, nationalPhone, partnerCountry, validatePartnerPhone } from "@/lib/partner-profile";
import usePartnerEmail from "./usePartnerEmail";

const initialForm = {
  applicantType: "individual",
  fullName: "",
  email: "",
  phone: "",
  country: "",
  companyName: "",
  jobTitle: "",
  website: "",
  partnerModel: "Agency & Referral Partner",
  bankName: "",
  accountHolder: "",
  accountNumber: "",
  iban: "",
  swift: "",
  bankCountry: "",
  currency: "",
  signature: "",
  acceptsTerms: false,
  confirmsAuthority: false,
  acceptsPrivacy: false,
};

const inputClass = "mt-2.5 min-h-[50px] w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#36963D] focus:ring-4 focus:ring-[#36963D]/10";
const labelClass = "block text-sm font-semibold leading-5 text-slate-700";

function CountrySelect({ name, label, value, onChange, onBlur, error }) {
  const bank = name === "bankCountry";
  return (
    <label className={`${labelClass} min-w-0`}>
      {label}<span aria-hidden="true" className="ml-1 text-red-600">*</span>
      <select className={inputClass} name={name} value={value} onChange={onChange} onBlur={onBlur}
        required autoComplete={bank ? "off" : "country-name"} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined}>
        <option value="">{bank ? "Select bank country" : "Select your country"}</option>
        {COUNTRY_DIAL_CODES.map((country) => <option key={country.iso} value={country.name}>{country.name}</option>)}
      </select>
      {error && <span id={`${name}-error`} className="mt-1.5 block text-xs font-medium text-red-600">{error}</span>}
    </label>
  );
}

const partnerPolicies = [
  ["Review and approval", "Submitting this application is a request to join the Tech Solutionor Partner Network. It does not guarantee acceptance, a commission rate, exclusivity, or a project. The partnership begins only after Tech Solutionor confirms approval and both parties sign a final written agreement."],
  ["Referrals and fees", "Referral eligibility, commission percentage, attribution, payment timing, currency, taxes, refunds, and any recurring commission are governed by the written terms agreed for the specific partnership. No commission is earned on unapproved, cancelled, refunded, or unpaid work unless the final agreement says otherwise."],
  ["Confidentiality and conduct", "I will protect non-public business, customer, pricing, and technical information, use it only for the partnership, obtain permission before making commitments or using Tech Solutionor branding, and comply with applicable laws and customer confidentiality obligations."],
  ["Bank information", "I confirm I am authorized to provide the payout details in this application. Tech Solutionor may use them to verify and process approved partner payments and restrict access to personnel who need them for partnership administration."],
  ["Changes and termination", "Either party may decline or end a proposed relationship subject to the final written agreement and applicable law. Any approved payment obligations already accrued will be handled under that agreement."],
];

function PartnerIntroduction({ agentPartnership }) {
  return (
    <aside aria-labelledby="partner-intro-title" className="min-w-0 pr-11 sm:pr-9 lg:pr-0 lg:pt-6">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#247B2A]">
        <ShieldCheck aria-hidden="true" className="size-5 shrink-0" />
        {agentPartnership ? "Tech Solutionor Agent Partnership" : "Tech Solutionor Partner Network"}
      </div>
      <h2 id="partner-intro-title" className="mt-4 text-balance font-display text-3xl uppercase leading-[1.02] tracking-tight text-slate-900 sm:text-4xl">
        {agentPartnership ? <>Apply for <span className="block text-[#247B2A]">agent partnership</span></> : "Start your partnership application"}
      </h2>
      <p className="mt-3 max-w-md text-base leading-7 text-slate-600">
        Apply as an individual or on behalf of your company. We’ll email you whenever your application status changes.
      </p>
      <ol className="mt-7 space-y-6">
        <li className="relative flex gap-4 before:absolute before:bottom-[-24px] before:left-5 before:top-10 before:w-px before:bg-green-200" aria-current="step">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#2E8234] text-white"><MailCheck aria-hidden="true" className="size-5" /></span>
          <div>
            <h3 className="font-bold text-slate-900">Verify your work email</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">Enter your contact details, then use the six-digit code we send to your inbox.</p>
          </div>
        </li>
        <li className="flex gap-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-green-50 text-[#247B2A]"><FileSignature aria-hidden="true" className="size-5" /></span>
          <div>
            <h3 className="font-bold text-slate-900">Review and sign</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">Add your payout details, review the partner policies and draw your signature.</p>
          </div>
        </li>
      </ol>
      <p className="mt-6 text-xs text-slate-600">Fields marked <span className="font-bold text-red-600">*</span> are required.</p>
    </aside>
  );
}

function PartnerPolicies() {
  return (
    <aside id="partner-policies" aria-labelledby="policies-heading" tabIndex={-1}
      className="min-w-0 scroll-mt-28 pr-11 outline-none focus-visible:ring-2 focus-visible:ring-green-700 sm:pr-9 lg:pr-0 lg:pt-6">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#247B2A]">
        <ShieldCheck className="size-5" aria-hidden="true" /> Important notes
      </div>
      <h2 id="policies-heading" className="mt-3 font-display text-xl uppercase tracking-tight text-slate-900 sm:text-2xl">
        Partner policies and agreement<span aria-hidden="true" className="ml-1 text-red-600">*</span>
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">Review each policy before signing your application.</p>
      <div className="mt-4 divide-y divide-slate-100">
        {partnerPolicies.map(([title, text], index) => (
          <details key={title} className="group" open={index === 0}>
            <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 py-3 text-sm font-semibold text-slate-800 hover:text-green-800 [&::-webkit-details-marker]:hidden">
              <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-lg bg-green-50 text-xs text-green-800">{index + 1}</span>
              {title}
              <ChevronDown aria-hidden="true" className="ml-auto size-4 shrink-0 text-slate-500 group-open:rotate-180" />
            </summary>
            <p className="pb-4 text-sm leading-6 text-slate-600">{text}</p>
          </details>
        ))}
      </div>
      <p className="mt-4 text-xs leading-5 text-slate-600">These notes summarize the application terms. The final company-approved partnership agreement governs the relationship.</p>
    </aside>
  );
}

function ApplicationConfirmation({ agentPartnership }) {
  const card = useRef(null);
  useEffect(() => {
    card.current.focus({ preventScroll: true });
    card.current.scrollIntoView({ block: "center", behavior: "instant" });
  }, []);

  return (
    <section id="partner-inquiries" className="grid min-h-[calc(100svh-6rem)] place-items-center bg-[#faf9f8] px-4 py-12 font-jakarta sm:py-14">
      <div ref={card} tabIndex={-1} role="region" aria-labelledby="review-heading" aria-describedby="review-message"
        className="w-full max-w-2xl scroll-mt-24 rounded-3xl border border-stone-200/70 bg-white px-9 py-12 text-center outline-none sm:px-16 sm:py-[84px]">
        <div className="mx-auto grid size-20 place-items-center rounded-full bg-[#fceee5] text-[#cf5114] sm:size-24">
          <Clock3 aria-hidden="true" className="size-11 sm:size-12" />
        </div>
        <h2 id="review-heading" className="mt-7 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Application Under Review</h2>
        <p id="review-message" className="mx-auto mt-5 max-w-[490px] text-pretty leading-7 text-slate-600 sm:text-xl sm:leading-[30px]">
          Your {agentPartnership ? "agent" : "partnership"} application has been submitted and is under review. Our team will contact you by email with the next steps.
        </p>
        <Link href="/" className="mt-9 inline-flex min-h-12 items-center rounded-2xl border border-slate-300 px-6 py-3 font-medium text-slate-900 transition hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-green-700 sm:min-h-[60px] sm:text-xl">
          Back to home
        </Link>
      </div>
    </section>
  );
}

function SignaturePad({ value, onChange, onBlur, error }) {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const hasInkRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(bounds.width * ratio);
      canvas.height = Math.round(bounds.height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.lineWidth = 2.5;
      context.lineCap = "round";
      context.lineJoin = "round";
      if (value) {
        const image = new Image();
        image.onload = () => context.drawImage(image, 0, 0, bounds.width, bounds.height);
        image.src = value;
      }
    };
    resizeCanvas();
    const observer = new ResizeObserver(resizeCanvas);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [value]);

  const position = (event) => {
    const bounds = canvasRef.current.getBoundingClientRect();
    return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
  };

  const startDrawing = (event) => {
    event.preventDefault();
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!hasInkRef.current) context.clearRect(0, 0, canvas.width, canvas.height);
    drawingRef.current = true;
    canvas.setPointerCapture(event.pointerId);
    const point = position(event);
    context.beginPath();
    context.moveTo(point.x, point.y);
    context.lineTo(point.x + 0.1, point.y + 0.1);
    context.stroke();
    hasInkRef.current = true;
  };

  const draw = (event) => {
    if (!drawingRef.current) return;
    event.preventDefault();
    const point = position(event);
    const context = canvasRef.current.getContext("2d");
    context.lineTo(point.x, point.y);
    context.stroke();
  };

  const finishDrawing = (event) => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    const signature = canvasRef.current.toDataURL("image/png");
    onChange(signature);
    onBlur(signature);
  };

  const clearSignature = () => {
    hasInkRef.current = false;
    drawingRef.current = false;
    const canvas = canvasRef.current;
    canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
    onChange("");
    onBlur("");
  };

  return (
    <div>
      <div className={`mt-2.5 overflow-hidden rounded-xl border bg-white shadow-sm transition focus-within:ring-4 ${error ? "border-red-500 focus-within:ring-red-500/10" : "border-slate-200 focus-within:border-[#36963D] focus-within:ring-[#36963D]/10"}`}>
        <canvas
          ref={canvasRef}
          aria-label="Draw your full legal name as your electronic signature"
          aria-describedby={error ? "signature-error signature-instructions" : "signature-instructions"}
          aria-invalid={Boolean(error)}
          className="block h-36 w-full touch-none cursor-crosshair sm:h-40"
          onPointerDown={startDrawing}
          onPointerMove={draw}
          onPointerUp={finishDrawing}
          onPointerCancel={finishDrawing}
        />
        <div className="flex items-center justify-between border-t border-slate-100 px-3 py-2">
          <span className="text-xs text-slate-400">Sign here using your mouse or finger</span>
          <button type="button" onClick={clearSignature} disabled={!value} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40">
            <Eraser className="h-3.5 w-3.5" /> Clear
          </button>
        </div>
      </div>
      {error && <span id="signature-error" role="alert" className="mt-1.5 block text-xs font-medium text-red-600">{error}</span>}
      <p id="signature-instructions" className="mt-2 text-xs leading-5 text-slate-500">Draw your signature in the box. You can clear it and sign again before submitting.</p>
    </div>
  );
}

function Field({ label, name, value, onChange, onBlur, error, required = true, type = "text", autoComplete, inputMode, placeholder }) {
  return (
    <label className={labelClass}>
      {label}{required ? <span aria-hidden="true" className="ml-1 text-red-600">*</span> : <span className="font-normal text-slate-400"> (optional)</span>}
      <input className={`${inputClass} ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500/10" : ""}`} name={name} value={value} onChange={onChange} onBlur={onBlur} required={required} type={type} autoComplete={autoComplete} inputMode={inputMode} placeholder={placeholder} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} />
      {error && <span id={`${name}-error`} className="mt-1.5 block text-xs font-medium text-red-600">{error}</span>}
    </label>
  );
}

function validateField(name, rawValue, form) {
  const value = typeof rawValue === "string" ? rawValue.trim() : rawValue;
  const requiredFields = ["fullName", "email", "phone", "country"];
  if (form.applicantType === "company") requiredFields.push("companyName", "jobTitle");
  if (name === "signature") return /^data:image\/png;base64,[A-Za-z0-9+/]+=*$/.test(value) ? "" : "Draw your signature in the box above before submitting.";
  if (name === "email" && value && !isWorkEmail(value)) return "Enter a valid email address, such as name@example.com.";
  if (name === "phone" && value) {
    const result = validatePartnerPhone(value, form.country);
    if (!result.valid) return result.error;
  }
  if (name === "website" && value) {
    try {
      const url = new URL(value);
      if (!["http:", "https:"].includes(url.protocol) || !url.hostname.includes(".")) throw new Error("Invalid website");
    } catch {
      return "Enter a full website address, such as https://example.com.";
    }
  }
  if (name === "currency" && value && !/^[A-Za-z]{3}$/.test(value)) return "Enter a 3-letter currency code, such as USD, AED, or PKR.";
  if (name === "iban" && value && !isValidIban(value)) return "Enter a valid IBAN, or leave it blank if your bank does not use one.";
  if (name === "swift" && value && !/^[A-Za-z0-9]{8}(?:[A-Za-z0-9]{3})?$/.test(value)) return "Enter an 8 or 11 character SWIFT/BIC code, or leave it blank.";
  if (requiredFields.includes(name) && !value) return "This field is required.";
  if (name === "fullName" && value && value.length < 2) return "Enter your full legal name.";
  if (["bankName", "accountHolder", "accountNumber", "bankCountry", "currency"].includes(name) && !value) return "This field is required.";
  if (name === "accountNumber" && value && value.replace(/[^a-zA-Z0-9]/g, "").length < 4) return "Enter at least 4 letters or numbers.";
  return "";
}

function isValidIban(value) {
  const iban = value.replace(/\s/g, "").toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(iban)) return false;
  const rearranged = iban.slice(4) + iban.slice(0, 4);
  let remainder = 0;
  for (const character of rearranged) {
    const digits = /[A-Z]/.test(character) ? String(character.charCodeAt(0) - 55) : character;
    for (const digit of digits) remainder = (remainder * 10 + Number(digit)) % 97;
  }
  return remainder === 1;
}

export default function PartnerApplicationForm({ agentPartnership = false }) {
  const [form, setForm] = useState(initialForm);
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [touchedFields, setTouchedFields] = useState({});

  const country = partnerCountry(form.country);
  const verification = usePartnerEmail(form.email);
  const headerRef = useRef(null);
  const verificationDialog = useRef(null);
  const codeInput = useRef(null);

  useEffect(() => {
    if (verificationDialog.current?.open && verification.sent && !verification.busy) {
      codeInput.current?.focus();
      codeInput.current?.select();
    }
  }, [verification.sent, verification.busy]);

  const update = (event) => {
    const { name, value, type, checked } = event.target;
    if (name === "email") verification.reset();
    const next = { ...form, [name]: type === "checkbox" ? checked : value };
    if (name === "country") {
      next.phone = "";
      setTouchedFields((current) => ({ ...current, phone: false }));
      setFieldErrors((current) => ({ ...current, phone: "" }));
    }
    if (name === "phone" && country) {
      // Normalize a pasted international number before limiting national digits.
      const international = /^(\+|00)/.test(value.trim());
      const number = international ? nationalPhone(value, country) : value;
      if (number.startsWith("+")) {
        setFieldErrors((current) => ({ ...current, phone: "Use the dialing code for your selected country." }));
        setTouchedFields((current) => ({ ...current, phone: true }));
        setForm({ ...form, phone: "" });
        return;
      }
      const digits = number.replace(/\D/g, "");
      if (digits.length > country.maxDigits && event.nativeEvent.inputType === "insertText" && event.nativeEvent.data?.length === 1) return;
      next.phone = digits.length === country.maxDigits + 1 && digits.startsWith("0")
        ? digits.slice(1) : digits.slice(0, country.maxDigits);
    }
    setForm(next);
    if (touchedFields[name]) {
      setFieldErrors((current) => ({ ...current, [name]: validateField(name, next[name], next) }));
    }
    if (error) setError("");
  };

  const validateAndMark = (name, value = form[name]) => {
    setTouchedFields((current) => ({ ...current, [name]: true }));
    setFieldErrors((current) => ({ ...current, [name]: validateField(name, value, form) }));
  };

  const validateFields = (names) => {
    const nextErrors = {};
    for (const name of names) {
      const message = validateField(name, form[name], form);
      if (message) nextErrors[name] = message;
    }
    setTouchedFields((current) => ({ ...current, ...Object.fromEntries(names.map((name) => [name, true])) }));
    setFieldErrors((current) => ({ ...current, ...Object.fromEntries(names.map((name) => [name, nextErrors[name] || ""])) }));
    return Object.keys(nextErrors).length === 0;
  };

  const changeStep = (nextStep) => {
    setStep(nextStep);
    setError("");
    requestAnimationFrame(() => headerRef.current?.focus());
  };

  const continueToTerms = (event) => {
    event.preventDefault();
    const profileFields = ["fullName", "email", "country", "phone", ...(form.applicantType === "company" ? ["companyName", "jobTitle", "website"] : [])];
    if (!validateFields(profileFields) || !event.currentTarget.reportValidity()) return;
    if (verification.token) {
      changeStep(2);
      return;
    }
    verificationDialog.current.showModal();
    if (!verification.sent) verification.send();
    else codeInput.current?.focus();
  };

  const confirmEmail = async (event) => {
    event.preventDefault();
    if (!verification.sent || verification.busy || verification.code.length !== 6) return;
    if (await verification.verify()) {
      if (!verificationDialog.current?.open) return;
      verificationDialog.current.close();
      changeStep(2);
    }
  };

  const submitApplication = async (event) => {
    event.preventDefault();
    const payoutFields = ["bankName", "accountHolder", "accountNumber", "iban", "swift", "bankCountry", "currency", "signature"];
    if (!validateFields(payoutFields) || !event.currentTarget.reportValidity()) return;
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/partner-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          phone: validatePartnerPhone(form.phone, form.country).formattedPhone,
          partnerModel: agentPartnership ? "Agent Partnership" : form.partnerModel,
          emailVerificationToken: verification.token,
        }),
      });
      const result = await response.json();
      if (result.code === "EMAIL_VERIFICATION_REQUIRED") {
        verification.reset(result.error);
        changeStep(1);
        return;
      }
      if (!response.ok || !result.ok) throw new Error(result.error || "We couldn't submit your application. Please try again.");
      setSuccess(true);
    } catch (submitError) {
      setError(submitError.message || "We couldn't submit your application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) return <ApplicationConfirmation agentPartnership={agentPartnership} />;

  return (
    <section id="partner-inquiries" className="w-full bg-white py-12 font-jakarta sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12 lg:px-8">
        {step === 2 ? <PartnerPolicies /> : <PartnerIntroduction agentPartnership={agentPartnership} />}

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_16px_50px_rgba(15,23,42,0.07)] sm:rounded-[26px]">
            <div ref={headerRef} tabIndex={-1} className="scroll-mt-28 border-b border-slate-100 bg-white px-5 py-6 outline-none sm:px-10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.12em] text-[#247B2A]">
                    Application · Step {step} of 2
                    <span aria-hidden="true" className="flex gap-1">
                      <span className="h-1.5 w-6 rounded-full bg-[#36963D]" />
                      <span className={`h-1.5 w-6 rounded-full ${step === 2 ? "bg-[#36963D]" : "bg-slate-200"}`} />
                    </span>
                  </p>
                  <h3 className="mt-1.5 font-display text-xl uppercase tracking-tight text-slate-900 sm:text-2xl">{step === 1 ? "Your profile" : "Payout & agreement"}</h3>
                  <p className="mt-1 text-sm text-slate-600">{step === 1 ? "Enter your details and verify your email." : "Add payout details and review the application terms."}</p>
                </div>
                {step === 1 && (
                  <fieldset className="min-w-0 shrink-0">
                    <legend className={`${labelClass} mb-2`}>I am applying as<span aria-hidden="true" className="ml-1 text-red-600">*</span></legend>
                    <div className="grid grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
                      {[{ id: "individual", title: "Individual", Icon: UserRound }, { id: "company", title: "Company", Icon: Building2 }].map(({ id, title, Icon }) => (
                        <label key={id} className={`flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 text-sm font-semibold transition focus-within:ring-2 focus-within:ring-green-700 focus-within:ring-offset-2 sm:px-3 ${form.applicantType === id ? "bg-[#2E8234] text-white shadow-sm" : "text-slate-600 hover:bg-white"}`}>
                          <input className="sr-only" form="partner-profile" type="radio" name="applicantType" value={id} checked={form.applicantType === id} required onChange={update} />
                          <Icon aria-hidden="true" className="h-4 w-4" />{title}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}
              </div>
            </div>
            {step === 1 ? <form id="partner-profile" onSubmit={continueToTerms} className="space-y-6 px-5 py-7 sm:px-10 sm:py-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full legal name" name="fullName" value={form.fullName} onChange={update} onBlur={() => validateAndMark("fullName")} error={fieldErrors.fullName} autoComplete="name" />
                <Field label="Work email" name="email" value={form.email} onChange={update} onBlur={() => validateAndMark("email")} error={fieldErrors.email} type="email" autoComplete="email" />
                <CountrySelect name="country" label="Country of residence / registration" value={form.country} onChange={update} onBlur={() => validateAndMark("country")} error={fieldErrors.country} />
                <label className={`${labelClass} min-w-0`}>
                  Phone number<span aria-hidden="true" className="ml-1 text-red-600">*</span>
                  <span className={`mt-2.5 flex min-h-[50px] items-center overflow-hidden rounded-xl border shadow-sm transition focus-within:border-[#36963D] focus-within:ring-4 focus-within:ring-[#36963D]/10 ${fieldErrors.phone ? "border-red-500" : "border-slate-200"} ${country ? "bg-white" : "bg-slate-50"}`}>
                    {country && <span className="shrink-0 border-r border-slate-200 px-3 text-base font-semibold text-[#247B2A]">{country.code}</span>}
                    <input name="phone" type="tel" required disabled={!country} autoComplete="tel-national" inputMode="tel"
                      className="w-full min-w-0 bg-transparent px-3 py-3 text-base text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-500 disabled:cursor-not-allowed"
                      value={form.phone} onChange={update} onBlur={() => validateAndMark("phone")}
                      placeholder={country?.sample || "Select a country first"} aria-invalid={Boolean(fieldErrors.phone)} aria-describedby={fieldErrors.phone ? "phone-error" : country ? "phone-hint" : undefined} />
                  </span>
                  {country && !fieldErrors.phone && <span id="phone-hint" className="mt-1.5 block text-xs font-normal text-slate-600">
                    Enter {country.minDigits === country.maxDigits ? country.maxDigits : `${country.minDigits}–${country.maxDigits}`} digits after {country.code}.
                  </span>}
                  {fieldErrors.phone && <span id="phone-error" className="mt-1.5 block text-xs font-medium text-red-600">{fieldErrors.phone}</span>}
                </label>
                {form.applicantType === "company" && <>
                  <Field label="Registered company name" name="companyName" value={form.companyName} onChange={update} onBlur={() => validateAndMark("companyName")} error={fieldErrors.companyName} autoComplete="organization" />
                  <Field label="Your role in the company" name="jobTitle" value={form.jobTitle} onChange={update} onBlur={() => validateAndMark("jobTitle")} error={fieldErrors.jobTitle} autoComplete="organization-title" />
                  <div className="sm:col-span-2"><Field label="Company website" name="website" value={form.website} onChange={update} onBlur={() => validateAndMark("website")} error={fieldErrors.website} required={false} type="url" placeholder="https://example.com" /></div>
                </>}
                {!agentPartnership && <label className={`${labelClass} sm:col-span-2`}>Preferred partnership model<select className={inputClass} name="partnerModel" value={form.partnerModel} onChange={update}><option>Agency & Referral Partner</option><option>White-Label Co-Engineering</option><option>Technology & Cloud Integration</option><option>Regional Reseller & Channel Partner</option></select></label>}
              </div>
              <div className="flex flex-wrap items-center justify-end gap-4 border-t border-slate-100 pt-5">
                {verification.token && <p role="status" className="mr-auto flex items-center gap-2 text-sm font-semibold text-[#247B2A]"><BadgeCheck className="h-5 w-5" />Work email verified</p>}
                {verification.error && !verification.sent && <p role="alert" className="mr-auto text-sm text-red-700">{verification.error}</p>}
                <button type="submit" aria-haspopup={verification.token ? undefined : "dialog"}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2E8234] px-6 py-3 font-semibold text-white transition hover:bg-[#256f2c] focus:ring-4 focus:ring-[#36963D]/25 sm:w-auto">
                  Continue <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </form> : <form onSubmit={submitApplication} className="space-y-7 px-6 py-7 sm:px-10 sm:py-9">
              <fieldset><legend className="mb-4 flex items-center gap-2 text-base font-bold text-slate-900"><Landmark className="h-5 w-5 text-[#36963D]" /> Bank details for partner payouts<span aria-hidden="true" className="text-red-600">*</span></legend><p className="mb-5 text-sm leading-6 text-slate-500">Provide the account that should receive eligible payouts. Double-check the account and routing details before submitting.</p>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Bank name" name="bankName" value={form.bankName} onChange={update} onBlur={() => validateAndMark("bankName")} error={fieldErrors.bankName} autoComplete="organization" />
                  <Field label="Account holder name" name="accountHolder" value={form.accountHolder} onChange={update} onBlur={() => validateAndMark("accountHolder")} error={fieldErrors.accountHolder} autoComplete="name" />
                  <Field label="Account number" name="accountNumber" value={form.accountNumber} onChange={update} onBlur={() => validateAndMark("accountNumber")} error={fieldErrors.accountNumber} autoComplete="off" />
                  <Field label="IBAN" name="iban" value={form.iban} onChange={update} onBlur={() => validateAndMark("iban")} error={fieldErrors.iban} required={false} autoComplete="off" />
                  <Field label="SWIFT / BIC" name="swift" value={form.swift} onChange={update} onBlur={() => validateAndMark("swift")} error={fieldErrors.swift} required={false} autoComplete="off" />
                  <CountrySelect name="bankCountry" label="Bank country" value={form.bankCountry} onChange={update} onBlur={() => validateAndMark("bankCountry")} error={fieldErrors.bankCountry} />
                  <Field label="Payout currency" name="currency" value={form.currency} onChange={update} onBlur={() => validateAndMark("currency")} error={fieldErrors.currency} placeholder="e.g. USD, AED, PKR" />
                </div>
              </fieldset>
              <fieldset className="min-w-0 space-y-3">
                <legend className="w-full border-t border-slate-100 pt-5 text-base font-bold text-slate-900">Acknowledgements</legend>
                <a href="#partner-policies" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-green-800 underline underline-offset-4 lg:hidden">Review partner policies and agreement</a>
                {[{name:"acceptsTerms", text:"I have read and agree to the partner policies and agreement."}, {name:"confirmsAuthority", text: form.applicantType === "company" ? "I am authorized to submit this application and provide payout details on behalf of the company." : "I confirm the information and payout account details are accurate and belong to me or are authorized for my use."}, {name:"acceptsPrivacy", text:"I understand my application and bank details will be used to review and administer this partnership application."}].map(({name,text}) => <label key={name} className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-slate-700"><input className="mt-1 h-4 w-4 shrink-0 accent-[#2E8234]" type="checkbox" name={name} checked={form[name]} onChange={update} required /><span>{text}<span aria-hidden="true" className="ml-1 text-red-600">*</span></span></label>)}
              </fieldset>
              <label className={labelClass}>Draw your full legal name as your electronic signature<span aria-hidden="true" className="ml-1 text-red-600">*</span></label>
              <SignaturePad value={form.signature} onChange={(signature) => {
                setForm((current) => ({ ...current, signature }));
                if (touchedFields.signature) setFieldErrors((current) => ({ ...current, signature: validateField("signature", signature, form) }));
                if (error) setError("");
              }} onBlur={(signature) => validateAndMark("signature", signature)} error={fieldErrors.signature} />
              <p className="text-xs leading-5 text-slate-500">Drawing your signature records your electronic acceptance of these application acknowledgements. A final partnership agreement may be sent separately for signature.</p>
              {error && <div role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"><CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />{error}</div>}
              <div className="flex flex-col-reverse justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row"><button type="button" disabled={submitting} onClick={() => changeStep(1)} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"><ArrowLeft className="h-4 w-4" /> Back to profile</button><button type="submit" disabled={submitting} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#2E8234] px-6 py-3 font-semibold text-white transition hover:bg-[#256f2c] disabled:cursor-wait disabled:opacity-70">{submitting ? <><LoaderCircle className="h-4 w-4 animate-spin" /> Sending application...</> : <>Sign & send application <FileSignature className="h-4 w-4" /></>}</button></div>
            </form>}
            <dialog ref={verificationDialog} aria-labelledby="partner-verification-title" aria-describedby="partner-code-hint"
              className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-3xl bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/50 backdrop:backdrop-blur-sm"
              onClose={() => verification.editCode("")}>
              <form onSubmit={confirmEmail} className="relative p-6 text-center sm:p-8">
                <button type="button" aria-label="Close verification" onClick={() => verificationDialog.current.close()}
                  className="absolute right-3 top-3 grid size-11 place-items-center rounded-full text-slate-500 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-green-700">
                  <X aria-hidden="true" className="size-5" />
                </button>
                <div className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-green-50 text-[#2E8234]">
                  <MailCheck aria-hidden="true" className="size-7" />
                </div>
                <h3 id="partner-verification-title" className="text-xl font-bold tracking-tight sm:text-2xl">Verify your work email</h3>
                <p id="partner-code-hint" role="status" className="mt-2 text-sm leading-6 text-slate-600">
                  {verification.busy === "send" ? "Sending a six-digit code to" : verification.sent ? "Enter the six-digit code sent to" : "Confirm your email address"}
                  <strong className="block break-all font-semibold text-slate-900">{form.email}</strong>
                </p>
                {verification.sent && (
                  <div className="mt-5">
                    <label htmlFor="partner-code" className="sr-only">Email verification code</label>
                    <input ref={codeInput} id="partner-code" name="verificationCode" required type="text" inputMode="numeric" autoComplete="one-time-code"
                      pattern="[0-9]{6}" placeholder="000000" value={verification.code} readOnly={Boolean(verification.busy)}
                      onChange={(event) => verification.editCode(event.target.value)}
                      aria-invalid={Boolean(verification.error)} aria-describedby={verification.error ? "partner-email-error" : "partner-code-expiry"}
                      className="h-14 w-full rounded-xl border border-slate-300 bg-white pl-[0.4em] text-center font-mono text-2xl font-semibold tracking-[0.4em] text-slate-900 outline-none placeholder:text-slate-300 focus:border-green-700 focus:ring-4 focus:ring-green-600/10" />
                    <p id="partner-code-expiry" className="mt-3 text-xs text-slate-500">The code expires in 10 minutes.</p>
                  </div>
                )}
                {verification.error && <p id="partner-email-error" role="alert" className="mt-3 text-sm text-red-700">{verification.error}</p>}
                {verification.sent || verification.busy ? (
                  <button type="submit" disabled={Boolean(verification.busy) || verification.code.length !== 6}
                    className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2E8234] px-4 py-3 font-semibold text-white transition hover:bg-[#256f2c] disabled:cursor-not-allowed disabled:opacity-60">
                    {verification.busy ? <><LoaderCircle className="size-4 animate-spin" />{verification.busy === "send" ? "Sending code…" : "Verifying…"}</> :
                      <>Verify &amp; continue <ArrowRight aria-hidden="true" className="size-4" /></>}
                  </button>
                ) : (
                  <button type="button" onClick={verification.send} className="mt-5 min-h-12 w-full rounded-xl bg-[#2E8234] font-semibold text-white hover:bg-[#256f2c]">Try again</button>
                )}
                <div className="mt-2 flex items-center justify-between gap-2 text-sm font-semibold">
                  <button type="button" className="min-h-11 text-slate-600 hover:underline" onClick={() => {
                    verificationDialog.current.close();
                    document.getElementById("partner-profile")?.elements.email.focus();
                  }}>Edit email</button>
                  {verification.sent && <button type="button" disabled={Boolean(verification.busy || verification.wait)} onClick={verification.send}
                    className="min-h-11 text-[#247B2A] hover:underline disabled:text-slate-500 disabled:no-underline">
                    {verification.wait ? `Resend in ${verification.wait}s` : "Resend code"}
                  </button>}
                </div>
              </form>
            </dialog>
        </div>
      </div>
    </section>
  );
}
