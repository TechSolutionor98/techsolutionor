"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  SectionBadge,
  SectionHeading,
  SectionParagraph,
  HighlightWord,
} from "@/components/Typography";

const EASE = [0.22, 1, 0.36, 1];

/* ------------------------------------------------------------------ */
/* Shared pieces                                                      */
/* ------------------------------------------------------------------ */

const CheckIcon = ({ className = "h-3.5 w-3.5" }) => (
  <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
    <path
      d="M3.5 8.4 6.4 11.3 12.5 5.2"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 shrink-0" fill="none" aria-hidden="true">
    <path d="M2 6h7M6.4 3 9.5 6 6.4 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PROOF = ["Production-ready code", "Tested releases", "Docs you own"];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.6, delay, ease: EASE },
});

const Meta = ({ num, label, dark = false }) => (
  <div className="flex items-center gap-2.5">
    <span
      className={`flex h-7 w-7 items-center justify-center rounded-full font-jakarta text-[10.5px] font-extrabold tabular-nums ${
        dark ? "bg-white/12 text-white" : "bg-[#41B349]/12 text-[#2C9434]"
      }`}
      aria-hidden="true"
    >
      {num}
    </span>
    <span
      className={`font-jakarta text-[10.5px] font-bold uppercase tracking-[0.18em] ${
        dark ? "text-[#9FE0A4]" : "text-[#164326]/55"
      }`}
    >
      {label}
    </span>
  </div>
);

const TechList = ({ items, dark = false, className = "" }) => (
  <ul className={`flex flex-wrap gap-1.5 ${className}`}>
    {items.map((tag) => (
      <li
        key={tag}
        className={`rounded-md px-2 py-[5px] font-jakarta text-[11px] font-semibold leading-none ${
          dark
            ? "bg-white/8 text-[#CFE9D2] ring-1 ring-inset ring-white/10"
            : "bg-[#F2F8F3] text-[#2C9434] ring-1 ring-inset ring-[#164326]/8"
        }`}
      >
        {tag}
      </li>
    ))}
  </ul>
);

const AppList = ({ items, dark = false, className = "" }) => (
  <ul className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 ${className}`}>
    {items.map((app) => (
      <li
        key={app}
        className={`flex items-center gap-1.5 font-jakarta text-[12.5px] font-medium ${
          dark ? "text-white/70" : "text-[#4A5568]"
        }`}
      >
        <span className={dark ? "text-[#41B349]" : "text-[#2C9434]/70"}>
          <ArrowIcon />
        </span>
        {app}
      </li>
    ))}
  </ul>
);

/* ------------------------------------------------------------------ */
/* 01 — Dashboard preview (dark feature card)                          */
/* ------------------------------------------------------------------ */

const DashboardPreview = ({ reduce }) => (
  <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#082016]/85 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)] backdrop-blur-sm">
    {/* window chrome */}
    <div className="flex items-center gap-2 border-b border-white/8 px-3 py-2">
      <span className="flex gap-1" aria-hidden="true">
        {["#4B6B57", "#4B6B57", "#41B349"].map((c, i) => (
          <span key={i} className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: c }} />
        ))}
      </span>
      <span className="ml-1 truncate rounded-full bg-white/6 px-2.5 py-[3px] font-jakarta text-[9.5px] font-semibold tracking-wide text-white/45">
        app.yourbrand.com / dashboard
      </span>
    </div>

    <div className="grid grid-cols-[46px_1fr] gap-2 p-3 sm:grid-cols-[52px_1fr] sm:p-3.5">
      {/* sidebar */}
      <div className="flex flex-col gap-2 border-r border-white/8 pr-2" aria-hidden="true">
        <span className="h-5 w-5 rounded-md bg-[#41B349]/80" />
        {[1, 2, 3].map((i) => (
          <span key={i} className={`h-1.5 rounded-full bg-white/14 ${i === 2 ? "w-full" : "w-3/4"}`} />
        ))}
        <span className="mt-auto h-5 w-5 rounded-full bg-white/10" />
      </div>

      {/* main */}
      <div>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { k: "Uptime", v: "99.9%" },
            { k: "Latency", v: "86ms" },
            { k: "Jobs", v: "1.4k" },
          ].map((tile) => (
            <div key={tile.k} className="rounded-lg border border-white/8 bg-white/5 px-2 py-[6px]">
              <p className="font-jakarta text-[8px] font-bold uppercase tracking-[0.12em] text-white/40">
                {tile.k}
              </p>
              <p className="font-jakarta text-[11.5px] font-extrabold leading-tight text-white">{tile.v}</p>
            </div>
          ))}
        </div>

        <svg viewBox="0 0 260 78" className="mt-2 w-full" aria-hidden="true">
          <defs>
            <linearGradient id="pyDashFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#41B349" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#41B349" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[16, 36, 56].map((y) => (
            <line key={y} x1="0" y1={y} x2="260" y2={y} stroke="#FFFFFF" strokeOpacity="0.07" strokeWidth="1" />
          ))}
          <path
            d="M 2 58 L 40 48 L 78 53 L 116 34 L 154 40 L 192 22 L 232 28 L 258 12 L 258 78 L 2 78 Z"
            fill="url(#pyDashFill)"
          />
          <motion.path
            d="M 2 58 L 40 48 L 78 53 L 116 34 L 154 40 L 192 22 L 232 28 L 258 12"
            fill="none"
            stroke="#5FD469"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: reduce ? 1 : 0, opacity: 0.9 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: reduce ? 0 : 1.6, ease: "easeInOut" }}
          />
          <circle cx="258" cy="12" r="3" fill="#BFF5C3" stroke="#41B349" strokeWidth="1.6" />
          {!reduce && (
            <motion.circle
              cx="258"
              cy="12"
              r="4.5"
              fill="none"
              stroke="#5FD469"
              strokeWidth="1"
              animate={{ scale: [1, 2.1], opacity: [0.7, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
              style={{ transformOrigin: "258px 12px" }}
            />
          )}
        </svg>
      </div>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* 02 — Neural network                                                 */
/* ------------------------------------------------------------------ */

const NET = [
  { x: 30, ys: [34, 62, 90] },
  { x: 108, ys: [22, 50, 78, 102] },
  { x: 186, ys: [40, 74] },
];

const NeuralGraphic = ({ reduce }) => (
  <svg viewBox="0 0 250 124" className="h-full w-full" aria-hidden="true">
    {NET.slice(0, -1).map((layer, li) =>
      layer.ys.flatMap((y1, i) =>
        NET[li + 1].ys.map((y2, j) => (
          <motion.line
            key={`e-${li}-${i}-${j}`}
            x1={layer.x}
            y1={y1}
            x2={NET[li + 1].x}
            y2={y2}
            stroke="#2C9434"
            strokeWidth="1"
            initial={{ strokeOpacity: 0.1 }}
            animate={reduce ? { strokeOpacity: 0.25 } : { strokeOpacity: [0.1, 0.55, 0.1] }}
            transition={{ duration: 3, repeat: reduce ? 0 : Infinity, delay: ((i + j) % 5) * 0.3, ease: "easeInOut" }}
          />
        ))
      )
    )}

    {NET.map((layer, li) =>
      layer.ys.map((y, ni) => (
        <g key={`n-${li}-${ni}`}>
          <circle cx={layer.x} cy={y} r="8.5" fill="#FFFFFF" stroke="#164326" strokeWidth="1.5" />
          <motion.circle
            cx={layer.x}
            cy={y}
            r="3.2"
            fill={li === 2 ? "#164326" : "#41B349"}
            animate={reduce ? {} : { scale: [0.8, 1.12, 0.8] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: (li + ni) * 0.22, ease: "easeInOut" }}
            style={{ transformOrigin: `${layer.x}px ${y}px` }}
          />
        </g>
      ))
    )}

    {[
      { x: 30, y: 116, t: "INPUT" },
      { x: 108, y: 116, t: "MODEL" },
      { x: 186, y: 116, t: "OUTPUT" },
    ].map((l) => (
      <text
        key={l.t}
        x={l.x}
        y={l.y}
        textAnchor="middle"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontWeight="800"
        fontSize="6.5"
        fill="#164326"
        fillOpacity="0.42"
        letterSpacing="1"
      >
        {l.t}
      </text>
    ))}

    {!reduce && (
      <motion.circle
        r="2.8"
        fill="#164326"
        animate={{ cx: [30, 108, 186], cy: [62, 78, 40], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      />
    )}
  </svg>
);

/* ------------------------------------------------------------------ */
/* 03 — Enterprise backend layers                                      */
/* ------------------------------------------------------------------ */

const LAYERS = [
  { y: 10, label: "API GATEWAY", tone: "#41B349" },
  { y: 44, label: "DJANGO SERVICES", tone: "#164326" },
  { y: 78, label: "CELERY + REDIS", tone: "#164326" },
  { y: 112, label: "POSTGRESQL", tone: "#2C9434" },
];

const BackendGraphic = ({ reduce }) => (
  <svg viewBox="0 0 250 146" className="h-full w-full" aria-hidden="true">
    <line x1="24" y1="24" x2="24" y2="134" stroke="#164326" strokeOpacity="0.18" strokeWidth="1.4" strokeDasharray="3 4" />

    {LAYERS.map((l, i) => (
      <g key={l.label}>
        <rect
          x="42"
          y={l.y}
          width="186"
          height="26"
          rx="8"
          fill="#FFFFFF"
          stroke={i === 0 ? "#41B349" : "#164326"}
          strokeOpacity={i === 0 ? 1 : 0.16}
          strokeWidth={i === 0 ? 1.6 : 1.2}
        />
        <circle cx="30" cy={l.y + 13} r="4" fill={l.tone} />
        <text
          x="56"
          y={l.y + 17}
          fontFamily="'Plus Jakarta Sans', sans-serif"
          fontWeight="800"
          fontSize="8.5"
          fill="#164326"
          letterSpacing="0.7"
        >
          {l.label}
        </text>
        {i === 0 ? (
          <text
            x="212"
            y={l.y + 17}
            textAnchor="end"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="800"
            fontSize="7"
            fill="#2C9434"
            letterSpacing="0.6"
          >
            JWT · RBAC
          </text>
        ) : null}
      </g>
    ))}

    {!reduce && (
      <motion.circle
        cx="30"
        r="3.2"
        fill="#41B349"
        animate={{ cy: [23, 57, 91, 125], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />
    )}
  </svg>
);

/* ------------------------------------------------------------------ */
/* 04 — Analytics dashboard                                            */
/* ------------------------------------------------------------------ */

const BARS = [
  { x: 26, h: 26 },
  { x: 58, h: 44 },
  { x: 90, h: 34 },
  { x: 122, h: 58 },
  { x: 154, h: 48 },
  { x: 186, h: 70 },
];

const AnalyticsGraphic = ({ reduce }) => (
  <svg viewBox="0 0 250 132" className="h-full w-full" aria-hidden="true">
    <rect x="14" y="8" width="74" height="26" rx="7" fill="#F2F8F3" stroke="#164326" strokeOpacity="0.1" />
    <text x="24" y="19" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="6" fill="#164326" fillOpacity="0.45" letterSpacing="0.8">
      PIPELINE
    </text>
    <text x="24" y="29" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="9" fill="#164326">
      Daily · 04:00
    </text>

    <rect x="96" y="8" width="62" height="26" rx="7" fill="#FFFFFF" stroke="#164326" strokeOpacity="0.1" />
    <text x="106" y="19" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="6" fill="#164326" fillOpacity="0.45" letterSpacing="0.8">
      ROWS
    </text>
    <text x="106" y="29" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="9" fill="#2C9434">
      2.1M
    </text>

    {BARS.map((b, i) => (
      <g key={b.x}>
        <rect x={b.x} y="66" width="22" height="52" rx="5" fill="#164326" fillOpacity="0.06" />
        <motion.rect
          x={b.x}
          y={116 - b.h}
          width="22"
          height={b.h}
          rx="5"
          fill={i === 5 ? "#41B349" : "#164326"}
          fillOpacity={i === 5 ? 1 : 0.72}
          initial={{ scaleY: reduce ? 1 : 0.3, opacity: 0.5 }}
          whileInView={{ scaleY: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: i * 0.07, ease: EASE }}
          style={{ transformOrigin: `${b.x + 11}px 116px` }}
        />
      </g>
    ))}

    <line x1="20" y1="116" x2="216" y2="116" stroke="#164326" strokeOpacity="0.22" strokeWidth="1.2" strokeLinecap="round" />

    <motion.path
      d="M 26 82 L 58 68 L 90 74 L 122 54 L 154 62 L 186 42 L 208 36"
      fill="none"
      stroke="#41B349"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: reduce ? 1 : 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: "easeInOut" }}
    />
    <circle cx="208" cy="36" r="4" fill="#FFFFFF" stroke="#41B349" strokeWidth="2" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* 05 — Automation workflow                                            */
/* ------------------------------------------------------------------ */

const NODES = [
  { x: 14, label: "TRIGGER" },
  { x: 76, label: "EXTRACT" },
  { x: 138, label: "VALIDATE" },
  { x: 200, label: "SYNC" },
];

const WorkflowGraphic = ({ reduce }) => (
  <svg viewBox="0 0 250 132" className="h-full w-full" aria-hidden="true">
    {NODES.map((n, i) => (
      <g key={n.label}>
        <rect
          x={n.x}
          y="46"
          width="48"
          height="38"
          rx="10"
          fill="#FFFFFF"
          stroke={i === 3 ? "#41B349" : "#164326"}
          strokeOpacity={i === 3 ? 1 : 0.2}
          strokeWidth={i === 3 ? 1.6 : 1.2}
        />
        <circle cx={n.x + 24} cy="59" r="5" fill={i === 3 ? "#41B349" : "#164326"} fillOpacity={i === 3 ? 1 : 0.75} />
        <text
          x={n.x + 24}
          y="76"
          textAnchor="middle"
          fontFamily="'Plus Jakarta Sans', sans-serif"
          fontWeight="800"
          fontSize="6.2"
          fill="#164326"
          fillOpacity="0.6"
          letterSpacing="0.5"
        >
          {n.label}
        </text>
      </g>
    ))}

    {[62, 124, 186].map((x, i) => (
      <g key={`wf-${x}`}>
        <line x1={x} y1="65" x2={x + 14} y2="65" stroke="#41B349" strokeWidth="1.4" strokeDasharray="2.5 3.5" strokeLinecap="round" />
        <motion.circle
          r="2.6"
          cy="65"
          fill="#164326"
          animate={reduce ? { cx: x + 8, opacity: 1 } : { cx: [x, x + 13], opacity: [0, 1, 0] }}
          transition={{ duration: 1.4, repeat: reduce ? 0 : Infinity, delay: i * 0.35, ease: "easeInOut" }}
        />
      </g>
    ))}

    <path
      d="M 224 46 C 244 20, 60 6, 34 44"
      fill="none"
      stroke="#164326"
      strokeOpacity="0.2"
      strokeWidth="1.2"
      strokeDasharray="3 4"
      strokeLinecap="round"
    />
    <text x="125" y="16" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="6.2" fill="#164326" fillOpacity="0.42" letterSpacing="0.9">
      RETRY · IDEMPOTENT
    </text>

    <text x="125" y="112" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="6.4" fill="#2C9434" letterSpacing="0.9">
      RUNS EVERY 5 MIN · ZERO TOUCH
    </text>
  </svg>
);

/* ------------------------------------------------------------------ */
/* 06 — API requests                                                   */
/* ------------------------------------------------------------------ */

const METHODS = {
  POST: "bg-[#164326] text-white",
  GET: "bg-[#41B349] text-white",
  PATCH: "bg-[#EAF5EC] text-[#2C9434]",
};

const ENDPOINTS = [
  { method: "POST", path: "/v1/orders", status: "201", ms: "86ms" },
  { method: "GET", path: "/v1/customers/42", status: "200", ms: "41ms" },
  { method: "PATCH", path: "/v1/invoices/9", status: "200", ms: "63ms" },
];

const ApiPanel = () => (
  <div className="relative overflow-hidden rounded-2xl border border-[#164326]/10 bg-white shadow-[0_16px_36px_-28px_rgba(22,67,38,0.5)]">
    <div className="flex items-center justify-between border-b border-[#164326]/8 bg-[#F7FBF7] px-3 py-2">
      <span className="font-jakarta text-[9.5px] font-extrabold uppercase tracking-[0.16em] text-[#164326]/55">
        FastAPI · OpenAPI 3.1
      </span>
      <span className="flex items-center gap-1.5 rounded-full bg-[#41B349]/12 px-2 py-[3px] font-jakarta text-[9px] font-bold uppercase tracking-[0.1em] text-[#2C9434]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#41B349]" />
        Live
      </span>
    </div>

    <ul className="divide-y divide-[#164326]/6">
      {ENDPOINTS.map((row) => (
        <li key={row.path} className="flex items-center gap-2 px-3 py-2.5">
          <span
            className={`w-[46px] shrink-0 rounded-md py-1 text-center font-jakarta text-[9.5px] font-extrabold tracking-[0.06em] ${METHODS[row.method]}`}
          >
            {row.method}
          </span>
          <code className="min-w-0 flex-1 truncate font-jakarta text-[11.5px] font-semibold text-[#164326]">
            {row.path}
          </code>
          <span className="shrink-0 rounded bg-[#41B349]/10 px-1.5 py-[3px] font-jakarta text-[9.5px] font-bold text-[#2C9434]">
            {row.status}
          </span>
          <span className="w-10 shrink-0 text-right font-jakarta text-[9.5px] font-semibold tabular-nums text-[#164326]/45">
            {row.ms}
          </span>
        </li>
      ))}
    </ul>
  </div>
);

/* ------------------------------------------------------------------ */
/* Section                                                            */
/* ------------------------------------------------------------------ */

const lightCard =
  "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#164326]/10 bg-white shadow-[0_2px_14px_rgba(13,15,18,0.04)] transition-[box-shadow,border-color] duration-300 hover:border-[#41B349]/45 hover:shadow-[0_26px_52px_-30px_rgba(22,67,38,0.42)]";

const AccentBar = () => (
  <span
    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#41B349] via-[#2C9434] to-[#164326] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
    aria-hidden="true"
  />
);

const PythonUseCases = () => {
  const reduce = useReducedMotion();

  return (
    <section
      id="python-use-cases"
      aria-labelledby="python-use-cases-heading"
      className="relative w-full overflow-hidden bg-[#F7FBF7] py-16 sm:py-20 md:py-24"
    >
      {/* ambient light */}
      <div className="pointer-events-none absolute -left-28 -top-24 h-80 w-80 rounded-full bg-[#41B349]/12 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-[#41B349]/10 blur-3xl" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
        style={{
          backgroundImage: "radial-gradient(rgba(22,67,38,0.09) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "radial-gradient(ellipse at 50% 0%, #000 5%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 0%, #000 5%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* header: split layout */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
          <motion.div {...reveal(0)} className="lg:col-span-7">
            <SectionBadge variant="light" className="mb-4">
              Python in production
            </SectionBadge>

            <SectionHeading
              as="h2"
              id="python-use-cases-heading"
              size="section"
              theme="dark"
              className="text-balance"
            >
              <span className="block">What we build</span>
              <HighlightWord className="block">with Python.</HighlightWord>
            </SectionHeading>
          </motion.div>

          <motion.div {...reveal(0.1)} className="lg:col-span-5">
            <SectionParagraph size="lg" theme="slate" className="max-w-md text-pretty">
              Six production areas, one language. Each system below runs on Python we write, test, and
              hand over with documentation your team can read.
            </SectionParagraph>

            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {PROOF.map((point) => (
                <li key={point} className="flex items-center gap-1.5 font-jakarta text-xs font-semibold text-[#164326]/70">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#41B349]/12 text-[#2C9434]">
                    <CheckIcon />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* bento grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {/* 01 — featured dark card */}
          <motion.article
            {...reveal(0)}
            whileHover={reduce ? undefined : { y: -4 }}
            className="group relative flex flex-col overflow-hidden rounded-3xl bg-[#0F2B1B] p-5 shadow-[0_30px_60px_-40px_rgba(22,67,38,0.85)] ring-1 ring-inset ring-white/10 md:col-span-2 lg:col-span-7 lg:p-7"
          >
            <div
              className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#41B349]/22 blur-3xl transition-opacity duration-500 group-hover:opacity-80"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              aria-hidden="true"
              style={{
                backgroundImage: "radial-gradient(rgba(255,255,255,0.10) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
                maskImage: "radial-gradient(ellipse at 80% 0%, #000 0%, transparent 65%)",
                WebkitMaskImage: "radial-gradient(ellipse at 80% 0%, #000 0%, transparent 65%)",
              }}
            />

            <div className="relative">
              <Meta num="01" label="Custom web apps" dark />

              <h3 className="mt-4 font-display text-xl uppercase leading-tight tracking-tight text-white sm:text-2xl lg:text-[28px]">
                Custom Python web applications
              </h3>

              <SectionParagraph theme="light" size="md" className="mt-2.5 max-w-lg">
                Full products, not prototypes. Django or FastAPI backends with server-rendered UI,
                payments, and role-based access — built to grow past the first hundred users.
              </SectionParagraph>

              <div className="mt-5">
                <AppList dark items={["Client portals", "Booking platforms", "Internal tools"]} />
              </div>

              <div className="mt-5">
                <DashboardPreview reduce={reduce} />
              </div>

              <TechList
                dark
                items={["Django", "FastAPI", "PostgreSQL", "Redis", "Stripe"]}
                className="mt-5 border-t border-white/10 pt-4"
              />
            </div>
          </motion.article>

          {/* 02 — AI & ML */}
          <motion.article
            {...reveal(0.06)}
            whileHover={reduce ? undefined : { y: -4 }}
            className={`${lightCard} p-5 lg:col-span-5 lg:p-6`}
          >
            <AccentBar />
            <Meta num="02" label="AI & machine learning" />
            <h3 className="mt-4 font-display text-lg uppercase leading-snug tracking-tight text-[#164326] transition-colors duration-300 group-hover:text-[#2C9434] sm:text-xl">
              AI & machine learning solutions
            </h3>
            <SectionParagraph size="md" className="mt-2">
              Models that answer questions, read documents, and forecast demand — served behind a
              Python API so your product stays fast and your data stays yours.
            </SectionParagraph>

            <div className="relative mt-5 overflow-hidden rounded-2xl border border-[#164326]/8 bg-gradient-to-br from-[#F1F8F2] via-white to-[#E9F5EC] p-3">
              <div className="h-32 sm:h-36">
                <NeuralGraphic reduce={reduce} />
              </div>
            </div>

            <div className="mt-auto pt-5">
              <AppList items={["RAG assistants", "Document parsing", "Forecasting"]} />
              <TechList
                items={["PyTorch", "scikit-learn", "LangChain", "pgvector"]}
                className="mt-4 border-t border-[#164326]/8 pt-4"
              />
            </div>
          </motion.article>

          {/* 03 — Enterprise backend */}
          <motion.article
            {...reveal(0)}
            whileHover={reduce ? undefined : { y: -4 }}
            className={`${lightCard} p-5 lg:col-span-4`}
          >
            <AccentBar />
            <Meta num="03" label="Enterprise backends" />
            <h3 className="mt-4 font-display text-lg uppercase leading-snug tracking-tight text-[#164326] transition-colors duration-300 group-hover:text-[#2C9434]">
              Enterprise backend systems
            </h3>
            <SectionParagraph size="md" className="mt-2">
              Multi-tenant services with audit trails, SSO, and queues that survive peak load.
            </SectionParagraph>

            <div className="relative mt-5 overflow-hidden rounded-2xl border border-[#164326]/8 bg-gradient-to-b from-white to-[#F3F8F4] p-2.5">
              <div className="h-36">
                <BackendGraphic reduce={reduce} />
              </div>
            </div>

            <div className="mt-auto pt-5">
              <AppList items={["ERP modules", "Billing cores", "Admin panels"]} />
              <TechList items={["DRF", "Celery", "PostgreSQL", "Docker"]} className="mt-4 border-t border-[#164326]/8 pt-4" />
            </div>
          </motion.article>

          {/* 04 — Data analytics */}
          <motion.article
            {...reveal(0.06)}
            whileHover={reduce ? undefined : { y: -4 }}
            className={`${lightCard} p-5 lg:col-span-4`}
          >
            <AccentBar />
            <Meta num="04" label="Data platforms" />
            <h3 className="mt-4 font-display text-lg uppercase leading-snug tracking-tight text-[#164326] transition-colors duration-300 group-hover:text-[#2C9434]">
              Data analytics platforms
            </h3>
            <SectionParagraph size="md" className="mt-2">
              Pipelines that clean and join your data nightly, then publish one trusted dashboard.
            </SectionParagraph>

            <div className="relative mt-5 overflow-hidden rounded-2xl border border-[#164326]/8 bg-gradient-to-br from-[#F1F8F2] to-white p-2.5">
              <div className="h-36">
                <AnalyticsGraphic reduce={reduce} />
              </div>
            </div>

            <div className="mt-auto pt-5">
              <AppList items={["Revenue dashboards", "Cohort reports", "Ops metrics"]} />
              <TechList items={["pandas", "Airflow", "dbt", "BigQuery"]} className="mt-4 border-t border-[#164326]/8 pt-4" />
            </div>
          </motion.article>

          {/* 05 — Automation */}
          <motion.article
            {...reveal(0.12)}
            whileHover={reduce ? undefined : { y: -4 }}
            className={`${lightCard} p-5 lg:col-span-4`}
          >
            <AccentBar />
            <Meta num="05" label="Workflow automation" />
            <h3 className="mt-4 font-display text-lg uppercase leading-snug tracking-tight text-[#164326] transition-colors duration-300 group-hover:text-[#2C9434]">
              Workflow automation systems
            </h3>
            <SectionParagraph size="md" className="mt-2">
              Scheduled jobs and webhooks that move data between CRM, ERP, and cloud tools with retries.
            </SectionParagraph>

            <div className="relative mt-5 overflow-hidden rounded-2xl border border-[#164326]/8 bg-gradient-to-b from-[#F6FAF7] to-white p-2.5">
              <div className="h-36">
                <WorkflowGraphic reduce={reduce} />
              </div>
            </div>

            <div className="mt-auto pt-5">
              <AppList items={["CRM sync", "Invoice runs", "Report emails"]} />
              <TechList items={["Celery", "Prefect", "Playwright", "Webhooks"]} className="mt-4 border-t border-[#164326]/8 pt-4" />
            </div>
          </motion.article>

          {/* 06 — API band */}
          <motion.article
            {...reveal(0.06)}
            whileHover={reduce ? undefined : { y: -4 }}
            className={`${lightCard} p-5 md:col-span-2 sm:p-6 lg:col-span-12 lg:py-7`}
          >
            <AccentBar />
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center lg:gap-8">
              <div className="lg:col-span-6">
                <Meta num="06" label="APIs & integrations" />
                <h3 className="mt-4 font-display text-lg uppercase leading-snug tracking-tight text-[#164326] transition-colors duration-300 group-hover:text-[#2C9434] sm:text-xl">
                  API development & integrations
                </h3>
                <SectionParagraph size="md" className="mt-2 max-w-lg">
                  Versioned REST or GraphQL APIs with typed schemas, OAuth2, rate limits, and SDKs —
                  plus connectors for the tools your business already pays for.
                </SectionParagraph>

                <AppList className="mt-3" items={["Payment gateways", "Marketplace sync", "Partner APIs"]} />
                <TechList
                  items={["FastAPI", "Pydantic", "GraphQL", "OAuth2", "OpenAPI"]}
                  className="mt-4 border-t border-[#164326]/8 pt-4"
                />
              </div>

              <div className="lg:col-span-6">
                <ApiPanel />
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};

export default PythonUseCases;
