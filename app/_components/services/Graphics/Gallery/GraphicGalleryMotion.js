"use client";

import { useState } from "react";
import Image from "next/image";
import { HighlightWord, SectionBadge, SectionHeading } from "@/components/Typography";
import GraphicReveal from "../GraphicReveal";

const ITEMS = [
  {
    title: "E-commerce storefront",
    category: "UI/UX Design",
    image: "/images/graphic-design/retail-storefront.webp",
    alt: "A cream and coral homeware storefront shown on desktop and mobile against a blue backdrop",
  },
  {
    title: "SaaS analytics dashboard",
    category: "UI/UX Design",
    image: "/images/graphic-design/gallery-saas-dashboard.webp",
    alt: "Ivory analytics dashboard with cobalt metrics, a rising area chart, and a spending breakdown",
  },
  {
    title: "Mobile app screens & flows",
    category: "Mobile UX",
    image: "/images/graphic-design/gallery-mobile-app.webp",
    alt: "Three phones showing Mediterranean destination discovery, a travel itinerary, and booking confirmation",
  },
  {
    title: "Design system & components",
    category: "UI/UX Design",
    image: "/images/graphic-design/gallery-ui-components.webp",
    alt: "Mint-backed design system board with typography, color swatches, controls, and a settings panel",
  },
  {
    title: "Brand identity & stationery",
    category: "Branding",
    image: "/images/graphic-design/gallery-brand-stationery.webp",
    alt: "Architecture studio stationery with a petrol-blue folder, cream letterhead, and cobalt envelope",
  },
  {
    title: "Investor pitch deck",
    category: "Presentations",
    image: "/images/graphic-design/gallery-investor-deck.webp",
    alt: "Forest-green and cream investor slides showing growth, market share, and quarterly revenue",
  },
];

const CATEGORIES = ["All", ...new Set(ITEMS.map((item) => item.category))];

export default function GraphicGalleryMotion() {
  const [category, setCategory] = useState("All");
  const items = category === "All" ? ITEMS : ITEMS.filter((item) => item.category === category);

  return (
    <section aria-labelledby="graphic-gallery-heading" className="border-y border-[#2E8234]/10 bg-[#41B349]/[0.045] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <GraphicReveal className="border-b border-[#2E8234]/20 pb-5 sm:pb-6">
          <SectionBadge as="p" pulse={false} className="mb-3 text-[#247529]!">
            Visual Design Gallery
          </SectionBadge>
          <SectionHeading id="graphic-gallery-heading" className="text-balance">
            Crafted Visuals &amp;{" "}
            <HighlightWord className="text-[#247529]!">Interfaces.</HighlightWord>
          </SectionHeading>
        </GraphicReveal>

        <div className="my-5 flex flex-wrap gap-2 sm:my-6" role="group" aria-label="Filter design gallery">
          {CATEGORIES.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={category === option}
              aria-controls="graphic-gallery-items"
              onClick={() => setCategory(option)}
              className="min-h-11 cursor-pointer rounded-full border border-[#2E8234]/20 bg-white px-4 py-2 font-jakarta text-sm font-semibold text-[#247529] transition-colors hover:border-[#2E8234] hover:bg-[#41B349]/5 aria-pressed:border-[#247529] aria-pressed:bg-[#247529] aria-pressed:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#247529]"
            >
              {option}
            </button>
          ))}
        </div>

        <p role="status" className="sr-only">{items.length} {items.length === 1 ? "design" : "designs"} shown</p>
        <ul id="graphic-gallery-items" className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {items.map((item, index) => (
            <GraphicReveal as="li" key={item.image} delay={(index % 3) * 0.05}>
              <article className="group flex h-full flex-col rounded-2xl border border-[#2E8234]/15 bg-white p-2.5">
                <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-brand-100">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1280px) 370px, (min-width: 1024px) calc((100vw - 168px) / 3), (min-width: 640px) calc((100vw - 112px) / 2), calc(100vw - 54px)"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center px-2.5 pb-2 pt-3.5 sm:px-3 sm:pb-3 sm:pt-4">
                  <p className="font-jakarta text-xs font-bold uppercase tracking-[0.1em] text-[#247529]">{item.category}</p>
                  <h3 className="mt-1 font-display text-xl uppercase leading-snug text-[#0d0f12] sm:text-[22px]">
                    {item.title}
                  </h3>
                </div>
              </article>
            </GraphicReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
