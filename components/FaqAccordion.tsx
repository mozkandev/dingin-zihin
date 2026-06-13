"use client";

import { useState } from "react";
import type { Faq } from "@/lib/db";

export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-[#e8dfce]">
      {faqs.map((faq, i) => {
        const isOpen = open === i;
        return (
          <div key={faq.id} className="border-b border-[#e8dfce]">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between text-left py-5 lg:py-6 group"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
            >
              <span className="text-[16px] lg:text-[18px] font-medium text-[#2a2a28] pr-4 group-hover:text-[#6b7a5d] transition-colors">
                {faq.question}
              </span>
              <span
                className={`flex-shrink-0 w-7 h-7 border border-[#d8d2c5] rounded-full flex items-center justify-center transition-all ${
                  isOpen ? "bg-[#6b7a5d] border-[#6b7a5d] text-white rotate-45" : "text-[#4a4a45]"
                }`}
                aria-hidden
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                </svg>
              </span>
            </button>
            <div
              id={`faq-panel-${i}`}
              className={`overflow-hidden transition-all duration-300 ${
                isOpen ? "max-h-[600px] pb-5 lg:pb-6" : "max-h-0"
              }`}
            >
              <p className="text-[15px] text-[#4a4a45] leading-relaxed max-w-3xl">
                {faq.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
