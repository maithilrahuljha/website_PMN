"use client";

import { useState } from "react";
import type { Faq } from "@/lib/content";

export function FaqSection({ faqs }: { faqs: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => {
        const open = openIndex === i;
        return (
          <div key={faq.question} className="rounded-xl border border-slate-200 bg-white">
            <button
              type="button"
              className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? null : i)}
            >
              <span className="text-sm font-bold leading-snug text-ink sm:text-base">{faq.question}</span>
              <span aria-hidden="true" className="mt-0.5 shrink-0 text-lg font-bold text-gold">
                {open ? "−" : "+"}
              </span>
            </button>
            {open && (
              <div className="border-t border-slate-100 px-5 pb-5 pt-3 text-sm leading-relaxed text-slate-600">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
