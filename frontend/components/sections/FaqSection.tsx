"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, HelpCircle } from "lucide-react";
import { faqItems } from "@/config/catalog";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="bg-slate-50/70 py-14 sm:py-16 border-b border-slate-200 scroll-mt-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#097883]/25 bg-[#e6f4f5] px-3.5 py-1 text-xs font-bold text-[#097883]">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Got Questions?</span>
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Frequently Asked Questions (FAQ)
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Details regarding ordering, authentic QR-verified products, and
            same-day delivery in Jaipur.
          </p>
        </div>

        <div className="mt-8 space-y-3">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-2xl border bg-white transition ${
                  isOpen ? "border-[#097883] shadow-xs" : "border-slate-200"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="flex items-center gap-2.5 text-sm font-bold text-slate-900 sm:text-base">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#097883]"
                      aria-hidden="true"
                    />
                    <span>{item.question}</span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                      isOpen ? "rotate-180 text-[#097883]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {/* Keep answer in DOM for initial HTML crawlability, toggle visual state cleanly */}
                <div
                  className={`px-5 pb-4 pl-11 text-sm leading-relaxed text-slate-600 ${
                    isOpen ? "block" : "hidden"
                  }`}
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
