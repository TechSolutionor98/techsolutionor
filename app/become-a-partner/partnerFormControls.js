"use client";

// Shared, reusable form controls used by the Agents & Companies application.
// These mirror the controls used by the existing two-step form so the visual
// language stays identical, while keeping the legacy form untouched.

import { useEffect, useRef } from "react";
import { Eraser } from "lucide-react";
import { COUNTRY_DIAL_CODES } from "@/lib/country-phone";

export const inputClass = "mt-2.5 min-h-[50px] w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#36963D] focus:ring-4 focus:ring-[#36963D]/10";
export const labelClass = "block text-sm font-semibold leading-5 text-slate-700";

export function CountrySelect({ name, label, value, onChange, onBlur, error, required = true }) {
  const bank = name === "bankCountry";
  return <label className={`${labelClass} min-w-0`}>{label}{required ? <span aria-hidden="true" className="ml-1 text-red-600">*</span> : <span className="font-normal text-slate-400"> (optional)</span>}<select className={`${inputClass} ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500/10" : ""}`} name={name} value={value} onChange={onChange} onBlur={onBlur} required={required} autoComplete={bank ? "off" : "country-name"} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined}><option value="">{bank ? "Select bank country" : "Select your country"}</option>{COUNTRY_DIAL_CODES.map((country) => <option key={country.iso} value={country.name}>{country.name}</option>)}</select>{error && <span id={`${name}-error`} role="alert" className="mt-1.5 block text-xs font-medium text-red-600">{error}</span>}</label>;
}

export function Field({ label, name, value, onChange, onBlur, error, required = true, type = "text", autoComplete, inputMode, placeholder, maxLength, min, max, describedBy, hint, step }) {
  return <label className={labelClass}>{label}{required ? <span aria-hidden="true" className="ml-1 text-red-600">*</span> : <span className="font-normal text-slate-400"> (optional)</span>}<input className={`${inputClass} ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500/10" : ""}`} name={name} value={value ?? ""} onChange={onChange} onBlur={onBlur} required={required} type={type} step={step} autoComplete={autoComplete} inputMode={inputMode} placeholder={placeholder} maxLength={maxLength} min={min} max={max} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : describedBy || (hint ? `${name}-hint` : undefined)} />{error && <span id={`${name}-error`} role="alert" className="mt-1.5 block text-xs font-medium text-red-600">{error}</span>}{hint && !error && <span id={`${name}-hint`} className="mt-1.5 block text-xs text-slate-500">{hint}</span>}</label>;
}

export function ConfiguredField({ field, value, onChange, onBlur, error, name, label, required }) {
  const optional = required === undefined ? !field.required : !required;
  const fieldLabel = label || field.label;
  const nameAttr = name || field.id;
  const labelNode = <>{fieldLabel}{optional ? <span className="font-normal text-slate-400"> (optional)</span> : <span aria-hidden="true" className="ml-1 text-red-600">*</span>}</>;
  const describedBy = error ? `${nameAttr}-error` : undefined;
  const errorNode = error ? <span id={`${nameAttr}-error`} role="alert" className="mt-1.5 block text-xs font-medium text-red-600">{error}</span> : null;
  if (field.type === "textarea") return <label className={`${labelClass} sm:col-span-2`}>{labelNode}<textarea className={`${inputClass} min-h-28 resize-y ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500/10" : ""}`} name={nameAttr} value={value || ""} onChange={onChange} onBlur={onBlur} required={!optional} placeholder={field.placeholder} maxLength={field.maxLength} aria-invalid={Boolean(error)} aria-describedby={describedBy} />{errorNode}</label>;
  if (field.type === "select") return <label className={labelClass}>{labelNode}<select className={`${inputClass} ${error ? "border-red-500 focus:border-red-500 focus:ring-red-500/10" : ""}`} name={nameAttr} value={value || ""} onChange={onChange} onBlur={onBlur} required={!optional} aria-invalid={Boolean(error)} aria-describedby={describedBy}><option value="">Select an option</option>{field.options.map((option) => <option key={option} value={option}>{option}</option>)}</select>{errorNode}</label>;
  return <Field label={fieldLabel} name={nameAttr} value={value || ""} onChange={onChange} onBlur={onBlur} error={error} required={!optional} type={field.type === "number" || field.type === "year" ? "text" : field.type || "text"} inputMode={field.type === "number" || field.type === "year" ? "numeric" : undefined} autoComplete={field.autoComplete} placeholder={field.placeholder} maxLength={field.maxLength} />;
}export function MultiSelect({ field, values, onChange, error, required }) {
  const selected = Array.isArray(values) ? values : [];
  const toggle = (option) => {
    const next = selected.includes(option) ? selected.filter((item) => item !== option) : [...selected, option];
    onChange(field.id, next);
  };
  return <fieldset className="sm:col-span-2"><legend className={labelClass}>{field.label}{required ? <span aria-hidden="true" className="ml-1 text-red-600">*</span> : <span className="font-normal text-slate-400"> (optional)</span>}</legend><div className={`mt-2.5 grid gap-2 rounded-xl border p-3 sm:grid-cols-2 ${error ? "border-red-500" : "border-slate-200"}`}>{field.options.map((option) => { const checked = selected.includes(option); return <label key={option} className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 text-sm font-medium transition ${checked ? "border-[#1B4E2C] bg-[#1B4E2C] text-white" : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"}`}><input className="sr-only" type="checkbox" name={`${field.id}[]`} value={option} checked={checked} onChange={() => toggle(option)} />{option}</label>; })}</div>{error && <span id={`${field.id}-error`} role="alert" className="mt-1.5 block text-xs font-medium text-red-600">{error}</span>}</fieldset>;
}

export function isValidIban(value) {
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

export function SignaturePad({ value, onChange, onBlur, error }) {
  const canvasRef = useRef(null); const drawingRef = useRef(false); const hasInkRef = useRef(false);
  useEffect(() => { const canvas = canvasRef.current; if (!canvas) return; const context = canvas.getContext("2d"); const resizeCanvas = () => { const bounds = canvas.getBoundingClientRect(); if (!bounds.width || !bounds.height) return; const ratio = Math.min(window.devicePixelRatio || 1, 2); canvas.width = Math.round(bounds.width * ratio); canvas.height = Math.round(bounds.height * ratio); context.setTransform(ratio, 0, 0, ratio, 0, 0); context.lineWidth = 2.5; context.lineCap = "round"; context.lineJoin = "round"; if (value) { const image = new Image(); image.onload = () => context.drawImage(image, 0, 0, bounds.width, bounds.height); image.src = value; } }; resizeCanvas(); const observer = new ResizeObserver(resizeCanvas); observer.observe(canvas); return () => observer.disconnect(); }, [value]);
  const position = (event) => { const bounds = canvasRef.current.getBoundingClientRect(); return { x: event.clientX - bounds.left, y: event.clientY - bounds.top }; };
  const startDrawing = (event) => { event.preventDefault(); const canvas = canvasRef.current; const context = canvas.getContext("2d"); if (!hasInkRef.current) context.clearRect(0, 0, canvas.width, canvas.height); drawingRef.current = true; canvas.setPointerCapture(event.pointerId); const point = position(event); context.beginPath(); context.moveTo(point.x, point.y); context.lineTo(point.x + 0.1, point.y + 0.1); context.stroke(); hasInkRef.current = true; };
  const draw = (event) => { if (!drawingRef.current) return; event.preventDefault(); const point = position(event); const context = canvasRef.current.getContext("2d"); context.lineTo(point.x, point.y); context.stroke(); };
  const finishDrawing = () => { if (!drawingRef.current) return; drawingRef.current = false; const signature = canvasRef.current.toDataURL("image/png"); onChange(signature); onBlur(signature); };
  const clearSignature = () => { hasInkRef.current = false; drawingRef.current = false; const canvas = canvasRef.current; canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height); onChange(""); onBlur(""); };
  return <div><div className={`mt-2.5 overflow-hidden rounded-xl border bg-white shadow-sm transition focus-within:ring-4 ${error ? "border-red-500 focus-within:ring-red-500/10" : "border-slate-200 focus-within:border-[#36963D] focus-within:ring-[#36963D]/10"}`}><canvas ref={canvasRef} aria-label="Draw your full legal name as your electronic signature" aria-describedby={error ? "signature-error signature-instructions" : "signature-instructions"} aria-invalid={Boolean(error)} className="block h-36 w-full touch-none cursor-crosshair sm:h-40" onPointerDown={startDrawing} onPointerMove={draw} onPointerUp={finishDrawing} onPointerCancel={finishDrawing} /><div className="flex items-center justify-between border-t border-slate-100 px-3 py-2"><span className="text-xs text-slate-400">Sign here using your mouse or finger</span><button type="button" onClick={clearSignature} disabled={!value} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"><Eraser className="h-3.5 w-3.5" /> Clear</button></div></div>{error && <span id="signature-error" role="alert" className="mt-1.5 block text-xs font-medium text-red-600">{error}</span>}<p id="signature-instructions" className="mt-2 text-xs leading-5 text-slate-500">Draw your signature in the box. You can clear it and sign again before submitting.</p></div>;
}

export function validatePayoutField(name, rawValue, form) {
  const value = typeof rawValue === "string" ? rawValue.trim() : rawValue;
  if (name === "signature") return /^data:image\/png;base64,[A-Za-z0-9+/]+=*$/.test(value) ? "" : "Draw your signature in the box above before submitting.";
  if (name === "currency" && value && !/^[A-Za-z]{3}$/.test(value)) return "Enter a 3-letter currency code, such as USD, AED, or PKR.";
  if (name === "iban" && value && !isValidIban(value)) return "Enter a valid IBAN, or leave it blank if your bank does not use one.";
  if (name === "swift" && value && !/^[A-Za-z0-9]{8}(?:[A-Za-z0-9]{3})?$/.test(value)) return "Enter an 8 or 11 character SWIFT/BIC code, or leave it blank.";
  if (["bankName", "accountHolder", "accountNumber", "bankCountry", "currency"].includes(name) && !value) return "This field is required.";
  if (name === "accountNumber" && value && value.replace(/[^a-zA-Z0-9]/g, "").length < 4) return "Enter at least 4 letters or numbers.";
  return "";
}