"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useQuote } from "@/app/_context/QuoteContext";
import { HighlightWord, SectionHeading } from "@/components/Typography";

const SLIDES = [
  {
    label: "Web interfaces",
    title: "SaaS analytics dashboard",
    description: "A web dashboard that puts performance metrics, traffic trends, and reporting in one workspace.",
    image: "/images/graphic-design/analytics-console.webp",
    alt: "Dark analytics dashboard with lime accents, a traffic chart, and performance widgets",
  },
  {
    label: "Mobile UX",
    title: "Mobile banking experience",
    description: "Three connected screens for checking a balance, building savings, and confirming a payment.",
    image: "/images/graphic-design/mobile-product.webp",
    alt: "Three phones showing a balance overview, a savings goal, and a payment confirmation",
  },
  {
    label: "Design systems",
    title: "Product component library",
    description: "A shared set of colors, type styles, and reusable controls for a consistent product interface.",
    image: "/images/graphic-design/component-library.webp",
    alt: "Lavender design system board with color swatches, typography, controls, and UI cards",
  },
];

const CONTROL_STYLE = "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-white/40 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300";

export default function GraphicVisualShowcase() {
  const { openQuote } = useQuote();
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const isRotating = isPlaying && !reducedMotion && !isHovered;
  const slide = SLIDES[activeIndex];

  useEffect(() => {
    if (!isRotating) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % SLIDES.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isRotating]);

  function selectSlide(index) {
    setIsPlaying(false);
    setActiveIndex((index + SLIDES.length) % SLIDES.length);
  }

  return (
    <section aria-labelledby="visual-showcase-heading" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col items-start justify-between gap-5 sm:mb-8 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <p className="mb-3 flex items-center gap-2.5 font-jakarta text-xs font-bold uppercase tracking-[0.15em] text-brand-800">
              <span aria-hidden="true" className="size-2 rounded-full bg-brand-600" />
              Live Design Showcase
            </p>
            <SectionHeading id="visual-showcase-heading" className="text-balance">
              UI/UX &amp; Creative{" "}
              <HighlightWord className="text-[#247529]!">Work In Motion.</HighlightWord>
            </SectionHeading>
          </div>

          <button
            type="button"
            onClick={openQuote}
            className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-3 rounded-full bg-[#0d0f12] px-5 py-2.5 font-jakarta text-sm font-bold text-white transition-colors hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-700"
          >
            Start Your Design Project
            <ArrowUpRight aria-hidden="true" className="size-4 text-brand-300" />
          </button>
        </div>

        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Featured design concepts"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={(event) => {
            if (event.target.matches(":focus-visible") && !event.currentTarget.contains(event.relatedTarget)) {
              setIsPlaying(false);
            }
          }}
          className="grid overflow-hidden rounded-3xl bg-[#101711] p-2.5 shadow-soft sm:p-3 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]"
        >
          <div id="graphic-showcase-image" className="relative isolate aspect-[3/2] overflow-hidden rounded-2xl bg-[#28362a]">
            <motion.div
              key={slide.image}
              initial={reducedMotion || activeIndex === 0 ? false : { opacity: 0.55, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                sizes="(min-width: 1280px) 750px, (min-width: 1024px) 60vw, (min-width: 640px) calc(100vw - 72px), calc(100vw - 52px)"
                className="object-cover"
              />
            </motion.div>
          </div>

          <div className="flex min-w-0 flex-col justify-center gap-5 px-3.5 pb-3.5 pt-5 text-white sm:gap-6 sm:px-6 sm:pb-5 lg:px-6 lg:py-5 xl:px-8">
            <div aria-live={isPlaying ? "off" : "polite"} aria-atomic="true" className="sm:min-h-24">
              <p className="font-jakarta text-xs font-bold uppercase tracking-[0.13em] text-brand-300">{slide.label}</p>
              <h3 className="mt-2 font-display text-2xl uppercase leading-tight sm:text-3xl xl:text-4xl">{slide.title}</h3>
              <p className="mt-2 max-w-[38ch] font-jakarta text-base leading-relaxed text-[#c9d5cb]">{slide.description}</p>
            </div>

            <div className="grid grid-cols-3 gap-2" role="group" aria-label="Choose a design concept">
              {SLIDES.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  aria-pressed={index === activeIndex}
                  aria-controls="graphic-showcase-image"
                  onClick={() => selectSlide(index)}
                  className="flex min-w-0 cursor-pointer flex-col gap-1.5 rounded-xl border border-white/20 p-1.5 text-left text-[#c9d5cb] transition-colors hover:border-white/40 aria-pressed:border-brand-300 aria-pressed:bg-brand-300/10 aria-pressed:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300"
                >
                  <span className="relative block aspect-[3/2] w-full overflow-hidden rounded-md bg-[#28362a]">
                    <Image src={item.image} alt="" fill sizes="(min-width: 1280px) 115px, (min-width: 1024px) 9vw, calc((100vw - 100px) / 3)" className="object-cover" />
                  </span>
                  <span className="px-0.5 pb-0.5 font-jakarta text-xs font-semibold leading-snug">{item.label}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-4">
              <p className="font-jakarta text-sm font-semibold tabular-nums text-[#c9d5cb]">
                <span className="text-white">{activeIndex + 1}</span> / {SLIDES.length}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                  onClick={() => setIsPlaying((playing) => !playing)}
                  className={`${CONTROL_STYLE} motion-reduce:hidden`}
                >
                  {isPlaying ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}
                </button>
                <button type="button" aria-label="Previous design" onClick={() => selectSlide(activeIndex - 1)} className={CONTROL_STYLE}>
                  <ChevronLeft aria-hidden="true" className="size-5" />
                </button>
                <button type="button" aria-label="Next design" onClick={() => selectSlide(activeIndex + 1)} className={CONTROL_STYLE}>
                  <ChevronRight aria-hidden="true" className="size-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
