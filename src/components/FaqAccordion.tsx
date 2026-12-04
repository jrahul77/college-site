"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { FaqItem } from "@/lib/types";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!items || items.length === 0) return null;

  return (
    <div className="border-y border-[#D8D0C1] divide-y divide-[#D8D0C1] bg-[#FFFFFF]">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={idx} className="transition-colors">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-6 px-6 py-5 text-left hover:bg-[#F8F5EE]/70 transition"
            >
              <div className="flex items-baseline gap-4 min-w-0">
                <span className="font-serif text-xs font-semibold text-[#A67C37] shrink-0">
                  {String(idx + 1).padStart(2, "0")}.
                </span>
                <span className="font-serif font-semibold text-[#1F1C18] text-base sm:text-lg leading-snug">
                  {item.question}
                </span>
              </div>
              <span className="w-7 h-7 rounded-[2px] border border-[#D8D0C1] flex items-center justify-center shrink-0 text-[#6B1420] bg-[#F8F5EE]">
                {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              </span>
            </button>
            {isOpen && (
              <div className="px-6 sm:pl-14 pb-6 pr-10 text-sm sm:text-base text-[#5A534A] leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
