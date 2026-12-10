"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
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

const PROOF = [
  {
    title: "App Store ready",
    note: "Review guidelines checked",
  },
  {
    title: "Tested releases",
    note: "UI and unit tests on every build",
  },
  {
    title: "Code you own",
    note: "Setup, signing, and release notes",
  },
];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay, ease: EASE },
});

/* ------------------------------------------------------------------ */
/* 01 — iPhone app preview                                            */
/* ------------------------------------------------------------------ */

const PHONE_ROWS = [
  { t: "Today", v: "12:40" },
  { t: "Orders", v: "1,284" },
  { t: "Revenue", v: "$42.8k" },
];

const PhonePreview = ({ reduce }) => (
  <div className="relative overflow-hidden rounded-xl border border-[#164326]/10 bg-[#F7FBF7]">
    {/* app bar */}
    <div className="flex items-center justify-between border-b border-[#164326]/8 px-3 py-2">
      <span className="font-jakarta text-[9.5px] font-extrabold uppercase tracking-[0.16em] text-[#164326]/55">
        iOS · SwiftUI
      </span>
      <span className="flex items-center gap-[3px]" aria-hidden="true">
        {[4, 6, 8, 10].map((h) => (
          <span key={h} className="w-[2px] rounded-full bg-[#164326]/35" style={{ height: h }} />
        ))}
      </span>
    </div>

    <div className="px-3 pb-3 pt-2.5">
      {/* headline card */}
      <div className="rounded-lg bg-[#164326] px-3 py-[9px]">
        <p className="font-jakarta text-[8px] font-bold uppercase tracking-[0.14em] text-white/45">
          This week
        </p>
        <p className="font-display text-[19px] uppercase leading-none text-white">$42,860</p>
        <div className="mt-2 flex items-end gap-[3px]" aria-hidden="true">
          {[8, 12, 9, 15, 11, 18, 14].map((h, i) => (
            <motion.span
              key={i}
              className="max-w-[13px] flex-1 rounded-sm bg-[#41B349]"
              style={{ height: h }}
              initial={{ scaleY: reduce ? 1 : 0.3, opacity: 0.6 }}
              whileInView={{ scaleY: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
            />
          ))}
        </div>
      </div>

      {/* list rows */}
      <ul className="mt-2 divide-y divide-[#164326]/8 rounded-lg border border-[#164326]/8 bg-white">
        {PHONE_ROWS.map((row) => (
          <li key={row.t} className="flex items-center justify-between px-2.5 py-[7px]">
            <span className="font-jakarta text-[10.5px] font-semibold text-[#164326]">{row.t}</span>
            <span className="flex items-center gap-1.5 font-jakarta text-[10.5px] font-bold tabular-nums text-[#2C9434]">
              {row.v}
              <svg viewBox="0 0 8 8" className="h-2 w-2" aria-hidden="true" fill="none">
                <path d="M3 1.5 5.5 4 3 6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </span>
          </li>
        ))}
      </ul>

      {/* tab bar */}
      <div className="mt-2 flex items-center justify-around rounded-lg border border-[#164326]/8 bg-white py-1.5" aria-hidden="true">
        {[true, false, false, false].map((active, i) => (
          <span
            key={i}
            className={`h-[10px] w-[10px] rounded-[3px] ${active ? "bg-[#41B349]" : "bg-[#164326]/18"}`}
          />
        ))}
      </div>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* 02 — macOS desktop window                                          */
/* ------------------------------------------------------------------ */

const MacGraphic = ({ reduce }) => (
  <div className="relative overflow-hidden rounded-xl border border-[#164326]/10 bg-white">
    <div className="flex items-center gap-2 border-b border-[#164326]/8 bg-[#F7FBF7] px-3 py-2">
      <span className="flex gap-1" aria-hidden="true">
        {["#E6EDE8", "#E6EDE8", "#41B349"].map((c, i) => (
          <span key={i} className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: c }} />
        ))}
      </span>
      <span className="ml-1 truncate rounded-full bg-white px-2.5 py-[3px] font-jakarta text-[9.5px] font-semibold tracking-wide text-[#164326]/45">
        macOS · native menu bar, keyboard first
      </span>
    </div>

    <svg viewBox="0 0 260 118" className="h-auto w-full" aria-hidden="true">
      {/* sidebar */}
      <rect x="0" y="0" width="58" height="118" fill="#F7FBF7" />
      <line x1="58" y1="0" x2="58" y2="118" stroke="#164326" strokeOpacity="0.1" />
      <rect x="10" y="12" width="26" height="6" rx="3" fill="#41B349" />
      {[28, 40, 52, 64].map((y, i) => (
        <rect
          key={y}
          x="10"
          y={y}
          width={i === 1 ? 36 : 28}
          height="4.5"
          rx="2.2"
          fill="#164326"
          fillOpacity={i === 1 ? 0.38 : 0.16}
        />
      ))}
      <rect x="10" y="86" width="38" height="4.5" rx="2.2" fill="#164326" fillOpacity="0.12" />

      {/* rows */}
      {[10, 32, 54, 76].map((y, i) => (
        <g key={y}>
          <rect x="70" y={y} width="180" height="16" rx="5" fill="#FFFFFF" stroke="#164326" strokeOpacity={i === 0 ? 0.18 : 0.1} />
          <circle cx="80" cy={y + 8} r="3.4" fill={i === 0 ? "#41B349" : "#164326"} fillOpacity={i === 0 ? 1 : 0.18} />
          <rect x="89" y={y + 5.5} width={i === 1 ? 74 : 56} height="4.5" rx="2.2" fill="#164326" fillOpacity="0.24" />
          <rect x="216" y={y + 5.5} width="24" height="4.5" rx="2.2" fill="#2C9434" fillOpacity={i === 0 ? 0.9 : 0.32} />
        </g>
      ))}
      <line x1="0" y1="102" x2="250" y2="102" stroke="#164326" strokeOpacity="0.12" />
      <text x="0" y="114" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="5.6" fill="#164326" fillOpacity="0.4" letterSpacing="0.7">
        ⌘K COMMAND PALETTE · DRAG AND DROP · OFFLINE CACHE
      </text>
    </svg>
  </div>
);

/* ------------------------------------------------------------------ */
/* 03 — watchOS rings                                                 */
/* ------------------------------------------------------------------ */

const WatchGraphic = ({ reduce }) => (
  <svg viewBox="0 -12 250 144" className="h-auto w-full" aria-hidden="true">
    <defs>
      <linearGradient id="swiftRingA" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#5FD469" />
        <stop offset="100%" stopColor="#2C9434" />
      </linearGradient>
    </defs>

    <rect x="92" y="6" width="66" height="120" rx="18" fill="#FFFFFF" stroke="#164326" strokeOpacity="0.18" />
    <rect x="100" y="14" width="50" height="104" rx="14" fill="#0F2B1B" />

    {[
      { r: 18, c: "url(#swiftRingA)", p: 0.92, w: 3.4 },
      { r: 13.5, c: "#9FE0A4", p: 0.74, w: 3 },
      { r: 9, c: "#FFFFFF", p: 0.55, w: 2.6 },
    ].map((ring, i) => (
      <motion.circle
        key={ring.r}
        cx="125"
        cy="52"
        r={ring.r}
        fill="none"
        stroke={i === 2 ? "#BFF5C3" : ring.c}
        strokeWidth={ring.w}
        strokeLinecap="round"
        strokeDasharray={`${2 * Math.PI * ring.r}`}
        initial={{ strokeDashoffset: reduce ? 0 : 2 * Math.PI * ring.r }}
        whileInView={{ strokeDashoffset: 2 * Math.PI * ring.r * (1 - ring.p) }}
        viewport={{ once: true }}
        transition={{ duration: reduce ? 0 : 1.3, delay: i * 0.18, ease: "easeInOut" }}
        transform="rotate(-90 125 52)"
      />
    ))}

    <text x="125" y="55" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="7" fill="#FFFFFF">
      MOVE
    </text>
    <text x="125" y="86" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="6" fill="#9FE0A4" letterSpacing="0.9">
      612 / 640 KCAL
    </text>

    <rect x="103" y="94" width="44" height="16" rx="5" fill="#41B349" fillOpacity="0.18" />
    <text x="125" y="105" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="6.2" fill="#9FE0A4" letterSpacing="0.7">
      HAPTIC GOAL
    </text>

    {/* complications */}
    {[48, 82].map((y, i) => (
      <g key={y}>
        <rect x="16" y={y} width="62" height="26" rx="7" fill="#FFFFFF" stroke="#164326" strokeOpacity="0.14" />
        <circle cx="29" cy={y + 13} r="6" fill="#41B349" fillOpacity={i === 0 ? 1 : 0.35} />
        <rect x="41" y={y + 8} width="28" height="4" rx="2" fill="#164326" fillOpacity="0.3" />
        <rect x="41" y={y + 15} width="18" height="3.4" rx="1.7" fill="#164326" fillOpacity="0.16" />
      </g>
    ))}

    <text x="16" y="-2" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="6.2" fill="#164326" fillOpacity="0.45" letterSpacing="0.9">
      COMPLICATIONS
    </text>
    <text x="234" y="-2" textAnchor="end" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="6.2" fill="#164326" fillOpacity="0.45" letterSpacing="0.9">
      SYNCED VIEWS
    </text>
    {[48, 82].map((y, i) => (
      <g key={y}>
        <rect x="172" y={y} width="62" height="26" rx="7" fill="#F2F8F3" stroke="#164326" strokeOpacity="0.1" />
        <rect x="181" y={y + 8} width="34" height="4" rx="2" fill="#164326" fillOpacity="0.32" />
        <rect x="181" y={y + 15} width="24" height="3.4" rx="1.7" fill={i === 0 ? "#2C9434" : "#164326"} fillOpacity={i === 0 ? 0.85 : 0.16} />
        <circle cx="225" cy={y + 13} r="3.6" fill="#41B349" fillOpacity={i === 0 ? 1 : 0.3} />
      </g>
    ))}

    {!reduce && (
      <motion.circle
        cx="225"
        cy="95"
        r="4"
        fill="none"
        stroke="#41B349"
        strokeWidth="1"
        animate={{ scale: [1, 2], opacity: [0.7, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
        style={{ transformOrigin: "225px 95px" }}
      />
    )}
  </svg>
);

/* ------------------------------------------------------------------ */
/* 04 — SwiftUI design system                                         */
/* ------------------------------------------------------------------ */

const SWATCHES = ["#164326", "#2C9434", "#41B349", "#9FE0A4", "#EAF5EC"];

const DesignSystemGraphic = () => (
  <svg viewBox="0 0 250 140" className="h-auto w-full" aria-hidden="true">
    <text x="0" y="9" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="6.2" fill="#164326" fillOpacity="0.42" letterSpacing="1">
      COLOR TOKENS
    </text>
    {SWATCHES.map((c, i) => (
      <g key={c}>
        <rect x={i * 38} y="16" width="32" height="24" rx="6" fill={c} stroke="#164326" strokeOpacity="0.1" />
        <text x={i * 38} y="48" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="5.4" fill="#164326" fillOpacity="0.4" letterSpacing="0.6">
          {`c${i + 1}`}
        </text>
      </g>
    ))}

    <text x="0" y="70" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="6.2" fill="#164326" fillOpacity="0.42" letterSpacing="1">
      TYPE SCALE
    </text>
    {[
      { w: 128, h: 9, y: 78, o: 0.85 },
      { w: 96, h: 6.5, y: 91, o: 0.55 },
      { w: 74, h: 4.5, y: 102, o: 0.35 },
      { w: 60, h: 4, y: 110, o: 0.22 },
    ].map((bar) => (
      <rect key={bar.y} x="0" y={bar.y} width={bar.w} height={bar.h} rx={bar.h / 2} fill="#164326" fillOpacity={bar.o} />
    ))}

    <rect x="0" y="120" width="128" height="20" rx="10" fill="#41B349" />
    <text x="64" y="133" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="6.4" fill="#FFFFFF" letterSpacing="0.8">
      PRIMARY BUTTON
    </text>

    {/* component card */}
    <rect x="146" y="16" width="104" height="124" rx="10" fill="#FFFFFF" stroke="#164326" strokeOpacity="0.14" />
    <rect x="156" y="26" width="84" height="34" rx="8" fill="#F2F8F3" />
    <circle cx="172" cy="43" r="7" fill="#41B349" />
    <rect x="185" y="38" width="44" height="4.6" rx="2.3" fill="#164326" fillOpacity="0.34" />
    <rect x="185" y="47" width="30" height="4" rx="2" fill="#164326" fillOpacity="0.16" />

    <rect x="156" y="70" width="84" height="20" rx="7" fill="#FFFFFF" stroke="#164326" strokeOpacity="0.16" strokeDasharray="3 3" />
    <text x="198" y="83" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="5.8" fill="#164326" fillOpacity="0.4" letterSpacing="0.7">
      DARK MODE TOKEN
    </text>

    <rect x="156" y="98" width="40" height="14" rx="7" fill="#164326" />
    <rect x="202" y="98" width="38" height="14" rx="7" fill="#EAF5EC" />
    <text x="176" y="107.5" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="5.4" fill="#FFFFFF" letterSpacing="0.6">
      FILL
    </text>
    <text x="221" y="107.5" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="5.4" fill="#2C9434" letterSpacing="0.6">
      GHOST
    </text>
    <text x="196" y="126" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="5.2" fill="#164326" fillOpacity="0.35" letterSpacing="0.5">
      1 CODEBASE · IPHONE · IPAD · MAC
    </text>
  </svg>
);

/* ------------------------------------------------------------------ */
/* 05 — Server-side Swift (Vapor)                                     */
/* ------------------------------------------------------------------ */

const LAYERS = [
  { y: 10, label: "ROUTES + CONTENT", tone: "#41B349", right: "JWT · CORS" },
  { y: 44, label: "MIDDLEWARE", tone: "#164326", right: null },
  { y: 78, label: "FLUENT ORM", tone: "#164326", right: null },
  { y: 112, label: "POSTGRESQL", tone: "#2C9434", right: null },
];

const VaporGraphic = ({ reduce }) => (
  <svg viewBox="0 0 250 146" className="h-auto w-full" aria-hidden="true">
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
        <text x="56" y={l.y + 17} fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="8.2" fill="#164326" letterSpacing="0.7">
          {l.label}
        </text>
        {l.right ? (
          <text x="212" y={l.y + 17} textAnchor="end" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="7" fill="#2C9434" letterSpacing="0.6">
            {l.right}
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
/* 06 — Objective-C to Swift migration                                */
/* ------------------------------------------------------------------ */

const MigrationGraphic = ({ reduce }) => (
  <svg viewBox="0 0 250 136" className="h-auto w-full" aria-hidden="true">
    {/* legacy block */}
    <rect x="0" y="12" width="82" height="58" rx="9" fill="#F2F8F3" stroke="#164326" strokeOpacity="0.16" strokeDasharray="4 3" />
    <text x="12" y="28" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="6" fill="#164326" fillOpacity="0.45" letterSpacing="0.9">
      LEGACY
    </text>
    <text x="12" y="42" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="9" fill="#164326" fillOpacity="0.7">
      Objective-C
    </text>
    {[48, 56, 64].map((y, i) => (
      <rect key={y} x="12" y={y} width={i === 2 ? 26 : 54} height="2.6" rx="1.3" fill="#164326" fillOpacity="0.14" />
    ))}

    {/* arrow */}
    <line x1="88" y1="41" x2="152" y2="41" stroke="#41B349" strokeWidth="1.5" strokeDasharray="3 4" strokeLinecap="round" />
    <path d="M 148 37 L 152 41 L 148 45" fill="none" stroke="#41B349" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="120" y="34" textAnchor="middle" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="5.6" fill="#2C9434" letterSpacing="0.8">
      MODULE
    </text>

    {/* swift block */}
    <rect x="158" y="12" width="92" height="58" rx="9" fill="#164326" />
    <text x="170" y="28" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="6" fill="#9FE0A4" letterSpacing="0.9">
      MIGRATED
    </text>
    <text x="170" y="43" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="11" fill="#FFFFFF">
      Swift
    </text>
    <rect x="170" y="50" width="60" height="2.6" rx="1.3" fill="#FFFFFF" fillOpacity="0.22" />
    <rect x="170" y="57" width="40" height="2.6" rx="1.3" fill="#FFFFFF" fillOpacity="0.12" />

    {/* progress */}
    <text x="0" y="90" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="6.2" fill="#164326" fillOpacity="0.42" letterSpacing="1">
      MIGRATION TRACK
    </text>
    <rect x="0" y="97" width="250" height="7" rx="3.5" fill="#164326" fillOpacity="0.08" />
    <motion.rect
      x="0"
      y="97"
      height="7"
      rx="3.5"
      fill="#41B349"
      initial={{ width: reduce ? 250 : 0 }}
      whileInView={{ width: 250 }}
      viewport={{ once: true }}
      transition={{ duration: reduce ? 0 : 1.6, ease: "easeInOut" }}
    />
    <text x="250" y="90" textAnchor="end" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="6" fill="#2C9434" letterSpacing="0.8">
      SHIPPED IN STAGES
    </text>
    <text x="0" y="122" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="6" fill="#164326" fillOpacity="0.38" letterSpacing="0.8">
      SCREENS · NETWORKING · STORAGE
    </text>
  </svg>
);

/* ------------------------------------------------------------------ */
/* Content                                                            */
/* ------------------------------------------------------------------ */

const USE_CASES = [
  {
    num: "01",
    label: "iPhone apps",
    title: "Custom iPhone apps",
    desc: "Native apps for iPhone that load fast, work offline, and feel like part of iOS. SwiftUI screens, push notifications, in-app purchases, and App Store submission handled end to end.",
    apps: ["Marketplace apps", "Booking apps", "Client portals"],
    tech: "Swift · SwiftUI · Combine · StoreKit · Core Data",
    visual: PhonePreview,
    framed: false,
  },
  {
    num: "02",
    label: "macOS & desktop",
    title: "macOS and desktop tools",
    desc: "One Swift codebase that runs on Mac as a real window app with menus, keyboard shortcuts, drag and drop, and an offline cache — not a website in a frame.",
    apps: ["Internal tools", "Media utilities", "Menu bar apps"],
    tech: "Swift · AppKit · SwiftUI · Catalyst · SQLite",
    visual: MacGraphic,
    framed: false,
  },
  {
    num: "03",
    label: "watchOS & tvOS",
    title: "Watch and TV experiences",
    desc: "Small screens with big jobs. Glanceable watch complications, haptic feedback, and focus-driven TV interfaces that stay in sync with the main app.",
    apps: ["Activity tracking", "Remote controls", "Live scores"],
    tech: "watchOS · tvOS · WidgetKit · HealthKit",
    visual: WatchGraphic,
    framed: true,
  },
  {
    num: "04",
    label: "SwiftUI systems",
    title: "SwiftUI design systems",
    desc: "Reusable screen components, color and type tokens, dark mode, and accessible labels — so every new feature looks like it belongs to the same product.",
    apps: ["Design systems", "iPad layouts", "Accessibility"],
    tech: "SwiftUI · ViewBuilder · Dynamic Type · VoiceOver",
    visual: DesignSystemGraphic,
    framed: true,
  },
  {
    num: "05",
    label: "Server-side Swift",
    title: "Swift APIs and services",
    desc: "Backends written in the same language as the app, using Vapor. Shared models, fewer handoffs, and one team that can debug the whole request path.",
    apps: ["Mobile backends", "Sync services", "Auth layers"],
    tech: "Vapor · Fluent · JWT · PostgreSQL · Docker",
    visual: VaporGraphic,
    framed: true,
  },
  {
    num: "06",
    label: "App modernization",
    title: "Objective-C to Swift migration",
    desc: "Old apps moved to Swift one module at a time, with tests to prove nothing broke. You keep shipping during the migration instead of freezing releases for a year.",
    apps: ["Legacy rewrites", "iOS 18 support", "Crash reduction"],
    tech: "Swift · Objective-C interop · XCTest · Instruments",
    visual: MigrationGraphic,
    framed: true,
  },
];

/* ------------------------------------------------------------------ */
/* Section                                                            */
/* ------------------------------------------------------------------ */

const SwiftUseCases = () => {
  const reduce = useReducedMotion();

  return (
    <section
      id="swift-use-cases"
      aria-labelledby="swift-use-cases-heading"
      className="relative w-full overflow-hidden bg-[#F7FBF7] py-16 sm:py-20 md:py-24"
    >
      <div
        className="pointer-events-none absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full bg-[#41B349]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* section index */}
        <motion.div {...reveal(0)} className="flex items-center gap-4">
          <p className="shrink-0 font-jakarta text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#164326]/45">
            <span className="text-[#2C9434]">03</span>
            <span className="mx-1.5 text-[#164326]/25">/</span>
            Swift in production
          </p>
          <span className="h-px flex-1 bg-[#164326]/12" aria-hidden="true" />
        </motion.div>

        {/* header */}
        <div className="mt-7 grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
          <motion.div {...reveal(0.05)} className="lg:col-span-7">
            <SectionHeading
              as="h2"
              id="swift-use-cases-heading"
              size="section"
              theme="dark"
              className="text-balance"
            >
              <span className="block">What we build</span>
              <HighlightWord className="block">with Swift.</HighlightWord>
            </SectionHeading>
          </motion.div>

          <motion.div {...reveal(0.12)} className="lg:col-span-5">
            <SectionParagraph size="lg" theme="slate" className="max-w-md text-pretty">
              Six places Swift earns its keep. Each build ships with tests, signing, and release
              notes, so your team can take it from day one.
            </SectionParagraph>
          </motion.div>
        </div>

        {/* editorial index */}
        <div className="mt-10 sm:mt-14">
          {USE_CASES.map((item, i) => {
            const flip = i % 2 === 1;
            const Visual = item.visual;
            const isLast = i === USE_CASES.length - 1;

            return (
              <motion.article
                key={item.title}
                {...reveal(0)}
                className={`group border-t border-[#164326]/12 transition-colors duration-300 hover:border-[#41B349]/55 ${
                  isLast ? "border-b" : ""
                }`}
              >
                <div className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-9">
                  {/* text */}
                  <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
                    <p className="flex items-center gap-2 font-jakarta text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#164326]/45">
                      <span className="text-[#2C9434]">Fig. {item.num}</span>
                      <span className="text-[#164326]/25" aria-hidden="true">/</span>
                      {item.label}
                    </p>

                    <h3 className="mt-3 max-w-xl font-display text-2xl uppercase leading-[1.1] tracking-tight text-[#164326] transition-colors duration-300 group-hover:text-[#2C9434] sm:text-[26px] lg:text-[30px]">
                      {item.title}
                    </h3>

                    <SectionParagraph size="md" className="mt-3 max-w-xl text-pretty">
                      {item.desc}
                    </SectionParagraph>

                    <ul className="mt-5 flex flex-wrap items-center gap-y-1.5 font-jakarta text-[12.5px] font-medium text-[#4A5568]">
                      {item.apps.map((app, ai) => (
                        <li key={app} className="flex items-center gap-3">
                          {ai > 0 && (
                            <span className="h-1 w-1 rounded-full bg-[#164326]/25" aria-hidden="true" />
                          )}
                          {app}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 border-t border-[#164326]/8 pt-3 font-jakarta text-[11px] font-semibold uppercase tracking-[0.1em] text-[#164326]/50">
                      {item.tech}
                    </p>
                  </div>

                  {/* visual */}
                  <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                    <div
                      className={
                        item.framed
                          ? "overflow-hidden rounded-2xl border border-[#164326]/10 bg-white p-3.5 transition-colors duration-300 group-hover:border-[#41B349]/35 sm:p-4"
                          : "overflow-hidden rounded-2xl transition-colors duration-300"
                      }
                    >
                      <Visual reduce={reduce} />
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* closing band */}
        <motion.div
          {...reveal(0.05)}
          className="relative mt-12 overflow-hidden rounded-3xl bg-[#0F2B1B] px-6 py-8 sm:px-8 sm:py-9"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            aria-hidden="true"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,0.10) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
              maskImage: "radial-gradient(ellipse at 80% 0%, #000 0%, transparent 70%)",
              WebkitMaskImage: "radial-gradient(ellipse at 80% 0%, #000 0%, transparent 70%)",
            }}
          />

          <div className="relative grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-4">
              <p className="font-jakarta text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#9FE0A4]">
                Every build includes
              </p>
              <p className="mt-2 font-display text-xl uppercase leading-tight tracking-tight text-white sm:text-2xl">
                An app you can release, test, and own.
              </p>
            </div>

            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-8">
              {PROOF.map((item) => (
                <li key={item.title} className="border-t border-white/15 pt-3">
                  <span className="flex items-center gap-2 font-jakarta text-[12.5px] font-bold text-white">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#41B349]/18 text-[#9FE0A4]">
                      <CheckIcon />
                    </span>
                    {item.title}
                  </span>
                  <p className="mt-1 pl-6 font-jakarta text-[11.5px] text-white/50">{item.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SwiftUseCases;
