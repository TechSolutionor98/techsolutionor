"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { getCmsVal } from "@/lib/api-helper";

import { SectionHeading } from "@/components/Typography";

export const defaultWhatWeDo = {
  sectionTitle: "WHAT WE DO",
  cards: [
    {
      title: "Cooperative Expert Team",
      label: "TEAM",
      description:
        "Our in-house developers, designers, and digital strategists work as one unit. Clear communication and shared ownership keep every stage on track, from planning to final deployment, for clients in the UAE and worldwide.",
    },
    {
      title: "Goals Achiever",
      label: "OUTCOME",
      description:
        "We turn ideas into measurable results. Strategic planning, smart problem-solving, and continuous optimisation set the targets, and then we exceed them across web, app, and digital growth projects.",
    },
    {
      title: "Business Grow",
      label: "GROWTH",
      description:
        "We help businesses grow with scalable IT services that improve efficiency, productivity, and revenue. Modern technology and proven practice build future-ready systems for startups and enterprises.",
    },
  ],
};

/* ---------------------------------------------------------------
   Left panel visuals (one per step, all built from real content)
   --------------------------------------------------------------- */

const TeamVisual = () => (
  <div className="absolute inset-0 flex flex-col gap-3 p-4 sm:p-5">
    <div className="flex items-center justify-between">
      <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#E4E9E8]">
        Delivery Team
      </span>
      <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#7DE087]">
        In-House
      </span>
    </div>

    <div className="flex flex-1 gap-3 sm:gap-4">
      <div className="relative w-[46%] overflow-hidden rounded-md ring-1 ring-white/10">
        <Image
          src="/images/about-meeting.png"
          alt="TechSolutionor team planning a project"
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 200px, 40vw"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-2 py-1.5">
          <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-white">
            Strategy Session
          </span>
        </div>
      </div>

      <div className="flex w-[54%] flex-col justify-between">
        <div>
          <p className="font-display text-2xl leading-none text-white sm:text-3xl xl:text-4xl">
            ONE
            <br />
            TEAM
          </p>
          <p className="mt-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.16em] text-[#C5D0CD]">
            Design · Development · Strategy
          </p>
        </div>

        <ul className="mt-3 space-y-1.5">
          {["Discovery", "Development", "Deployment"].map((step) => (
            <li
              key={step}
              className="flex items-center gap-2 border-t border-white/10 pt-1.5 first:border-t-0 first:pt-0"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#41B349]" />
              <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#C5D0CD]">
                {step}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div className="flex items-center justify-between border-t border-white/10 pt-2">
      <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#C5D0CD]">
        Clear updates. Shared ownership.
      </span>
      <span className="flex gap-1" aria-hidden="true">
        <span className="h-1 w-4 rounded-full bg-[#41B349]" />
        <span className="h-1 w-4 rounded-full bg-white/20" />
        <span className="h-1 w-4 rounded-full bg-white/20" />
      </span>
    </div>
  </div>
);

const GoalVisual = () => {
  const gradientId = React.useId();
  const chartWidth = 300;
  const chartHeight = 150;
  const plotTop = 14;
  const plotBottom = 138;
  const ticks = [100, 75, 50, 25, 0];
  const getY = (percent) => plotBottom - (percent / 100) * (plotBottom - plotTop);
  const stages = [
    { label: "Plan", percent: 15 },
    { label: "Build", percent: 55 },
    { label: "Measure", percent: 90 },
  ];
  const [plan, build, measure] = stages.map((stage, index) => ({
    ...stage,
    x: index * (chartWidth / 2),
    y: getY(stage.percent),
  }));
  const progressPath = [
    `M ${plan.x} ${plan.y}`,
    `C 50 ${plan.y}, 100 ${build.y + 15}, ${build.x} ${build.y}`,
    `S 250 ${measure.y + 12}, ${measure.x} ${measure.y}`,
  ].join(" ");
  const progressSummary = stages.map(({ label, percent }) => `${label} ${percent}%`).join(", ");

  return (
    <div className="absolute inset-0 flex flex-col p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#E4E9E8]">
          Goal Progress
        </span>
        <span className="rounded-full border border-[#41B349]/40 bg-[#41B349]/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.16em] text-[#7DE087]">
          On Target
        </span>
      </div>

      <div
        className="mt-3 grid min-h-0 flex-1 grid-cols-[auto_minmax(0,1fr)] grid-rows-[minmax(0,1fr)_auto] gap-x-2 gap-y-1.5 pr-2 sm:gap-x-3 sm:pr-3"
        role="img"
        aria-label={`Illustrative goal progress. ${progressSummary}.`}
      >
        <div className="relative w-8 font-mono text-[10px] tabular-nums text-[#C5D0CD]">
          {ticks.map((tick) => (
            <span
              key={tick}
              className="absolute right-0 -translate-y-1/2"
              style={{ top: `${(getY(tick) / chartHeight) * 100}%` }}
            >
              {tick}%
            </span>
          ))}
        </div>

        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${gradientId}-area`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#41B349" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#41B349" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`${gradientId}-line`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#65C86E" />
              <stop offset="100%" stopColor="#7DE087" />
            </linearGradient>
          </defs>

          <motion.path
            d={`${progressPath} L ${chartWidth} ${plotBottom} H 0 Z`}
            fill={`url(#${gradientId}-area)`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.7, ease: "easeOut" }}
          />

          {ticks.map((tick) => (
            <line
              key={tick}
              x1="0"
              y1={getY(tick)}
              x2={chartWidth}
              y2={getY(tick)}
              stroke={tick === 0 ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.14)"}
              strokeDasharray={tick === 0 ? undefined : "3 4"}
              vectorEffect="non-scaling-stroke"
            />
          ))}

          <line
            x1="0"
            y1={plotTop}
            x2="0"
            y2={plotBottom + 4}
            stroke="rgba(255,255,255,0.25)"
            vectorEffect="non-scaling-stroke"
          />

          {[build, measure].map(({ label, x, y }) => (
            <line
              key={label}
              x1={x}
              y1={y}
              x2={x}
              y2={plotBottom + 4}
              stroke="rgba(255,255,255,0.25)"
              strokeDasharray="3 4"
              vectorEffect="non-scaling-stroke"
            />
          ))}

          <motion.path
            d={progressPath}
            fill="none"
            stroke={`url(#${gradientId}-line)`}
            strokeWidth="2.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.8, ease: [0.33, 1, 0.68, 1] }}
          />

          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 1.55, ease: "easeOut" }}
          >
            <circle cx={plan.x} cy={plan.y} r="3.5" fill="#7DE087" />
            <circle cx={build.x} cy={build.y} r="3.5" fill="#7DE087" />
            <circle cx={measure.x} cy={measure.y} r="8" fill="#41B349" fillOpacity="0.28" />
            <circle cx={measure.x} cy={measure.y} r="4.5" fill="#7DE087" />
            <circle
              className="wwd-chart-pulse"
              cx={measure.x}
              cy={measure.y}
              r="9"
              fill="none"
              stroke="#41B349"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          </motion.g>
        </svg>

        <div className="col-start-2 grid grid-cols-3 font-mono text-[10px] tabular-nums">
          {stages.map(({ label, percent }) => (
            <span key={label} className="text-center first:text-left last:text-right">
              <span className="block uppercase tracking-wide text-[#C5D0CD]">{label}</span>
              <span className="block font-semibold text-[#7DE087]">{percent}%</span>
            </span>
          ))}
        </div>
      </div>

      <p className="mt-2 border-t border-white/10 pt-2 font-mono text-[8px] uppercase tracking-[0.16em] text-[#C5D0CD]">
        Illustrative project progress
      </p>
    </div>
  );
};

const GrowthVisual = () => {
  const cards = [
    {
      label: "Web",
      accent: "#41B349",
      image: "/images/home-growth/web.webp",
      alt: "Desktop monitor displaying a web dashboard",
    },
    {
      label: "Apps",
      accent: "#E9C46A",
      image: "/images/home-growth/apps.webp",
      alt: "Two phones displaying a mobile app",
    },
    {
      label: "UI/UX",
      accent: "#5B8DEF",
      image: "/images/home-growth/ui-ux.webp",
      alt: "Interface design boards with component layouts",
    },
    {
      label: "SEO",
      accent: "#F4A261",
      image: "/images/home-growth/seo.webp",
      alt: "Search analytics dashboard with a rising trend line",
    },
    {
      label: "Cloud",
      accent: "#8ECAE6",
      image: "/images/home-growth/cloud.webp",
      alt: "Server racks in a cloud data center",
    },
    {
      label: "Support",
      accent: "#B9BEC7",
      image: "/images/home-growth/support.webp",
      alt: "Customer support specialist wearing a headset",
    },
  ];

  return (
    <div className="absolute inset-0 flex flex-col p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#E4E9E8]">
          Service Stack
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#7DE087]">
          Scalable
        </span>
      </div>

      <div className="mt-3 grid flex-1 grid-cols-3 grid-rows-2 gap-2 sm:gap-2.5">
        {cards.map((card, i) => (
          <div
            key={card.label}
            className="wwd-mini-card group/card relative flex flex-col justify-between overflow-hidden rounded-md border border-white/10"
            style={{ animationDelay: `${i * 0.35}s` }}
          >
            <Image
              src={card.image}
              alt={card.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover/card:scale-105"
              sizes="(min-width: 1024px) 150px, 30vw"
            />
            <span
              className="relative m-1.5 h-[3px] w-5 rounded-full"
              style={{ backgroundColor: card.accent }}
              aria-hidden="true"
            />
            <span className="relative p-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-white drop-shadow-[0_1px_2px_#000]">
              {card.label}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-2 border-t border-white/10 pt-2 font-mono text-[8px] uppercase tracking-[0.16em] text-[#C5D0CD]">
        Efficiency · Productivity · Revenue
      </p>
    </div>
  );
};

const PANEL_VISUALS = [TeamVisual, GoalVisual, GrowthVisual];

const WhatWeDo = ({ cmsContent }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const stepsRef = useRef(null);
  const stepsInView = useInView(stepsRef, { amount: 0.25 });

  const sectionTitle = getCmsVal(
    cmsContent,
    defaultWhatWeDo.sectionTitle,
    "whatwedo"
  );

  const steps = defaultWhatWeDo.cards.map((item) => ({
    label: item.label,
    title: getCmsVal(cmsContent, item.title, "whatwedo"),
    description: getCmsVal(cmsContent, item.description, "whatwedo"),
  }));

  const total = steps.length;
  const progressPlaying = stepsInView && !paused;
  const showPanelSheen = PANEL_VISUALS[activeIndex] !== GrowthVisual;

  return (
    <section className="relative overflow-hidden bg-[#FFFFFF] py-14 sm:py-20 md:py-24">
      <style>{`
        @keyframes wwd-mini-float {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -3px, 0); }
        }
        @keyframes wwd-rule-sweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes wwd-step-fill {
          from { transform: scaleY(0); }
          to { transform: scaleY(1); }
        }
        .wwd-step-progress {
          transform-origin: top;
          animation: wwd-step-fill 7s linear both;
        }
        @keyframes wwd-chart-ring {
          0% { transform: scale(0.85); opacity: 0.7; }
          70% { transform: scale(1.9); opacity: 0; }
          100% { transform: scale(1.9); opacity: 0; }
        }
        .wwd-mini-card {
          animation: wwd-mini-float 6s ease-in-out infinite;
          will-change: transform;
        }
        .wwd-chart-pulse {
          transform-box: fill-box;
          transform-origin: center;
          animation: wwd-chart-ring 2.4s ease-out 1.9s infinite;
        }
        .wwd-panel-sheen::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.045) 50%, transparent 60%);
          animation: wwd-rule-sweep 9s linear infinite;
          pointer-events: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .wwd-mini-card, .wwd-chart-pulse, .wwd-panel-sheen::after, .wwd-step-progress { animation: none !important; }
        }
      `}</style>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-2.5">
            <span className="h-px w-6 bg-[#41B349]" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8A8A8A]">
              {sectionTitle}
            </span>
            <span className="h-px w-6 bg-[#41B349]" aria-hidden="true" />
          </div>

          <SectionHeading
            size="section"
            theme="dark"
            className="text-[30px] leading-[1.02] sm:text-4xl md:text-[46px] lg:text-[56px] xl:text-[62px]"
          >
            Empowering Digital Growth
            <span className="mt-1 block text-[#41B349]">{"& Tech Excellence"}</span>
          </SectionHeading>

          <p className="mx-auto mt-5 max-w-xl font-jakarta text-[13px] leading-relaxed text-[#5B6470] sm:text-sm md:text-[15px]">
            One team, one process, three commitments. Every project starts with
            a plan and ends with a launch we stand behind.
          </p>
        </motion.div>

        {/* Panel + list */}
        <div className="mt-10 grid grid-cols-1 items-start gap-10 sm:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-14 xl:gap-20">
          {/* Visual panel */}
          <motion.div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[520px] lg:sticky lg:top-24"
          >
            <div className="wwd-panel relative overflow-hidden rounded-xl bg-[#41B349] p-2.5 shadow-[0_28px_70px_-30px_rgba(20,22,26,0.6)] ring-1 ring-black/30 sm:p-3">
              <div className="flex items-center justify-between px-1.5 pb-2.5 font-semibold text-[#07150C]">
                <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#14161A]" />
                  Techsolutionor
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em]">
                  {String(activeIndex + 1).padStart(2, "0")}/
                  {String(total).padStart(2, "0")}
                </span>
              </div>

              <div
                className={`relative aspect-[4/3] overflow-hidden rounded-lg bg-[#1B1E24] ring-1 ring-white/5 ${showPanelSheen ? "wwd-panel-sheen" : ""}`}
              >
                {PANEL_VISUALS.map((Visual, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={idx}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <Visual
                        key={
                          idx === 1
                            ? isActive
                              ? `goal-play-${activeIndex}`
                              : "goal-idle"
                            : idx
                        }
                      />
                    </div>
                  );
                })}
              </div>

              <div className="flex gap-1 pt-2.5" aria-hidden="true">
                <span className="h-[3px] flex-1 rounded-full bg-[#14161A]" />
                <span className="h-[3px] flex-1 rounded-full bg-[#E9C46A]" />
                <span className="h-[3px] flex-1 rounded-full bg-[#F4A261]" />
                <span className="h-[3px] flex-[2] rounded-full bg-white/15" />
              </div>
            </div>
          </motion.div>

          {/* Steps list */}
          <div>
            <div ref={stepsRef} className="border-t border-[#E4E4E4]">
              {steps.map((step, i) => {
                const isActive = i === activeIndex;
                return (
                  <div
                    key={step.title}
                    className="relative border-b border-[#E4E4E4]"
                  >
                    {isActive && (
                      <span
                        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[2px] bg-[#41B349]/20"
                        aria-hidden="true"
                      >
                        <span
                          className="wwd-step-progress block h-full bg-[#41B349]"
                          style={{ animationPlayState: progressPlaying ? "running" : "paused" }}
                          onAnimationEnd={() => {
                            setActiveIndex((current) =>
                              current === i ? (current + 1) % total : current
                            );
                          }}
                        />
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      aria-expanded={isActive}
                      aria-controls={`wwd-step-${i}`}
                      className={`group w-full cursor-pointer py-5 pl-5 text-left transition-colors duration-300 sm:py-6 sm:pl-7 ${
                        isActive ? "bg-[#FFFFFF]" : "hover:bg-[#F7F8F7]"
                      }`}
                    >
                      <div className="mb-2 flex items-center gap-2.5">
                        <span
                          className={`font-mono text-[10px] tracking-[0.16em] transition-colors duration-300 ${
                            isActive ? "text-[#41B349]" : "text-[#B0B0B0]"
                          }`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#9A9A9A]">
                          {step.label}
                        </span>
                        <span
                          className={`h-px flex-1 transition-colors duration-300 ${
                            isActive ? "bg-[#41B349]/40" : "bg-transparent"
                          }`}
                          aria-hidden="true"
                        />
                      </div>

                      <h3
                        className={`font-display text-[22px] uppercase leading-[1.05] tracking-tight transition-colors duration-300 sm:text-[26px] md:text-[30px] ${
                          isActive
                            ? "text-[#14161A]"
                            : "text-[#BDBDBD] group-hover:text-[#8A8A8A]"
                        }`}
                      >
                        {step.title}
                      </h3>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            id={`wwd-step-${i}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="max-w-lg pt-2.5 font-jakarta text-[13px] leading-relaxed text-[#5B6470] sm:text-sm">
                              {step.description}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>
                );
              })}
            </div>

            <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#9A9A9A]">
              Based in the UAE · Working worldwide
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
