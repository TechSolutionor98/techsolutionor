import Image from "next/image";
import { CardHeading, HighlightWord, SectionBadge, SectionHeading } from "@/components/Typography";
import GraphicReveal from "../GraphicReveal";

const STEPS = [
  {
    title: "Define the creative direction",
    description: "Identify who the design needs to reach, what it should communicate, and where it will appear.",
  },
  {
    title: "Build the visual identity",
    description: "Develop a logo, color palette, and typography that work together across formats.",
  },
  {
    title: "Prepare the final artwork",
    description: "Adapt the approved design for each format and deliver the files for print and digital use.",
  },
];

export default function GraphicDesignProcess() {
  return (
    <section aria-labelledby="graphic-design-process-heading" className="bg-white py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-12 lg:px-8 xl:gap-x-16">
        <GraphicReveal className="lg:col-start-1 lg:row-start-1">
          <SectionBadge as="p" pulse={false} className="mb-3 text-[#247529]!">
            Tech Solutionor Design Process
          </SectionBadge>
          <SectionHeading id="graphic-design-process-heading">
            From Brief to{" "}
            <span className="block">
              <HighlightWord className="text-[#247529]!">Final Artwork.</HighlightWord>
            </span>
          </SectionHeading>
          <p className="mt-4 max-w-md font-jakarta text-base leading-relaxed text-muted-strong">
            See how one visual identity takes shape across product packaging, print, and a digital campaign.
          </p>
        </GraphicReveal>

        <GraphicReveal as="figure" delay={0.06} className="m-0 self-center overflow-hidden rounded-3xl bg-[#0D0F12] ring-1 ring-[#41B349]/20 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="bg-[#e8c9a3]">
            <Image
              src="/images/graphic-design/citrus-club-brand-study.webp"
              alt="Citrus Club branding applied to two soda cans, a printed poster, and a social graphic on a phone"
              width={1536}
              height={1024}
              sizes="(min-width: 1280px) 672px, (min-width: 1024px) calc((100vw - 112px) * 7 / 12), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
              className="block h-auto w-full"
            />
          </div>
          <figcaption className="px-4 py-3.5 font-jakarta text-sm font-semibold text-white sm:px-5">
            Citrus Club <span className="font-normal text-slate-300">· Botanical soda branding concept</span>
          </figcaption>
        </GraphicReveal>

        <ol role="list" className="divide-y divide-[#2E8234]/20 border-y border-[#2E8234]/20 lg:col-start-1 lg:row-start-2">
          {STEPS.map(({ title, description }, index) => (
            <GraphicReveal as="li" key={title} delay={index * 0.06} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 py-4 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-4">
              <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-[#41B349]/10 font-jakarta text-xs font-bold text-[#247529] sm:size-10">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <CardHeading size="sm">{title}</CardHeading>
                <p className="mt-1 font-jakarta text-base leading-relaxed text-muted-strong">{description}</p>
              </div>
            </GraphicReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
