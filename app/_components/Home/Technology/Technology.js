"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

// Technology Icons / Logos
import Laravel from '../../../../components/Images/Laravel.png';
import JavaScript from '../../../../components/Images/JavaScript.png';
import Reactjs from '../../../../components/Images/react2.png';
import Python from '../../../../components/Images/py2.png';
import Swift from '../../../../components/Images/swift2.png';
import PHP from '../../../../components/Images/php-1-1.png';

import { getCmsVal } from "@/lib/api-helper";
import {
  SectionBadge,
  SectionHeading,
  HighlightWord,
  SectionParagraph,
  CardHeading,
  ButtonText,
} from "@/components/Typography";

export const defaultTechnology = {
  sectionTitle: "Technology",
  titleTop: "Modern",
  titleBottom: "Technologies",
  description:
    "We leverage modern web and software development technologies to create high-performance digital solutions tailored to your business goals. Our technology-first approach ensures that every project is not only scalable, supporting long-term growth, but also secure, protecting critical data and systems. By optimizing for speed, performance, and user experience, we deliver seamless solutions that engage users and drive results. From dynamic front-end interfaces to robust back-end systems, we follow industry best practices and use proven frameworks to deliver future-ready web and application solutions trusted by businesses globally and across the UAE.",
  exploreButtonText: "Explore More",
  techs: [
    { title: "Laravel Framework", link: "/technologies/laravel", icon: Laravel },
    { title: "JavaScript Engineering", link: "/technologies/javascript", icon: JavaScript },
    { title: "React Development", link: "/technologies/react", icon: Reactjs },
    { title: "Python & AI Solutions", link: "/technologies/python", icon: Python },
    { title: "Swift iOS Apps", link: "/technologies/swift", icon: Swift },
    { title: "PHP Backend", link: "/technologies/php", icon: PHP },
  ],
};

const techImages = [Laravel, JavaScript, Reactjs, Python, Swift, PHP];

const splitTitle = (fullTitle) => {
  if (!fullTitle) return { line1: "", line2: "" };
  const str = String(fullTitle).trim();
  if (str.includes("\n")) {
    const lines = str.split("\n");
    return { line1: lines[0].trim(), line2: lines.slice(1).join(" ").trim() };
  }
  const parts = str.split(" ");
  if (parts.length <= 1) return { line1: str, line2: "" };
  const line2 = parts.pop();
  const line1 = parts.join(" ");
  return { line1, line2 };
};

const Technology = ({ cmsContent }) => {
  const sectionTitle = getCmsVal(cmsContent, defaultTechnology.sectionTitle, "technology");
  const titleTop = getCmsVal(cmsContent, defaultTechnology.titleTop, "technology");
  const titleBottom = getCmsVal(cmsContent, defaultTechnology.titleBottom, "technology");
  const description = getCmsVal(cmsContent, defaultTechnology.description, "technology");
  const exploreButtonText = getCmsVal(cmsContent, defaultTechnology.exploreButtonText, "technology");

  const cardsData = defaultTechnology.techs.map((defaultCard, index) => {
    const staticImage = techImages[index];
    const imageVal = getCmsVal(cmsContent, staticImage, "technology");
    const fullTitle = getCmsVal(cmsContent, defaultCard.title, "technology");
    const { line1: titleLine1, line2: titleLine2 } = splitTitle(fullTitle);

    return {
      image: imageVal,
      title: fullTitle,
      titleLine1,
      titleLine2,
      link: defaultCard.link || "/technologies",
    };
  });

  const marqueeCards = [...cardsData, ...cardsData, ...cardsData];

  return (
    <section className="relative overflow-hidden bg-[#FFFFFF] py-12 sm:py-16 md:py-24">
      <style>{`
        @keyframes marqueeScroll {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-33.3333%);
          }
        }
        .tech-marquee-track {
          animation: marqueeScroll 28s linear infinite;
        }
        .tech-marquee-track:hover {
          animation-play-state: paused !important;
        }
        @keyframes svgBorderLineTravel {
          0% {
            stroke-dashoffset: 1440;
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          85% {
            opacity: 1;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 0;
          }
        }
        .tech-svg-border-line {
          stroke-dasharray: 240 1200;
          animation: svgBorderLineTravel 2.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        @keyframes techBadgeFloat {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, -5px, 0); }
        }
        .tech-badge-float {
          animation: techBadgeFloat 6.5s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .tech-marquee-track,
          .tech-svg-border-line,
          .tech-badge-float {
            animation: none !important;
          }
        }
      `}</style>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <div className="tech-badge-float inline-block mb-3">
            <SectionBadge variant="light">
              {sectionTitle.toUpperCase()}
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

      <div className="relative w-full overflow-hidden py-3 sm:py-4">
        <div className="flex gap-4 sm:gap-6 md:gap-8 w-max cursor-pointer tech-marquee-track">
          {marqueeCards.map((item, i) => {
            const isImgDynamic = typeof item.image === 'string' && (item.image.startsWith('http') || item.image.startsWith('/'));
            const cardConfigs = [
              {
                bgColor: "#EF7A35",
                hoverBg: "#D96520",
                borderAccent: "#FFFFFF",
                topAccent: "via-[#FFD0B3]",
                borderHover: "group-hover:border-white",
                titleColor: "text-white group-hover:text-[#FFF0E6]",
                badgeColor: "text-white font-extrabold",
                footerTextColor: "text-white font-extrabold group-hover:text-white",
                arrowClass: "bg-white/30 text-white group-hover:bg-white group-hover:text-[#D96520]",
                borderDivider: "border-white/60",
              },
              {
                bgColor: "#FFB904",
                hoverBg: "#E6A300",
                borderAccent: "#382600",
                topAccent: "via-[#FFF3C4]",
                borderHover: "group-hover:border-[#382600]",
                titleColor: "text-[#261A00] group-hover:text-black",
                badgeColor: "text-[#382600] font-extrabold",
                footerTextColor: "text-[#261A00] font-extrabold group-hover:text-black",
                arrowClass: "bg-black/20 text-[#261A00] group-hover:bg-[#261A00] group-hover:text-white",
                borderDivider: "border-black/50",
              },
              {
                bgColor: "#215A34",
                hoverBg: "#184527",
                borderAccent: "#6BE874",
                topAccent: "via-[#6BE874]",
                borderHover: "group-hover:border-[#6BE874]",
                titleColor: "text-white group-hover:text-[#88F293]",
                badgeColor: "text-white font-extrabold",
                footerTextColor: "text-white font-extrabold group-hover:text-[#88F293]",
                arrowClass: "bg-white/30 text-white group-hover:bg-[#6BE874] group-hover:text-[#184527]",
                borderDivider: "border-white/60",
              },
              {
                bgColor: "#0E0707",
                hoverBg: "#1E1212",
                borderAccent: "#FFFFFF",
                topAccent: "via-[#FFB3B3]",
                borderHover: "group-hover:border-white",
                titleColor: "text-white group-hover:text-[#FFE0E0]",
                badgeColor: "text-[#FFE7A8] font-extrabold",
                footerTextColor: "text-[#FFE7A8] font-extrabold group-hover:text-white",
                arrowClass: "bg-white/20 text-white group-hover:bg-white group-hover:text-[#0E0707]",
                borderDivider: "border-gray-700",
              },
              {
                bgColor: "#FFF0CF",
                hoverBg: "#FADB9D",
                borderAccent: "#D9961A",
                topAccent: "via-[#D9961A]",
                borderHover: "group-hover:border-[#D9961A]",
                titleColor: "text-[#3D2800] group-hover:text-[#1F1400]",
                badgeColor: "text-[#593900] font-extrabold",
                footerTextColor: "text-[#3D2800] font-extrabold group-hover:text-[#1F1400]",
                arrowClass: "bg-black/20 text-[#3D2800] group-hover:bg-[#593900] group-hover:text-white",
                borderDivider: "border-black/50",
              },
            ];

            const cfg = cardConfigs[i % cardConfigs.length];

            return (
              <Link key={i} href={item.link} className="block group shrink-0">
                <div
                  className={`w-[240px] min-[380px]:w-[270px] sm:w-[320px] md:w-[350px] h-[310px] min-[380px]:h-[340px] sm:h-[385px] rounded-3xl border border-transparent p-5 min-[380px]:p-6 sm:p-7 flex flex-col justify-between transform group-hover:[transform:perspective(1000px)_translateY(-10px)_rotateY(-3deg)] transition-all duration-300 relative overflow-hidden shadow-md will-change-transform ${cfg.borderHover}`}
                  style={{ backgroundColor: cfg.bgColor }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = cfg.hoverBg; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = cfg.bgColor; }}
                >
                  {/* Card Background Pattern Image */}
                  <div
                    className="absolute inset-0 z-0 bg-no-repeat bg-cover bg-bottom pointer-events-none opacity-100"
                    style={{ backgroundImage: "url('/images/ines.png')" }}
                  />

                  {/* SVG Corner-to-Corner Perimeter Border Line on Hover */}
                  <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 p-[1px]">
                    <svg className="w-full h-full overflow-visible">
                      <rect
                        x="1"
                        y="1"
                        width="99%"
                        height="99%"
                        rx="22"
                        fill="none"
                        stroke={cfg.borderAccent}
                        strokeWidth="2.5"
                        className="tech-svg-border-line"
                      />
                    </svg>
                  </div>

                  <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent ${cfg.topAccent} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                  <div className="relative z-10">
                    <CardHeading
                      as="h3"
                      size="md"
                      theme="inherit"
                      className={`text-lg min-[380px]:text-xl sm:text-2xl font-display uppercase tracking-tight leading-tight transition-colors duration-200 ${cfg.titleColor}`}
                    >
                      <span>{item.titleLine1}</span>
                      {item.titleLine2 && <span className="block mt-0.5">{item.titleLine2}</span>}
                    </CardHeading>
                  </div>

                  <div className="my-2 min-[380px]:my-3 sm:my-4 w-full h-[125px] min-[380px]:h-[145px] sm:h-[170px] flex items-center justify-center p-2 min-[380px]:p-3 sm:p-4 relative z-10">
                    {isImgDynamic ? (
                      <img
                        alt={item.title}
                        src={item.image}
                        width={150}
                        height={150}
                        className="w-24 h-24 min-[380px]:w-28 min-[380px]:h-28 sm:w-36 sm:h-36 max-h-[120px] min-[380px]:max-h-[145px] object-contain filter drop-shadow-md group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <Image
                        alt={item.title}
                        src={item.image}
                        width={150}
                        height={150}
                        className="w-24 h-24 min-[380px]:w-28 min-[380px]:h-28 sm:w-36 sm:h-36 max-h-[120px] min-[380px]:max-h-[145px] object-contain filter drop-shadow-md group-hover:scale-105 transition-transform duration-300"
                      />
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-1 relative z-10">
                    <ButtonText className={`text-xs uppercase tracking-wider transition-colors duration-200 ${cfg.footerTextColor}`}>
                      Explore Tech
                    </ButtonText>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${cfg.arrowClass}`}>
                      <FaArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Technology;
