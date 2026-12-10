"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaCheckCircle, FaShieldAlt, FaBullseye, FaRocket, FaAward } from "react-icons/fa";
import { useQuote } from "@/app/_context/QuoteContext";
import GoodServicess from '../../../../components/Images/goodservices.png';
import Value from '../../../../components/Images/value.png';
import Mission from '../../../../components/Images/mission.png';
import Goal from '../../../../components/Images/goal.png';
import { getCmsVal } from "@/lib/api-helper";
import { SectionBadge, SectionHeading, HighlightWord, SectionParagraph, CardHeading, CardParagraph, ButtonText } from "@/components/Typography";

// Honeycomb Left SVG Accent (matching design reference screenshot)
const HoneycombPatternLeft = () => (
  <svg
    className="absolute left-0 top-1/3 -translate-y-1/2 w-64 sm:w-80 md:w-[420px] h-auto pointer-events-none opacity-30 z-0 hidden sm:block"
    viewBox="0 0 300 600"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g className="gs-hex-lines" stroke="#41B349" strokeWidth="1.5" strokeOpacity="0.35">
      <polygon points="50,50 90,25 130,50 130,100 90,125 50,100" />
      <polygon points="130,50 170,25 210,50 210,100 170,125 130,100" />
      <polygon points="10,125 50,100 90,125 90,175 50,200 10,175" />
      <polygon points="90,125 130,100 170,125 170,175 130,200 90,175" />
      <polygon points="170,125 210,100 250,125 250,175 210,200 170,175" />
      <polygon points="50,200 90,175 130,200 130,250 90,275 50,250" />
      <polygon points="130,200 170,175 210,200 210,250 170,275 130,250" />
      <polygon points="10,275 50,250 90,275 90,325 50,350 10,325" />
      <polygon points="90,275 130,250 170,275 170,325 130,350 90,325" />
      <polygon points="170,275 210,250 250,275 250,325 210,350 170,325" />
      <polygon points="50,350 90,325 130,350 130,400 90,425 50,400" />
      <polygon points="130,350 170,325 210,350 210,400 170,425 130,400" />
      <polygon points="90,425 130,400 170,425 170,475 130,500 90,475" />
    </g>
    <polygon points="10,125 50,100 90,125 90,175 50,200 10,175" fill="#41B349" fillOpacity="0.85" />
    <polygon points="170,275 210,250 250,275 250,325 210,350 170,325" fill="#41B349" fillOpacity="0.85" />
  </svg>
);

// Honeycomb Right SVG Accent (matching design reference screenshot)
const HoneycombPatternRight = () => (
  <svg
    className="absolute right-0 top-1/3 -translate-y-1/2 w-64 sm:w-80 md:w-[420px] h-auto pointer-events-none opacity-30 z-0 hidden sm:block"
    viewBox="0 0 300 600"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g className="gs-hex-lines gs-hex-lines-alt" stroke="#41B349" strokeWidth="1.5" strokeOpacity="0.35">
      <polygon points="170,50 210,25 250,50 250,100 210,125 170,100" />
      <polygon points="90,50 130,25 170,50 170,100 130,125 90,100" />
      <polygon points="210,125 250,100 290,125 290,175 250,200 210,175" />
      <polygon points="130,125 170,100 210,125 210,175 170,200 130,175" />
      <polygon points="50,125 90,100 130,125 130,175 90,200 50,175" />
      <polygon points="170,200 210,175 250,200 250,250 210,275 170,250" />
      <polygon points="90,200 130,175 170,200 170,250 130,275 90,250" />
      <polygon points="210,275 250,250 290,275 290,325 250,350 210,325" />
      <polygon points="130,275 170,250 210,275 210,325 170,350 130,325" />
      <polygon points="50,275 90,250 130,275 130,325 90,350 50,325" />
      <polygon points="170,350 210,325 250,350 250,400 210,425 170,400" />
      <polygon points="90,350 130,325 170,350 170,400 130,425 90,400" />
      <polygon points="130,425 170,400 210,425 210,475 170,500 130,475" />
    </g>
    <polygon points="210,125 250,100 290,125 290,175 250,200 210,175" fill="#41B349" fillOpacity="0.85" />
    <polygon points="90,350 130,325 170,350 170,400 130,425 90,400" fill="#41B349" fillOpacity="0.85" />
  </svg>
);

const GoodServices = ({ cmsContent }) => {
  const [inView, setInView] = useState(false);
  const barRef = useRef(null);
  const { openQuote } = useQuote();

  const headingLine1 = getCmsVal(cmsContent, "You Can Rely on Us for", "goodservices");
  const headingLine2 = getCmsVal(cmsContent, "High-Quality Digital & IT Services", "goodservices");
  const paragraph1 = getCmsVal(
    cmsContent,
    "TECHSOLUTIONOR was founded to address the growing demand for expert IT advisory, web development, and digital solutions for businesses worldwide. Our mission is to help companies improve efficiency, maximize productivity, and achieve sustainable growth through cutting-edge technology and data-driven strategies.",
    "goodservices"
  );
  const paragraph2 = getCmsVal(
    cmsContent,
    "We believe in long-term partnerships, not one-time projects. By understanding your business challenges, goals, and market, especially within the UAE and global landscape, we deliver customized solutions that drive real results. Partner with TECHSOLUTIONOR to innovate, scale, and stay ahead in a competitive digital world.",
    "goodservices"
  );
  const serviceExcellenceTitle = getCmsVal(cmsContent, "Service Excellence", "goodservices");
  const serviceExcellencePercent = getCmsVal(cmsContent, "90", "goodservices");
  const getInTouchTitle = getCmsVal(cmsContent, "Get In Touch", "goodservices");
  const clientSatisfactionText = getCmsVal(cmsContent, "90% Client Satisfaction", "goodservices");
  const quoteButtonText = getCmsVal(cmsContent, "Get a Quote", "goodservices");
  const rightImage = getCmsVal(cmsContent, GoodServicess, "goodservices");

  const valuesCard = {
    icon: getCmsVal(cmsContent, Value, "goodservices"),
    title: getCmsVal(cmsContent, "Our Values", "goodservices"),
    list: ["Awareness", "Automation", "Growth", "Success", "Achievement", "Ease of Access"].map(item => getCmsVal(cmsContent, item, "goodservices")),
  };

  const missionCard = {
    icon: getCmsVal(cmsContent, Mission, "goodservices"),
    title: getCmsVal(cmsContent, "Our Mission", "goodservices"),
    list: ["Trust", "Responsibility", "Professionalism", "Client Satisfaction", "24/7 Support", "Customization"].map(item => getCmsVal(cmsContent, item, "goodservices")),
  };

  const goalsCard = {
    icon: getCmsVal(cmsContent, Goal, "goodservices"),
    title: getCmsVal(cmsContent, "Our Goals", "goodservices"),
    list: ["Cooperation", "Quick Services", "Fast Response", "Honesty", "Efficiency", "Integrity"].map(item => getCmsVal(cmsContent, item, "goodservices")),
  };

  useEffect(() => {
    const handleScroll = () => {
      if (!barRef.current) return;
      const rect = barRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setInView(true);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isRightImgDynamic = typeof rightImage === 'string' && (rightImage.startsWith('http') || rightImage.startsWith('/'));
  const isValuesImgDynamic = typeof valuesCard.icon === 'string' && (valuesCard.icon.startsWith('http') || valuesCard.icon.startsWith('/'));
  const isMissionImgDynamic = typeof missionCard.icon === 'string' && (missionCard.icon.startsWith('http') || missionCard.icon.startsWith('/'));
  const isGoalsImgDynamic = typeof goalsCard.icon === 'string' && (goalsCard.icon.startsWith('http') || goalsCard.icon.startsWith('/'));

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FAFCFB] via-[#FFFFFF] to-[#F5F9F6] py-12 sm:py-16 md:py-24">
      <style>{`
        @keyframes gs-hex-drift {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -12px, 0); }
        }
        @keyframes gs-hex-drift-alt {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, 10px, 0); }
        }
        @keyframes gs-ambient-breathe {
          0%, 100% { opacity: 0.55; }
          50% { opacity: 1; }
        }
        .gs-hex-lines {
          animation: gs-hex-drift 16s ease-in-out infinite;
          transform-origin: 50% 50%;
          will-change: transform;
        }
        .gs-hex-lines-alt {
          animation: gs-hex-drift-alt 19s ease-in-out 1.2s infinite;
        }
        .gs-ambient { animation: gs-ambient-breathe 12s ease-in-out infinite; will-change: opacity; }
        @media (prefers-reduced-motion: reduce) {
          .gs-hex-lines, .gs-hex-lines-alt, .gs-ambient { animation: none !important; }
        }
      `}</style>

      {/* Background Honeycomb Patterns (Direct Reference to Screenshot Design) */}
      <HoneycombPatternLeft />
      <HoneycombPatternRight />

      {/* Central Ambient Glow */}
      <div className="gs-ambient absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,_rgba(65,179,73,0.14)_0%,_transparent_65%)] pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Centered Section Header (Matching Design Reference Screenshot Layout) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto mb-10 sm:mb-14"
        >
          <div className="mb-4">
            <SectionBadge variant="light">
              ABOUT TECHSOLUTIONOR
            </SectionBadge>
          </div>

          <SectionHeading size="section" theme="dark">
            {headingLine1}{" "}
            <HighlightWord className="block sm:inline mt-1 sm:mt-0">{headingLine2}</HighlightWord>
          </SectionHeading>
        </motion.div>

        {/* Dual Showcase Cards */}
        <div className="relative max-w-6xl mx-auto">
          {/* 2-Card Showcase Container */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            
            {/* CARD 1: Core Mission & Founding Story */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white border-[4px] sm:border-[6px] border-white shadow-[0_20px_50px_rgba(65,179,73,0.12)] hover:shadow-[0_30px_60px_rgba(65,179,73,0.22)] rounded-2xl sm:rounded-[32px] p-5 sm:p-7 md:p-9 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1.5 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#41B349]/10 to-transparent rounded-bl-full pointer-events-none" />
              
              <div>
                <div className="flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-5">
                  <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#41B349]/10 text-[#41B349] flex items-center justify-center text-base sm:text-lg flex-shrink-0 shadow-xs">
                    <FaRocket />
                  </span>
                  <CardHeading 
                    as="h3" 
                    size="sm" 
                    theme="green" 
                    className="tracking-wide"
                  >
                    EXPERT IT ADVISORY
                  </CardHeading>
                </div>
                
                <CardParagraph 
                  size="xl" 
                  theme="slate" 
                  className="max-w-xl"
                >
                  {paragraph1}
                </CardParagraph>
              </div>
            </motion.div>

            {/* CARD 2: Partnership & Global Results + Visual Image Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="bg-white border-[4px] sm:border-[6px] border-white shadow-[0_20px_50px_rgba(65,179,73,0.12)] hover:shadow-[0_30px_60px_rgba(65,179,73,0.22)] rounded-2xl sm:rounded-[32px] p-5 sm:p-7 md:p-9 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-1.5 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#41B349]/10 to-transparent rounded-bl-full pointer-events-none" />

              <div>
                <div className="flex items-center gap-2.5 sm:gap-3 mb-4 sm:mb-5">
                  <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#41B349]/10 text-[#41B349] flex items-center justify-center text-base sm:text-lg flex-shrink-0 shadow-xs">
                    <FaAward />
                  </span>
                  <CardHeading 
                    as="h3" 
                    size="sm" 
                    theme="green" 
                    className="tracking-wide"
                  >
                    LONG-TERM PARTNERSHIPS
                  </CardHeading>
                </div>

                <CardParagraph 
                  size="xl" 
                  theme="slate" 
                  className="max-w-xl"
                >
                  {paragraph2}
                </CardParagraph>
              </div>
            </motion.div>

          </div>



        </div>

        {/* ========================================================================= */}
        {/* BENTO-STYLE CREATIVE CORE PILLARS SHOWCASE (VALUES, MISSION & GOALS) */}
        {/* ========================================================================= */}
        <div className="mt-14 sm:mt-20 md:mt-28">
          
          {/* Section Sub-Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
          >
            <div className="mb-3 flex justify-center">
              <SectionBadge 
                variant="light"
                icon={<FaShieldAlt className="w-3.5 h-3.5 text-[#2C9434]" />}
                pulse={false}
              >
                CORE ARCHITECTURE
              </SectionBadge>
            </div>
            <SectionHeading size="section" theme="dark" as="h3">
              Our Values, <HighlightWord>Mission</HighlightWord> & Goals
            </SectionHeading>
            <SectionParagraph size="lg" theme="slate" className="mt-3 max-w-2xl mx-auto">
              The foundational principles driving our technical delivery, client partnerships, and digital innovation.
            </SectionParagraph>
          </motion.div>

          {/* 3-Column Ultra-Premium Bento Grid Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* CARD 1: OUR VALUES */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group relative bg-[#0D0F12] rounded-3xl p-5 sm:p-7 md:p-8 border border-gray-800 flex flex-col justify-between shadow-[0_15px_40px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_50px_rgba(65,179,73,0.25)] hover:border-[#41B349]/70 transform hover:-translate-y-2.5 transition-all duration-300 relative overflow-hidden"
            >
              {/* Top Glowing Accent Bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-[#41B349] to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div>
                {/* Header Icon Viewport */}
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#181B24] to-[#11131A] border border-gray-800 flex items-center justify-center group-hover:border-[#41B349]/60 shadow-md transition-colors duration-300">
                    {isValuesImgDynamic ? (
                      <img src={valuesCard.icon} alt="Values" width={28} height={28} className="w-6 h-6 sm:w-7 sm:h-7 object-contain brightness-0 invert group-hover:scale-110 transition-transform duration-300" />
                    ) : (
                      <Image src={valuesCard.icon} alt="Values" width={28} height={28} className="w-6 h-6 sm:w-7 sm:h-7 object-contain brightness-0 invert group-hover:scale-110 transition-transform duration-300" />
                    )}
                  </div>
                </div>

                {/* Title */}
                <CardHeading 
                  size="lg"
                  theme="light"
                  as="h4"
                  className="group-hover:text-[#41B349] transition-colors duration-200 mb-3" 
                >
                  {valuesCard.title}
                </CardHeading>

                <CardParagraph size="sm" theme="light" className="mb-6">
                  Guiding principles driving every client engagement, technical architecture, and digital partnership.
                </CardParagraph>
              </div>

              {/* Value Items List Chips */}
              <div className="space-y-2.5 pt-4 border-t border-gray-800/80">
                {valuesCard.list.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-[#161922] border border-gray-800/90 text-white group-hover:border-[#41B349]/40 hover:bg-[#41B349] hover:text-white hover:translate-x-1 transition-all duration-200"
                  >
                    <FaCheckCircle className="text-[#41B349] group-hover:text-white shrink-0 transition-colors duration-200" size={14} />
                    <ButtonText className="text-xs sm:text-sm font-semibold">{item}</ButtonText>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* CARD 2: OUR MISSION */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="group relative bg-[#0D0F12] rounded-3xl p-5 sm:p-7 md:p-8 border border-gray-800 flex flex-col justify-between shadow-[0_15px_40px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_50px_rgba(65,179,73,0.25)] hover:border-[#41B349]/70 transform hover:-translate-y-2.5 transition-all duration-300 relative overflow-hidden"
            >
              {/* Top Glowing Accent Bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-[#41B349] to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div>
                {/* Header Icon Viewport */}
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#181B24] to-[#11131A] border border-gray-800 flex items-center justify-center group-hover:border-[#41B349]/60 shadow-md transition-colors duration-300">
                    {isMissionImgDynamic ? (
                      <img src={missionCard.icon} alt="Mission" width={28} height={28} className="w-6 h-6 sm:w-7 sm:h-7 object-contain brightness-0 invert group-hover:scale-110 transition-transform duration-300" />
                    ) : (
                      <Image src={missionCard.icon} alt="Mission" width={28} height={28} className="w-6 h-6 sm:w-7 sm:h-7 object-contain brightness-0 invert group-hover:scale-110 transition-transform duration-300" />
                    )}
                  </div>
                </div>

                {/* Title */}
                <CardHeading 
                  size="lg"
                  theme="light"
                  as="h4"
                  className="group-hover:text-[#41B349] transition-colors duration-200 mb-3" 
                >
                  {missionCard.title}
                </CardHeading>

                <CardParagraph size="sm" theme="light" className="mb-6">
                  Dedicated commitment to operational excellence, client growth, 24/7 support, and IT advisory.
                </CardParagraph>
              </div>

              {/* Mission Items List Chips */}
              <div className="space-y-2.5 pt-4 border-t border-gray-800/80">
                {missionCard.list.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-[#161922] border border-gray-800/90 text-white group-hover:border-[#41B349]/40 hover:bg-[#41B349] hover:text-white hover:translate-x-1 transition-all duration-200"
                  >
                    <FaCheckCircle className="text-[#41B349] group-hover:text-white shrink-0 transition-colors duration-200" size={14} />
                    <ButtonText className="text-xs sm:text-sm font-semibold">{item}</ButtonText>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* CARD 3: OUR GOALS */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="group relative bg-[#0D0F12] rounded-3xl p-5 sm:p-7 md:p-8 border border-gray-800 flex flex-col justify-between shadow-[0_15px_40px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_50px_rgba(65,179,73,0.25)] hover:border-[#41B349]/70 transform hover:-translate-y-2.5 transition-all duration-300 relative overflow-hidden"
            >
              {/* Top Glowing Accent Bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-[#41B349] to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div>
                {/* Header Icon Viewport */}
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#181B24] to-[#11131A] border border-gray-800 flex items-center justify-center group-hover:border-[#41B349]/60 shadow-md transition-colors duration-300">
                    {isGoalsImgDynamic ? (
                      <img src={goalsCard.icon} alt="Goals" width={28} height={28} className="w-6 h-6 sm:w-7 sm:h-7 object-contain brightness-0 invert group-hover:scale-110 transition-transform duration-300" />
                    ) : (
                      <Image src={goalsCard.icon} alt="Goals" width={28} height={28} className="w-6 h-6 sm:w-7 sm:h-7 object-contain brightness-0 invert group-hover:scale-110 transition-transform duration-300" />
                    )}
                  </div>
                </div>

                {/* Title */}
                <CardHeading 
                  size="lg"
                  theme="light"
                  as="h4"
                  className="group-hover:text-[#41B349] transition-colors duration-200 mb-3" 
                >
                  {goalsCard.title}
                </CardHeading>

                <CardParagraph size="sm" theme="light" className="mb-6">
                  Delivering rapid response times, transparent cooperation, and efficiency across all projects.
                </CardParagraph>
              </div>

              {/* Goals Items List Chips */}
              <div className="space-y-2.5 pt-4 border-t border-gray-800/80">
                {goalsCard.list.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-[#161922] border border-gray-800/90 text-white group-hover:border-[#41B349]/40 hover:bg-[#41B349] hover:text-white hover:translate-x-1 transition-all duration-200"
                  >
                    <FaCheckCircle className="text-[#41B349] group-hover:text-white shrink-0 transition-colors duration-200" size={14} />
                    <ButtonText className="text-xs sm:text-sm font-semibold">{item}</ButtonText>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default GoodServices;
