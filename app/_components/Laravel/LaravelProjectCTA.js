"use client";

import { ArrowUpRight } from "lucide-react";
import { useQuote } from "@/app/_context/QuoteContext";
import { HighlightWord, SectionHeading, SectionParagraph } from "@/components/Typography";

export default function LaravelProjectCTA() {
  const { openQuote } = useQuote();

  return (
    <section aria-labelledby="laravel-project-heading" className="bg-white pb-14 sm:pb-20 md:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-6 rounded-3xl bg-[#101a15] bg-[radial-gradient(ellipse_at_top_right,#274c33,transparent_70%)] p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
          <div className="min-w-0 max-w-2xl">
            <SectionHeading id="laravel-project-heading" theme="light" className="text-balance">
              Let&apos;s Build Something <HighlightWord className="text-[#a5e9ac]!">Exceptional</HighlightWord>
            </SectionHeading>
            <SectionParagraph theme="light" className="mt-4 max-w-lg">
              Tell us what you’d like to build or improve. We’ll discuss your goals and help you decide where to start.
            </SectionParagraph>
          </div>

          <button
            type="button"
            onClick={openQuote}
            className="inline-flex min-h-12 max-w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-200 px-5 py-3 text-center font-jakarta text-sm font-bold text-brand-950 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-200 motion-safe:transition-colors"
          >
            Discuss Your Project
            <ArrowUpRight aria-hidden="true" size={16} className="shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
}
