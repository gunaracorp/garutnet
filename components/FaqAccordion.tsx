"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FaqAccordion({ items, defaultOpen = -1 }: { items: { q: string; a: string }[]; defaultOpen?: number }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="space-y-3">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div
            key={f.q}
            className={`card overflow-hidden ${isOpen ? "border-tech-400/50 shadow-[0_16px_36px_-20px_rgba(29,111,224,0.35)]" : ""}`}
          >
            <button
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
            >
              <span className="text-[15px] font-bold text-navy-800">{f.q}</span>
              <span
                className={`grid size-8 shrink-0 place-items-center rounded-full transition ${
                  isOpen ? "bg-tech-500 text-white" : "bg-navy-50 text-navy-600"
                }`}
              >
                <ChevronDown size={17} className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
              </span>
            </button>
            {isOpen && (
              <div className="border-t border-navy-100 px-5 py-4">
                <p className="text-[14.5px] leading-relaxed text-navy-600">{f.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
