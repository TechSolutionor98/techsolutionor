"use client";

import React from "react";
import { motion } from "framer-motion";
import { getCmsVal } from "@/lib/api-helper";
import { SectionCaption } from "@/components/Typography";

const Star = () => (
  <span aria-hidden="true" className="text-[8px] leading-none opacity-70 mx-1.5 sm:mx-2">
    ✦
  </span>
);

const cards = [
  {
    number: "01",
    bg: "#ED8B2E",
    text: "#0A0A0A",
    tags: ["Your Website", "Your Apps", "Your Search"],
    title: "One team for all your digital work",
    desc: "We build your website, apps, and search visibility under one roof.",
  },
  {
    number: "02",
    bg: "#AE262A",
    text: "#FFFFFF",
    tags: ["Planning", "Design", "Build", "Reports"],
    title: "Planned and managed for you",
    desc: "We plan the sprint, agree each step with you, and send one clear report a month.",
  },
  {
    number: "03",
    bg: "#0A0A0A",
    text: "#FFFFFF",
    tags: ["Speed", "Security", "Uptime", "QA", "Analytics"],
    title: "Every task tracked. Every release tested.",
    desc: "We test each release before it goes live and track every page after launch.",
  },
  {
    number: "04",
    bg: "#393939",
    text: "#FFFFFF",
    tags: ["Ideas", "Design", "Code", "Content", "SEO"],
    title: "Strategy and development included",
    desc: "Our team writes the plan and builds the work. It is all in the fee.",
  },
];

const WhatYouGet = ({ cmsContent }) => {
  const headingLine1 = getCmsVal(cmsContent, "What You Get,", "whatyouget");
  const headingLine2 = getCmsVal(cmsContent, "Every Month.", "whatyouget");
  const asideText = getCmsVal(cmsContent, "Included in every plan.", "whatyouget");

  return (
    <section className="relative overflow-hidden bg-[#FFFFFF] py-14 sm:py-16 md:py-20">
      {/* Faint dot grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(10,10,10,0.14) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "linear-gradient(to bottom, black, transparent 85%)",
          WebkitMaskImage: "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1180px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10"
        >
          <div>
            <SectionCaption>Monthly Services</SectionCaption>
            <h2 className="font-display text-[38px] leading-[0.96] tracking-[-0.02em] uppercase min-[390px]:text-[44px] sm:text-[56px] md:text-[62px] lg:text-[68px]">
              <span className="block text-[#0A0A0A]">{headingLine1}</span>
              <span className="block text-[#41B349]">{headingLine2}</span>
            </h2>
          </div>
          <p className="font-jakarta text-[13px] font-medium text-[#4B5563] md:pb-2 md:text-right md:text-sm">
            {asideText}
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 md:gap-5">
          {cards.map((card, idx) => {
            const title = getCmsVal(cmsContent, card.title, "whatyouget");
            const desc = getCmsVal(cmsContent, card.desc, "whatyouget");

            return (
              <motion.article
                key={card.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.08 * idx }}
                className="flex min-h-[230px] flex-col justify-between gap-10 rounded-[14px] p-5 sm:min-h-[270px] sm:p-6"
                style={{ backgroundColor: card.bg, color: card.text }}
              >
                <div>
                  <span className="font-jakarta block text-[11px] font-semibold uppercase tracking-[0.12em] opacity-70">
                    {card.number}
                  </span>
                  <div className="mt-2 flex flex-wrap items-center font-jakarta text-[10px] font-bold uppercase tracking-[0.1em] sm:text-[11px]">
                    {card.tags.map((tag, i) => (
                      <React.Fragment key={tag}>
                        {i > 0 && <Star />}
                        <span>{tag}</span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-[26px] leading-[1.02] tracking-[-0.01em] uppercase sm:text-[30px] md:text-[34px]">
                    {title}
                  </h3>
                  <p className="font-jakarta mt-2.5 max-w-[34ch] text-[13px] leading-[1.5] font-normal opacity-90 sm:text-sm">
                    {desc}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatYouGet;
