"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { site } from "@/lib/config";

export function Faq() {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-white/10 bg-[#0b0b0b] py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <ScrollReveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[color:var(--color-accent)]">
            Dúvidas
          </p>
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            Perguntas frequentes
          </h2>
        </ScrollReveal>

        <div className="mt-10 space-y-3">
          {site.faq.map((item, index) => {
            const open = openIndex === index;
            const panelId = `${baseId}-panel-${index}`;
            const buttonId = `${baseId}-button-${index}`;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#141414]"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-base font-bold uppercase tracking-wide text-white sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      size={20}
                      className={`h-5 w-5 shrink-0 text-[color:var(--color-accent)] transition-transform ${
                        open ? "rotate-180" : ""
                      }`}
                      aria-hidden
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!open}
                  className="border-t border-white/10 px-5 py-4"
                >
                  <p className="text-sm leading-relaxed text-stone-400">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
