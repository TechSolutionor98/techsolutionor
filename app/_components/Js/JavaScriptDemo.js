"use client";

import { useState } from "react";
import { Activity, CalendarCheck, CreditCard, PackageSearch, UserRound } from "lucide-react";
import { HighlightWord, SectionHeading, SectionParagraph } from "@/components/Typography";
import styles from "./JavaScriptDemo.module.css";

const STATUS_COLORS = {
  New: "bg-sky-400/15 text-sky-200",
  "In progress": "bg-amber-300/15 text-amber-100",
  Completed: "bg-brand-400/15 text-brand-200",
};

const FILTERS = ["All", ...Object.keys(STATUS_COLORS)];

const REQUESTS = [
  { name: "Add delivery tracking", area: "Customer portal", status: "New", icon: PackageSearch },
  { name: "Update account settings", area: "Account area", status: "In progress", icon: UserRound },
  { name: "Connect a payment provider", area: "Online store", status: "In progress", icon: CreditCard },
  { name: "Send booking reminders", area: "Operations", status: "Completed", icon: CalendarCheck },
];

export default function JavaScriptDemo() {
  const [filter, setFilter] = useState("All");
  const requests = filter === "All" ? REQUESTS : REQUESTS.filter((request) => request.status === filter);

  return (
    <section aria-labelledby="javascript-demo-heading" className="bg-brand-50 py-14 sm:py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12 lg:px-8">
        <div className="max-w-lg">
          <SectionHeading id="javascript-demo-heading" className="text-balance">
            See JavaScript <HighlightWord className="text-[#247529]!">in Action</HighlightWord>
          </SectionHeading>
          <SectionParagraph className="mt-4" size="lg">
            An interactive dashboard helps your team find the work that needs attention. Try a status filter to see the request list update as you work.
          </SectionParagraph>
        </div>

        <div className="min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-[#121c18] font-jakarta text-white shadow-xl shadow-brand-950/10">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-white/10 p-4 max-sm:pr-9 sm:p-6">
            <div className="flex items-center gap-3">
              <Activity aria-hidden="true" className="size-9 shrink-0 rounded-xl bg-brand-400/15 p-2 text-brand-300" />
              <h3 className="text-base font-bold sm:text-lg">Service Requests</h3>
            </div>
            <span className="text-sm font-medium text-slate-300">Sample data</span>
          </div>

          <div className="p-4 max-sm:pr-9 sm:p-6">
            <div role="group" aria-label="Filter requests by status" className="grid grid-cols-2 gap-2 min-[480px]:flex min-[480px]:flex-wrap">
              {FILTERS.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={filter === option}
                  onClick={() => setFilter(option)}
                  className="min-h-11 cursor-pointer rounded-lg border border-white/15 px-2.5 py-2 text-sm font-semibold text-slate-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-300 aria-pressed:border-brand-200 aria-pressed:bg-brand-200 aria-pressed:text-brand-950 motion-safe:transition-colors motion-safe:duration-200"
                >
                  {option}
                </button>
              ))}
            </div>

            <p role="status" className="mb-2 mt-4 text-sm text-slate-300">
              Showing {requests.length} of {REQUESTS.length} requests
              {filter !== "All" && <span className="sr-only">, status {filter}</span>}
            </p>
            <div className="min-h-64">
              <ul key={filter} role="list" className={`${styles.results} divide-y divide-white/10 border-t border-white/15`}>
                {requests.map(({ name, area, status, icon: Icon }) => (
                  <li key={name} className="flex min-h-16 items-center justify-between gap-2 py-2.5">
                    <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                      <Icon aria-hidden="true" className="hidden size-8 shrink-0 rounded-lg bg-white/5 p-1.5 text-brand-300 min-[360px]:block" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold leading-snug">{name}</p>
                        <p className="mt-0.5 text-xs leading-snug text-slate-300">{area}</p>
                      </div>
                    </div>
                    <span className={`shrink-0 rounded-full px-2 py-1 text-xs font-semibold ${STATUS_COLORS[status]}`}>
                      {status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
