"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useQuote } from "@/app/_context/QuoteContext";
import { HighlightWord, SectionBadge, SectionHeading } from "@/components/Typography";
import GraphicReveal from "../GraphicReveal";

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

const CONTROL_STYLE = "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-[#90D78E] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#90D78E]";

export default function GraphicVisualShowcase() {
  const { openQuote } = useQuote();
  const carouselRef = useRef(null);
  const isVisible = useInView(carouselRef, { amount: 0.2 });
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const isRotating = isPlaying && isVisible && !reducedMotion && !isHovered;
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
        <GraphicReveal className="mb-7 flex flex-col items-start justify-between gap-5 sm:mb-8 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <SectionBadge as="p" pulse={false} className="mb-3 text-[#247529]!">
              Live Design Showcase
            </SectionBadge>
            <SectionHeading id="visual-showcase-heading" className="text-balance">
              UI/UX &amp; Creative{" "}
              <HighlightWord className="text-[#247529]!">Work In Motion.</HighlightWord>
            </SectionHeading>
          </div>

          <button
            type="button"
            onClick={openQuote}
            className="group inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-3 rounded-full bg-[#247529] px-5 py-2.5 font-jakarta text-sm font-bold text-white transition-colors hover:bg-[#1c6022] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#247529]"
          >
            Start Your Design Project
            <ArrowUpRight aria-hidden="true" className="size-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
          </button>
        </GraphicReveal>

        <GraphicReveal
          delay={0.06}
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
          className="grid overflow-hidden rounded-3xl border border-[#41B349]/20 bg-[#0D0F12] p-2.5 shadow-soft sm:p-3 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]"
        >
          <div ref={carouselRef} id="graphic-showcase-image" className="relative isolate aspect-[3/2] overflow-hidden rounded-2xl bg-[#28362a]">
            <AnimatePresence initial={false}>
              <motion.div
                key={slide.image}
                initial={reducedMotion ? false : { opacity: 0.55, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: reducedMotion ? 0 : 0.35, ease: "easeOut" }}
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
            </AnimatePresence>
          </div>

          <div className="flex min-w-0 flex-col justify-center gap-5 px-3.5 pb-3.5 pt-5 text-white sm:gap-6 sm:px-6 sm:pb-5 lg:px-6 lg:py-5 xl:px-8">
            <div aria-live={isPlaying ? "off" : "polite"} aria-atomic="true" className="sm:min-h-24">
              <p className="font-jakarta text-xs font-bold uppercase tracking-[0.13em] text-[#90D78E]">{slide.label}</p>
              <h3 className="mt-2 font-display text-2xl uppercase leading-tight sm:text-3xl xl:text-4xl">{slide.title}</h3>
              <p className="mt-2 max-w-[38ch] font-jakarta text-base leading-relaxed text-slate-300">{slide.description}</p>
            </div>

            <div className="grid grid-cols-3 gap-2" role="group" aria-label="Choose a design concept">
              {SLIDES.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  aria-pressed={index === activeIndex}
                  aria-controls="graphic-showcase-image"
                  onClick={() => selectSlide(index)}
                  className="flex min-w-0 cursor-pointer flex-col gap-1.5 rounded-xl border border-white/20 p-1.5 text-left text-slate-300 transition-colors hover:border-white/40 aria-pressed:border-[#90D78E] aria-pressed:bg-[#41B349]/15 aria-pressed:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#90D78E]"
                >
                  <span className="relative block aspect-[3/2] w-full overflow-hidden rounded-md bg-[#28362a]">
                    <Image src={item.image} alt="" fill sizes="(min-width: 1280px) 115px, (min-width: 1024px) 9vw, calc((100vw - 100px) / 3)" className="object-cover" />
                  </span>
                  <span className="px-0.5 pb-0.5 font-jakarta text-xs font-semibold leading-snug">{item.label}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-4">
              <p className="font-jakarta text-sm font-semibold tabular-nums text-slate-300">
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
        </GraphicReveal>
      </div>
    </section>
  );
}
