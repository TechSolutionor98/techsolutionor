"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { useQuote } from "../../../../app/_context/QuoteContext";

import { getCmsVal } from "@/lib/api-helper";
import {
  SectionBadge,
  SectionHeading,
  HighlightWord,
  SectionParagraph,
  ButtonText,
} from "@/components/Typography";

export const defaultNewsletter = {
  title: "Ready to scale your digital presence?\nHire the TechSolutionor team to\nhandle your project.",
  buttonText: "Hire Us",
};

const formatNewsletterTitle = (fullTitle) => {
  if (!fullTitle) return { line1: "", line2: "", line3: "" };
  const str = String(fullTitle).trim();
  if (str.includes("\n")) {
    const lines = str.split("\n").map((l) => l.trim()).filter(Boolean);
    return {
      line1: lines[0] || "",
      line2: lines[1] || "",
      line3: lines.slice(2).join(" ") || "",
    };
  }
  if (str.includes("?")) {
    const parts = str.split("?");
    const line1 = (parts[0] + "?").trim();
    const rest = (parts.slice(1).join("?")).trim();
    const restParts = rest.split(" ");
    if (restParts.length >= 4) {
      const line2 = restParts.slice(0, 5).join(" ");
      const line3 = restParts.slice(5).join(" ");
      return { line1, line2, line3 };
    }
    return { line1, line2: rest, line3: "" };
  }
  return { line1: str, line2: "", line3: "" };
};

const Newsletter = ({ content, cmsContent }) => {
  const { openQuote } = useQuote();
  const rawData = { ...defaultNewsletter, ...(content || {}) };
  const rawTitle =
    rawData.title ||
    `${rawData.titleLine1 || ""}\n${rawData.titleLine2 || ""}\n${rawData.titleLine3 || ""}`.trim();

  const title = getCmsVal(cmsContent, rawTitle, "newsletter");
  const buttonText = getCmsVal(cmsContent, rawData.buttonText, "newsletter");
  const description = getCmsVal(cmsContent, rawData.description || "", "newsletter");
  const { line1, line2, line3 } = formatNewsletterTitle(title);

  return (
    <section className="w-full bg-[#FFFFFF] py-10 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8">
      <style>{`
        @keyframes nl-glow-breathe {
          0%, 100% { opacity: 0.35; }
          50% { opacity: 0.75; }
        }
        @keyframes nl-badge-float {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -4px, 0); }
        }
        .nl-glow { animation: nl-glow-breathe 9s ease-in-out infinite; will-change: opacity; }
        .nl-badge-float { animation: nl-badge-float 6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .nl-glow, .nl-badge-float { animation: none !important; }
        }
      `}</style>

      {/* Main Glassmorphic CTA Card Container */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-6xl mx-auto rounded-3xl bg-[#0D0F12] border border-gray-800 p-6 sm:p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-10 md:gap-12 relative overflow-hidden"
      >
        
        {/* Top Glowing Green Accent Line */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-[#41B349] to-transparent opacity-90" />

        {/* Soft Ambient Breathing Glow */}
        <div
          aria-hidden="true"
          className="nl-glow pointer-events-none absolute -top-28 -right-24 w-80 h-80 rounded-full bg-[#41B349]/20 blur-3xl"
        />

        {/* Left Column: Heading & Pill Badge */}
        <div className="max-w-2xl text-center md:text-left z-10">
          <div className="nl-badge-float inline-block mb-4">
            <SectionBadge variant="dark">
              READY TO SCALE YOUR BUSINESS?
            </SectionBadge>
          </div>

          <SectionHeading 
            as="h2" 
            size="section" 
            theme="light"
            className="text-xl sm:text-3xl md:text-5xl"
          >
            <span>{line1}</span>
            {line2 && (
              <HighlightWord as="span" className="block mt-1.5">
                {line2} {line3 && <span>{line3}</span>}
              </HighlightWord>
            )}
          </SectionHeading>

          {description && (
            <SectionParagraph size="md" theme="light" className="mt-4 text-gray-300">
              {description}
            </SectionParagraph>
          )}
        </div>

        {/* Right Column: CTA Button */}
        <div className="shrink-0 z-10 w-full sm:w-auto flex justify-center">
          <button
            onClick={openQuote}
            className="w-full sm:w-auto justify-center inline-flex items-center gap-3 sm:gap-4 bg-[#41B349] hover:bg-[#36963d] text-[#FCFCFC] px-6 sm:px-10 py-3.5 sm:py-5 rounded-full hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer border-2 border-white/60 group"
          >
            <ButtonText className="text-sm sm:text-base md:text-lg">
              {buttonText}
            </ButtonText>
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white text-[#0D0F12] flex items-center justify-center shadow-md group-hover:translate-x-1 transition-transform duration-300">
              <FaArrowRight size={13} className="text-[#0D0F12]" />
            </div>
          </button>
        </div>

      </motion.div>
    </section>
  );
};

export default Newsletter;
