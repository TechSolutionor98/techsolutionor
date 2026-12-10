"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowRight, FaBriefcase } from "react-icons/fa";
import {
  FaGlobe,
  FaMobileScreenButton,
  FaLaptopCode,
  FaCartShopping,
  FaPalette,
  FaShareNodes,
  FaBullhorn,
  FaBullseye,
  FaMagnifyingGlassChart,
  FaPenNib,
} from "react-icons/fa6";
import { getCmsVal } from "@/lib/api-helper";
import {
  SectionBadge,
  SectionHeading,
  HighlightWord,
  SectionParagraph,
  CardHeading,
  CardParagraph,
  ButtonText,
} from "@/components/Typography";

export const defaultServicesWeOffer = {
  titleTop: "Services",
  titleBottom: "We Offer",
  description:
    "We deliver innovative digital and IT solutions tailored to your business needs, helping you improve efficiency, scale operations, and accelerate growth. Our services combine advanced technologies, strategic execution, and dedicated customer support to ensure measurable results for businesses worldwide, with a strong focus on the UAE market.",
  exploreButtonText: "Explore More",
  cards: [
    { title: "Web Development", link: "/services/web-development" },
    { title: "App Development", link: "/services/app-development" },
    { title: "Software Development", link: "/services/software-development" },
    { title: "Ecommerce Development", link: "/services/ecommerce-development" },
    { title: "Graphics & UI/UX", link: "/services/graphics-designing" },
    { title: "Social Media", link: "/services/social-media" },
    { title: "Digital Marketing", link: "/services/digital-marketing" },
    { title: "PPC & Amazon", link: "/services/ppc-amazon" },
    { title: "Search Engine Optimization", link: "/services/seo" },
    { title: "Content Writing", link: "/services/content-writing" },
  ],
};

const serviceIcons = [
  FaGlobe,
  FaMobileScreenButton,
  FaLaptopCode,
  FaCartShopping,
  FaPalette,
  FaShareNodes,
  FaBullhorn,
  FaBullseye,
  FaMagnifyingGlassChart,
  FaPenNib,
];

const ServicesWeOffer = ({ cmsContent }) => {
  const [activeIdx, setActiveIdx] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const titleTop = getCmsVal(cmsContent, defaultServicesWeOffer.titleTop, "servicesweoffer");
  const titleBottom = getCmsVal(cmsContent, defaultServicesWeOffer.titleBottom, "servicesweoffer");
  const description = getCmsVal(cmsContent, defaultServicesWeOffer.description, "servicesweoffer");
  const exploreButtonText = getCmsVal(cmsContent, defaultServicesWeOffer.exploreButtonText, "servicesweoffer");

  const cardsData = defaultServicesWeOffer.cards.map((defaultCard, index) => {
    const fullTitle = getCmsVal(cmsContent, defaultCard.title, "servicesweoffer");
    const IconComponent = serviceIcons[index] || FaGlobe;

    return {
      id: index,
      icon: IconComponent,
      title: fullTitle,
      link: defaultCard.link || "/services",
    };
  });

  const activeService = activeIdx !== null ? cardsData[activeIdx] : null;

  return (
    <section className="relative overflow-hidden bg-[#FFFFFF] py-12 sm:py-16 md:py-24">
      {/* CSS Rules for Responsive Orbit & Hover Pause */}
      <style>{`
        .services-orbit-container {
          --orbit-radius: 116px;
        }
        @media (min-width: 360px) {
          .services-orbit-container {
            --orbit-radius: 126px;
          }
        }
        @media (min-width: 380px) {
          .services-orbit-container {
            --orbit-radius: 136px;
          }
        }
        @media (min-width: 480px) {
          .services-orbit-container {
            --orbit-radius: 158px;
          }
        }
        @media (min-width: 640px) {
          .services-orbit-container {
            --orbit-radius: 210px;
          }
        }
        @media (min-width: 768px) {
          .services-orbit-container {
            --orbit-radius: 230px;
          }
        }
        @media (min-width: 1024px) {
          .services-orbit-container {
            --orbit-radius: 270px;
          }
        }

        @keyframes orbitRotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        @keyframes counterRotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(-360deg);
          }
        }
        .revolving-orbit-track {
          animation: orbitRotate 38s linear infinite;
        }
        .revolving-orbit-track.orbit-paused {
          animation-play-state: paused !important;
        }
        .revolving-counter-node {
          animation: counterRotate 38s linear infinite;
        }
        .revolving-counter-node.orbit-paused {
          animation-play-state: paused !important;
        }
        @keyframes swoHubPulse {
          0%, 100% { opacity: 0.45; }
          50% { opacity: 1; }
        }
        .swo-hub-pulse {
          animation: swoHubPulse 6s ease-in-out infinite;
          will-change: opacity;
        }
        @keyframes swoFloat {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -5px, 0); }
        }
        .swo-badge-float {
          animation: swoFloat 6.5s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .revolving-orbit-track,
          .revolving-counter-node,
          .swo-hub-pulse,
          .swo-badge-float {
            animation: none !important;
          }
        }
      `}</style>

      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] bg-[#41B349]/10 blur-[140px] rounded-full pointer-events-none" />

      {/* Header Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-16"
        >
          <div className="swo-badge-float inline-block">
            <SectionBadge variant="light" className="mb-3">
              EXPERT IT & DIGITAL SOLUTIONS
            </SectionBadge>
          </div>

          <SectionHeading as="h2" size="section" theme="dark">
            {titleTop} <HighlightWord>{titleBottom}</HighlightWord>
          </SectionHeading>

          <SectionParagraph size="md" className="mt-3 sm:mt-4">
            {description}
          </SectionParagraph>
        </motion.div>
      </div>

      {/* Revolving Orbital Service Showcase (10 Services) */}
      <div 
        className="relative z-10 w-full max-w-full overflow-hidden flex flex-col items-center justify-center min-h-[470px] min-[380px]:min-h-[510px] min-[480px]:min-h-[560px] sm:min-h-[700px] px-2 sm:px-4"
        onMouseLeave={() => {
          setIsPaused(false);
          setActiveIdx(null);
        }}
      >
        
        {/* Orbital Wheel Container */}
        <div 
          className="services-orbit-container relative w-[290px] h-[290px] min-[360px]:w-[315px] min-[360px]:h-[315px] min-[380px]:w-[340px] min-[380px]:h-[340px] min-[480px]:w-[395px] min-[480px]:h-[395px] sm:w-[560px] sm:h-[560px] md:w-[640px] md:h-[640px] flex items-center justify-center"
          onMouseLeave={() => {
            setIsPaused(false);
            setActiveIdx(null);
          }}
        >

          {/* Revolving Orbit Track */}
          <div
            className={`absolute inset-0 w-full h-full pointer-events-none revolving-orbit-track ${
              isPaused ? 'orbit-paused' : ''
            }`}
          >
            {cardsData.map((item, i) => {
              const total = cardsData.length;
              const angleDeg = (i * 360) / total;
              const angleRad = (angleDeg * Math.PI) / 180;

              const cosVal = Number(Math.cos(angleRad).toFixed(4));
              const sinVal = Number(Math.sin(angleRad).toFixed(4));

              const isActive = activeIdx === i;
              const IconComponent = item.icon;

              return (
                <div
                  key={i}
                  suppressHydrationWarning
                  className="absolute left-1/2 top-1/2 cursor-pointer transition-all duration-300 z-10 pointer-events-auto"
                  style={{
                    transform: `translate(-50%, -50%) translate(calc(${cosVal} * var(--orbit-radius, 270px)), calc(${sinVal} * var(--orbit-radius, 270px)))`,
                  }}
                  onClick={() => {
                    setIsPaused(true);
                    setActiveIdx(i);
                  }}
                  onMouseEnter={() => {
                    setIsPaused(true);
                    setActiveIdx(i);
                  }}
                >
                  {/* Counter-Rotating Node to Keep Text & Icon Upright */}
                  <div
                    className={`flex flex-col items-center group revolving-counter-node ${
                      isPaused ? 'orbit-paused' : ''
                    }`}
                  >
                    {/* Node Circle Badge */}
                    <div 
                      className={`w-8 h-8 min-[380px]:w-9 min-[380px]:h-9 min-[480px]:w-11 min-[480px]:h-11 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all duration-300 shadow-md ${
                        isActive
                          ? "bg-[#41B349] border-2 sm:border-4 border-white scale-110 shadow-[0_0_20px_rgba(65,179,73,0.5)]"
                          : "bg-white border sm:border-2 border-gray-200 group-hover:bg-[#41B349] group-hover:border-white group-hover:scale-110"
                      }`}
                    >
                      <IconComponent
                        className={`w-3.5 h-3.5 min-[380px]:w-4 min-[380px]:h-4 sm:w-7 sm:h-7 transition-colors duration-300 ${
                          isActive ? "text-white" : "text-black group-hover:text-white"
                        }`}
                      />
                    </div>

                    {/* Node Title Label with Clear Margin */}
                    <span 
                      className={`mt-1 sm:mt-3 text-[9px] min-[380px]:text-[10px] sm:text-xs font-display uppercase tracking-tight text-center max-w-[62px] min-[380px]:max-w-[72px] min-[480px]:max-w-[88px] sm:max-w-[115px] leading-tight transition-colors duration-300 ${
                        isActive ? "text-[#41B349] scale-105" : "text-[#0D0F12] group-hover:text-[#41B349]"
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Central Hub Card */}
          <div 
            className="relative z-20 w-32 h-32 min-[380px]:w-36 min-[380px]:h-36 min-[480px]:w-44 min-[480px]:h-44 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full bg-[#0D0F12] border-2 min-[380px]:border-3 sm:border-4 border-[#41B349]/50 shadow-[0_0_30px_rgba(65,179,73,0.3)] sm:shadow-[0_0_60px_rgba(65,179,73,0.3)] flex flex-col items-center justify-center p-2 min-[380px]:p-3 sm:p-6 text-center transition-all duration-500 overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => {
              setIsPaused(false);
              setActiveIdx(null);
            }}
          >
            <div className="swo-hub-pulse absolute inset-0 bg-gradient-to-b from-[#41B349]/15 to-transparent pointer-events-none" />

            <AnimatePresence mode="wait">
              {activeService ? (
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col items-center justify-center w-full px-1"
                >
                  <div className="w-6 h-6 min-[380px]:w-8 min-[380px]:h-8 sm:w-13 sm:h-13 rounded-full bg-[#41B349] border sm:border-2 border-white flex items-center justify-center mb-1 sm:mb-2 shadow-md">
                    {activeService.icon && (
                      <activeService.icon className="w-3.5 h-3.5 min-[380px]:w-4 min-[380px]:h-4 sm:w-7 sm:h-7 text-white transition-colors duration-300" />
                    )}
                  </div>

                  <CardHeading 
                    as="h3" 
                    theme="light"
                    className="text-[11px] min-[380px]:text-xs sm:text-lg leading-tight px-1 sm:px-2 mb-1 sm:mb-2.5 line-clamp-1 sm:line-clamp-none text-center"
                  >
                    {activeService.title}
                  </CardHeading>

                  <Link href={activeService.link}>
                    <button className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#41B349] text-[#FCFCFC] px-2.5 min-[380px]:px-3.5 sm:px-5 py-1 sm:py-2 rounded-full shadow-[0_5px_15px_rgba(65,179,73,0.4)] hover:scale-105 active:scale-95 transition-all duration-300 border border-white/60 cursor-pointer">
                      <ButtonText className="text-[9px] min-[380px]:text-[10px] sm:text-sm">View Details</ButtonText>
                      <FaArrowRight size={9} className="sm:text-xs" />
                    </button>
                  </Link>
                </motion.div>
              ) : (
                <motion.div
                  key="default-hub"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col items-center justify-center w-full px-1"
                >
                  <div className="w-6 h-6 min-[380px]:w-7 min-[380px]:h-7 sm:w-12 sm:h-12 rounded-full bg-[#41B349]/20 border border-[#41B349] flex items-center justify-center mb-1 sm:mb-2 text-[#41B349]">
                    <FaBriefcase size={12} className="sm:hidden" />
                    <FaBriefcase size={18} className="hidden sm:block" />
                  </div>

                  <CardHeading 
                    as="h3" 
                    theme="light"
                    className="text-[11px] min-[380px]:text-xs sm:text-xl tracking-wider uppercase mb-0.5 sm:mb-1 text-center"
                  >
                    OUR SERVICES
                  </CardHeading>

                  <CardParagraph 
                    theme="light"
                    className="text-[9px] min-[380px]:text-[10px] sm:text-sm mb-1 min-[380px]:mb-1.5 sm:mb-3"
                  >
                    Explore our offerings
                  </CardParagraph>

                  <Link href="/services">
                    <button className="inline-flex items-center gap-1.5 sm:gap-2 bg-white/10 hover:bg-[#41B349] text-white px-2.5 min-[380px]:px-3.5 sm:px-5 py-1 sm:py-2 rounded-full transition-all duration-300 border border-white/20 hover:border-[#41B349] cursor-pointer">
                      <ButtonText className="text-[9px] min-[380px]:text-[10px] sm:text-sm">
                        {(() => {
                          const text = exploreButtonText || "Explore More";
                          const parts = text.split(" ");
                          if (parts.length > 1 && parts[parts.length - 1].toLowerCase() === "more") {
                            return (
                              <>
                                {parts.slice(0, -1).join(" ")}{" "}
                                <span className="hidden sm:inline">{parts[parts.length - 1]}</span>
                              </>
                            );
                          }
                          return text;
                        })()}
                      </ButtonText>
                      <FaArrowRight size={9} className="sm:text-xs" />
                    </button>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ServicesWeOffer;
