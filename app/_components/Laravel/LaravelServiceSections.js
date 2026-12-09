import { Layers, Plug, RefreshCw, Wrench } from "lucide-react";
import { CardHeading, HighlightWord, SectionHeading, SectionParagraph } from "@/components/Typography";

const SERVICES = [
  {
    title: "Custom Laravel Development",
    description: "Build a web application around how your business works, from user accounts and permissions to the tools your team uses every day.",
    icon: Layers,
  },
  {
    title: "API Development & Integrations",
    description: "Connect your Laravel application with payment providers, customer records, and existing business systems.",
    icon: Plug,
  },
  {
    title: "Laravel Upgrades & Migrations",
    description: "Update Laravel, PHP, and dependencies while planning around the data and workflows your team depends on.",
    icon: RefreshCw,
  },
  {
    title: "Maintenance & Improvements",
    description: "Resolve bugs, improve slow workflows, and add features as your needs change.",
    icon: Wrench,
  },
];

const PROCESS = [
  {
    title: "Understand your needs",
    description: "We discuss your goals, who will use the application, and where it needs to fit with your existing tools.",
  },
  {
    title: "Plan the build",
    description: "We agree on features, priorities, and milestones so you know what each stage will deliver.",
  },
  {
    title: "Develop and test",
    description: "We build the Laravel application in stages and check the workflows and integrations your team will rely on.",
  },
  {
    title: "Launch and hand over",
    description: "We prepare the release, walk your team through the application, and agree on the support you need after launch.",
  },
];

export function LaravelDevelopmentServices() {
  return (
    <section aria-labelledby="laravel-development-services" className="bg-brand-50 py-14 sm:py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-start lg:gap-12 lg:px-8">
        <div className="max-w-md lg:pt-5">
          <SectionHeading id="laravel-development-services" className="text-balance">
            Our Laravel <HighlightWord className="text-[#247529]!">Development Services</HighlightWord>
          </SectionHeading>
          <SectionParagraph size="lg" className="mt-4">
            Get help building a new Laravel application, connecting it to your business tools, or improving the one you already run.
          </SectionParagraph>
        </div>

        <ul role="list" className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {SERVICES.map(({ title, description, icon: Icon }) => (
            <li key={title} className="rounded-2xl border border-brand-200 bg-white p-5 sm:p-6">
              <div className="mb-4 grid size-10 place-items-center rounded-xl bg-brand-100 text-[#247529]">
                <Icon aria-hidden="true" size={20} />
              </div>
              <CardHeading size="sm">{title}</CardHeading>
              <SectionParagraph size="sm" className="mt-2">{description}</SectionParagraph>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function LaravelDevelopmentProcess() {
  return (
    <section aria-labelledby="laravel-development-process" className="bg-brand-50 py-14 sm:py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <SectionHeading id="laravel-development-process" className="text-balance">
            Our Development <HighlightWord className="text-[#247529]!">Process</HighlightWord>
          </SectionHeading>
          <SectionParagraph size="lg" className="mt-4">
            Here’s what to expect from your first conversation with us through the launch of your Laravel application.
          </SectionParagraph>
        </div>

        <ol role="list" className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {PROCESS.map(({ title, description }, index) => (
            <li key={title} className="border-t-2 border-brand-200 pt-4 sm:pt-5">
              <span aria-hidden="true" className="mb-3 grid size-9 place-items-center rounded-full bg-brand-100 font-jakarta text-sm font-bold text-[#247529]">
                {index + 1}
              </span>
              <CardHeading size="sm">{title}</CardHeading>
              <SectionParagraph size="sm" className="mt-2">{description}</SectionParagraph>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
