"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import TechBg from "@/components/Images/technologybannerbg.svg";
import TechHeroConstellation from "@/app/_components/Technologies/TechHeroConstellation";
import Faq from "@/components/Faq/Faq";
import { SectionBadge, HighlightWord } from "@/components/Typography";
import {
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  Cloud,
  Code2,
  Handshake,
  Layers3,
  LayoutDashboard,
  Link2,
  LockKeyhole,
  Megaphone,
  Network,
  PenTool,
  Search,
  ServerCog,
  ShieldCheck,
  Smartphone,
  Users,
  UsersRound,
} from "lucide-react";
import { PARTNERSHIP_CATEGORIES } from "./partnershipCategories";

const serviceLinks = [
  ["Web Development", "/services/web-development", Code2],
  ["Mobile App Development", "/services/app-development", Smartphone],
  ["Custom Software", "/services/software-development", ServerCog],
  ["E-Commerce Solutions", "/services/ecommerce-development", Layers3],
  ["UI/UX & Graphic Design", "/services/graphic-design", PenTool],
  ["Cloud & Integrations", "/services/software-development", Cloud],
  ["Digital Marketing", "/services/digital-marketing", Megaphone],
  ["SEO & Lead Generation", "/services/search-engine-optimization", Search],
];

const processSteps = [
  ["01", "Explore Our Programs", "Discover our four partnership models and find the opportunities that align with your business goals."],
  ["02", "Choose Your Partnership", "Select the partnership program that best matches your expertise, business model, and growth ambitions."],
  ["03", "Submit Your Application", "Complete your partnership application as an individual or company with the required business and contact information."],
  ["04", "Verification & Approval", "Verify your email and let our partnership team review your application, eligibility, and business objectives."],
  ["05", "Partner Onboarding", "Once approved, complete your onboarding, agree on partnership terms, and prepare for partner portal access when available."],
  ["06", "Develop Business Opportunities", "Identify new client opportunities and collaborate with our team on technology solutions, proposals, and project delivery."],
  ["07", "Expand Your Network", "Strengthen your business relationships, reach new clients, and explore network expansion opportunities within your partnership model."],
  ["08", "Grow Together", "Build long-term business opportunities, track your progress through available channels, and benefit from your agreed commercial arrangements."],
];

const portalTabs = [
  ["overview", "Overview", LayoutDashboard],
  ["clients", "Clients & leads", Users],
  ["projects", "Projects", BriefcaseBusiness],
  ["network", "Sub-agents", Network],
  ["earnings", "Earnings", BarChart3],
];

const portalContent = {
  overview: ["24", "Active opportunities", [["Northstar Commerce", "Discovery", "This week"], ["Vertex Systems", "Proposal", "Awaiting review"], ["Atlas Retail", "Delivery", "On track"]]],
  clients: ["18", "Tracked contacts", [["Northstar Commerce", "Referral", "Qualified"], ["Vertex Systems", "Inbound", "New lead"], ["Atlas Retail", "Existing client", "Active"]]],
  projects: ["07", "Projects in view", [["Atlas Retail", "POS platform", "72% complete"], ["Cedar Health", "Web application", "In discovery"], ["Nova Group", "SEO growth", "Monthly"]]],
  network: ["06", "Authorized sub-agents", [["A. Khan", "Main agent", "Active"], ["S. Malik", "Sub-agent", "3 opportunities"], ["R. Ahmed", "Sub-agent", "Awaiting review"]]],
  earnings: ["12", "Approved payout records", [["Q2 referral", "Approved terms", "Recorded"], ["March project", "Milestone", "Pending policy"], ["January support", "Retainer", "Recorded"]]],
};

function PortalPreview() {
  const [activeTab, setActiveTab] = useState("overview");
  const [metric, metricLabel, rows] = portalContent[activeTab];
  const activeLabel = portalTabs.find(([id]) => id === activeTab)?.[1];

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#111b15] p-3 shadow-[0_30px_80px_rgba(15,23,42,0.24)] sm:p-5">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#17251b]">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3"><span className="grid size-8 place-items-center rounded-lg bg-[#41B349] text-white"><LayoutDashboard className="size-4" /></span><span className="font-semibold text-white">Partner workspace</span></div>
          <span className="rounded-full border border-[#41B349]/30 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8fe19a]">Planned preview</span>
        </div>
        <div className="grid md:grid-cols-[180px_1fr]">
          <aside className="border-b border-white/10 p-3 md:border-b-0 md:border-r"><p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">Authorized modules</p><div className="flex gap-1 overflow-x-auto md:block md:space-y-1">{portalTabs.map(([id, label, Icon]) => <button key={id} type="button" onClick={() => setActiveTab(id)} aria-pressed={activeTab === id} className={`flex min-h-10 shrink-0 items-center gap-2 rounded-lg px-3 text-left text-xs font-medium transition md:w-full ${activeTab === id ? "bg-[#41B349] text-white" : "text-slate-300 hover:bg-white/5"}`}><Icon className="size-4" />{label}</button>)}</div></aside>
          <div className="min-w-0 p-4 sm:p-5"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs text-slate-400">Good morning, partner</p><h3 className="mt-1 font-display text-2xl uppercase tracking-tight text-white sm:text-3xl">{activeLabel}</h3></div><span className="text-[11px] text-slate-500">Illustrative data only</span></div><div className="mt-5 grid gap-3 sm:grid-cols-3"><div className="rounded-xl border border-white/10 bg-white/[0.04] p-4"><p className="text-[11px] text-slate-400">{metricLabel}</p><p className="mt-2 font-display text-3xl text-[#8fe19a]">{metric}</p></div><div className="rounded-xl border border-white/10 bg-white/[0.04] p-4"><p className="text-[11px] text-slate-400">Partner status</p><p className="mt-2 text-sm font-semibold text-white">Authorized access</p></div><div className="rounded-xl border border-white/10 bg-white/[0.04] p-4"><p className="text-[11px] text-slate-400">Workspace</p><p className="mt-2 text-sm font-semibold text-white">Planned portal</p></div></div><div className="mt-4 overflow-hidden rounded-xl border border-white/10"><div className="grid grid-cols-[1.3fr_1fr_0.8fr] border-b border-white/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500"><span>Record</span><span>Type</span><span>Status</span></div>{rows.map((row) => <div key={row.join("-")} className="grid grid-cols-[1.3fr_1fr_0.8fr] border-b border-white/5 px-3 py-3 text-xs text-slate-300 last:border-b-0"><span className="truncate pr-2 text-white">{row[0]}</span><span className="truncate pr-2">{row[1]}</span><span className="truncate text-[#8fe19a]">{row[2]}</span></div>)}</div></div>
        </div>
      </div>
    </div>
  );
}

function CategoryExplorer({ selectedId, onSelect }) {
  const selected = PARTNERSHIP_CATEGORIES.find((category) => category.id === selectedId) || PARTNERSHIP_CATEGORIES[0];
  return <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-8"><div className="space-y-2" role="tablist" aria-label="Partnership categories">{PARTNERSHIP_CATEGORIES.map((category, index) => <button key={category.id} type="button" role="tab" aria-selected={category.id === selected.id} onClick={() => onSelect(category.id)} className={`group flex min-h-[76px] w-full items-center gap-4 rounded-xl border px-4 py-4 text-left transition ${category.id === selected.id ? "border-[#41B349] bg-[#1B4E2C] text-white shadow-[0_14px_34px_rgba(27,78,44,0.16)]" : "border-slate-200 bg-white text-slate-800 hover:border-[#41B349]/60 hover:bg-[#f8fcf8]"}`}><span className={`font-display text-xl ${category.id === selected.id ? "text-[#9be7a3]" : "text-[#1B4E2C]"}`}>0{index + 1}</span><span className="min-w-0 flex-1"><span className="block font-semibold">{category.title}</span><span className={`mt-1 block text-xs ${category.id === selected.id ? "text-green-100" : "text-slate-500"}`}>{category.eyebrow}</span></span><ChevronRight className={`size-4 shrink-0 transition-transform ${category.id === selected.id ? "translate-x-1 text-[#9be7a3]" : "text-slate-400"}`} /></button>)}</div><article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_18px_55px_rgba(15,23,42,0.06)] sm:p-8" role="tabpanel" aria-live="polite"><div className="flex flex-wrap items-start justify-between gap-5"><div><p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2E8234]">{selected.eyebrow}</p><h3 className="mt-2 font-display text-3xl uppercase leading-[1.03] tracking-tight text-slate-900 sm:text-4xl">{selected.title}</h3></div><span className="rounded-full bg-[#41B349]/10 px-3 py-1.5 text-xs font-semibold text-[#1B4E2C]">Selected program</span></div><p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">{selected.summary}</p><div className="mt-7 grid gap-6 border-t border-slate-100 pt-6 sm:grid-cols-2"><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Designed for</p><p className="mt-2 text-sm leading-6 text-slate-700">{selected.audience}</p></div><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Business model</p><p className="mt-2 text-sm leading-6 text-slate-700">{selected.businessModel}</p></div></div><div className="mt-7 grid gap-6 border-t border-slate-100 pt-6 sm:grid-cols-2"><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Relevant opportunities</p><ul className="mt-3 space-y-2">{selected.opportunities.map((item) => <li key={item} className="flex items-start gap-2 text-sm text-slate-700"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#41B349]" />{item}</li>)}</ul></div><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">Partner benefits</p><ul className="mt-3 space-y-2">{selected.benefits.map((item) => <li key={item} className="flex items-start gap-2 text-sm text-slate-700"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#41B349]" />{item}</li>)}</ul></div></div><div className="mt-8 flex flex-wrap gap-3"><Link href={`/agent-partnership?category=${selected.id}`} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2E8234] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#256f2c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E8234]">Apply for this program <ArrowRight className="size-4" /></Link></div></article></div>;
}

function ScrollLink({ href, children, className = "" }) { return <a href={href} className={className}>{children}</a>; }

export default function BecomeAPartnerContent() {
  const [selectedCategory, setSelectedCategory] = useState(PARTNERSHIP_CATEGORIES[0].id);
  const faqs = [
    { question: "What is the Tech Solutionor Partnership Program?", answer: "It is a structured way for individuals and companies to connect businesses with Tech Solutionor services, collaborate on product and engineering work, build integrations, or deliver agency projects together." },
    { question: "Who can become a partner?", answer: "Independent professionals, agents, agencies, software houses, development teams, product companies, API providers, and other organizations may apply. Each application is reviewed for fit and eligibility." },
    { question: "Which partnership category should I choose?", answer: "Choose Agents & Companies for business referrals and client acquisition, Software Builders for software engineering and collaborative product development, Product & API Integration Partners for integrations and API connectivity, or Agency Partnerships for white-label services, outsourcing, and long-term agency collaboration." },
    { question: "What is the difference between Individual and Company?", answer: "Individual and Company describe who is submitting the application and who will own the relationship. They are applicant types, not partnership categories." },
    { question: "How do I submit my application?", answer: "Select a category on this page and use its Apply button. You will continue to the existing Agent Partnership application, verify your work email, complete the required details, review the acknowledgements, and submit your electronic signature." },
    { question: "How does approval work?", answer: "Applications are reviewed by the Tech Solutionor team. Approval, commercial terms, attribution, and any eligible payment conditions are confirmed in the written partnership agreement for the approved relationship." },
    { question: "How will I access my Agent Portal?", answer: "The Agent Portal is planned. Approved partners will receive access when the portal is available, with modules and permissions assigned by Super Admin." },
    { question: "Can I create and manage sub-agents?", answer: "Authorized agents may be able to create and manage sub-agents in the planned platform. Access, visibility, and actions will depend on Super Admin permissions and approved policies." },
    { question: "How are commissions determined?", answer: "Any eligible commission or payment is determined by the written partnership terms for the approved opportunity. This page does not promise a percentage, timeline, or guaranteed earnings." },
  ];

  return <main className="partner-landing min-h-screen bg-white text-[#111827] max-[639px]:[&_h2]:text-3xl">
    <section className="relative overflow-hidden bg-white px-5 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-16"><div className="pointer-events-none absolute left-0 top-0 opacity-70"><Image src={TechBg} alt="" width={420} height={420} className="w-[340px]" /></div><TechHeroConstellation /><div className="relative z-10 mx-auto max-w-6xl text-center"><SectionBadge>GLOBAL PARTNERSHIP NETWORK</SectionBadge><h1 className="mx-auto mt-7 max-w-[calc(100vw-2rem)] break-words text-center font-display text-4xl uppercase leading-[0.94] tracking-[-0.035em] text-[#0D0F12] min-[420px]:text-5xl sm:max-w-5xl sm:text-7xl md:text-8xl lg:text-[92px]">Grow With Us.<br /><span className="text-[#1B4E2C]">Build Your Business.</span></h1><p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">Partner with Tech Solutionor to unlock new business opportunities, expand your service capabilities, and deliver innovative technology solutions to your clients.</p><div className="mt-9 flex flex-wrap justify-center gap-3"><ScrollLink href="#partner-tracks" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#2E8234] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_26px_rgba(46,130,52,0.2)] transition hover:bg-[#256f2c]">Explore partnership programs <ArrowRight className="size-4" /></ScrollLink></div><div className="mx-auto mt-14 grid max-w-4xl gap-3 text-left sm:grid-cols-3"><div className="rounded-xl border border-slate-200 bg-white p-5"><Handshake className="size-5 text-[#41B349]" /><p className="mt-3 text-sm font-semibold text-slate-900">Four Partnership Models</p><p className="mt-1 text-xs leading-5 text-slate-500">Choose the partnership that aligns with your business goals.</p></div><div className="rounded-xl border border-slate-200 bg-white p-5"><ShieldCheck className="size-5 text-[#41B349]" /><p className="mt-3 text-sm font-semibold text-slate-900">Technology Expertise</p><p className="mt-1 text-xs leading-5 text-slate-500">Expand your capabilities with our diverse technology solutions.</p></div><div className="rounded-xl border border-slate-200 bg-white p-5"><LayoutDashboard className="size-5 text-[#41B349]" /><p className="mt-3 text-sm font-semibold text-slate-900">Long-Term Collaboration</p><p className="mt-1 text-xs leading-5 text-slate-500">Build lasting business relationships through shared expertise and growth opportunities.</p></div></div></div></section>
    <section id="partner-tracks" className="scroll-mt-20 bg-white px-5 py-16 sm:px-8 sm:py-24"><div className="mx-auto max-w-6xl"><div className="mb-10 max-w-3xl"><SectionBadge icon={<Layers3 className="size-4" />}>EXPLORE OUR PROGRAMS</SectionBadge><h2 className="mt-5 font-display text-4xl uppercase leading-[1.02] tracking-tight text-[#0D0F12] sm:text-5xl">Choose the partnership <HighlightWord>that fits you.</HighlightWord></h2><p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">Explore our four partnership programs and find the right opportunity for your business, expertise, and growth ambitions.</p></div><CategoryExplorer selectedId={selectedCategory} onSelect={setSelectedCategory} /></div></section>
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-24"><div className="mx-auto max-w-6xl"><div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-end"><div><SectionBadge icon={<ShieldCheck className="size-4" />}>WHY PARTNER WITH US</SectionBadge><h2 className="mt-5 font-display text-4xl uppercase leading-[1.02] tracking-tight text-[#0D0F12] sm:text-5xl">Build with a team that <HighlightWord>grows with you.</HighlightWord></h2></div><p className="max-w-2xl text-base leading-7 text-slate-600">At Tech Solutionor, we believe successful partnerships are built on trust, shared expertise, and mutual growth. We bring the right technology, talent, and collaborative support to help you expand your business and deliver greater value to your clients.</p></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><div className="rounded-xl border border-slate-200 p-5"><Users className="size-5 text-[#41B349]" /><h3 className="mt-4 font-display text-xl uppercase text-slate-900">Business Growth</h3><p className="mt-2 text-sm leading-6 text-slate-600">Unlock new business opportunities, expand your service offerings, and reach a wider client base.</p></div><div className="rounded-xl border border-slate-200 p-5"><Code2 className="size-5 text-[#41B349]" /><h3 className="mt-4 font-display text-xl uppercase text-slate-900">Technology Expertise</h3><p className="mt-2 text-sm leading-6 text-slate-600">Access expertise across web development, mobile applications, custom software, UI/UX design, cloud solutions, and digital marketing.</p></div><div className="rounded-xl border border-slate-200 p-5"><LockKeyhole className="size-5 text-[#41B349]" /><h3 className="mt-4 font-display text-xl uppercase text-slate-900">Transparent Collaboration</h3><p className="mt-2 text-sm leading-6 text-slate-600">Build trusted business relationships with clearly defined responsibilities, confidentiality, and mutually agreed commercial terms.</p></div><div className="rounded-xl border border-slate-200 p-5"><BarChart3 className="size-5 text-[#41B349]" /><h3 className="mt-4 font-display text-xl uppercase text-slate-900">Reliable Delivery</h3><p className="mt-2 text-sm leading-6 text-slate-600">Collaborate with a dedicated technology team that supports your projects from initial discovery to successful delivery.</p></div></div></div></section>
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-24"><div className="mx-auto max-w-6xl"><div className="mb-10 max-w-3xl"><SectionBadge icon={<Link2 className="size-4" />}>HOW PARTNERSHIP WORKS</SectionBadge><h2 className="mt-5 font-display text-4xl uppercase leading-[1.02] tracking-tight text-[#0D0F12] sm:text-5xl">A clear path from <HighlightWord>interest to growth.</HighlightWord></h2><p className="mt-4 text-base leading-7 text-slate-600">Start your partnership journey with Tech Solutionor through a simple, structured process designed to help you connect, collaborate, and grow your business.</p></div><div className="grid gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-4">{processSteps.map(([number, title, description]) => <div key={number} className="relative border-l-2 border-[#ccebd0] pl-5"><span className="font-display text-3xl text-[#41B349]">{number}</span><h3 className="mt-2 font-display text-xl uppercase tracking-tight text-slate-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{description}</p><span className="absolute -left-[5px] top-3 size-2 rounded-full bg-[#41B349]" /></div>)}</div></div></section>
    <Faq title="Frequently Asked Questions (FAQs)" faqs={faqs} />
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-24"><div className="mx-auto max-w-5xl"><div className="relative overflow-hidden rounded-[28px] bg-[#1B4E2C] p-8 text-white sm:p-12 md:p-14"><div className="relative z-10 max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9be7a3]">Ready to grow together</p><h2 className="mt-4 font-display text-4xl uppercase leading-[1.02] tracking-tight sm:text-5xl">Your network. Your business. <span className="text-[#9be7a3]">Your next opportunity.</span></h2><p className="mt-5 text-sm leading-6 text-green-50 sm:text-base">Explore the available programs, choose the one that fits, and continue to the dedicated application page when you are ready.</p><div className="mt-8 flex flex-wrap gap-3"><ScrollLink href="#partner-tracks" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#1B4E2C] transition hover:bg-green-50">Explore programs <ArrowRight className="size-4" /></ScrollLink><Link href={`/agent-partnership?category=${selectedCategory}`} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Apply for selected program <ArrowRight className="size-4" /></Link></div></div></div></div></section>
  </main>;
}
