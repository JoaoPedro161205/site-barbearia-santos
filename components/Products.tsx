import type { LucideIcon } from "lucide-react";
import { Droplets, Leaf, Sparkles, Wand2 } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { site } from "@/lib/config";

const ICONS: Record<(typeof site.products)[number]["icon"], LucideIcon> = {
  Sparkles,
  Droplets,
  Leaf,
  Wand2,
};

export function Products() {
  return (
    <section id="produtos" className="section-alt border-t border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <ScrollReveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[color:var(--color-accent)]">
            Produtos
          </p>
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            Produtos para manter o visual
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-400 sm:text-base">
            Peça uma recomendação no seu próximo atendimento.
          </p>
        </ScrollReveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {site.products.map((item, index) => {
            const Icon = ICONS[item.icon];
            return (
              <ScrollReveal key={item.title} delay={((index % 4) + 1) as 1 | 2 | 3 | 4}>
                <article className="flex h-full gap-4 rounded-2xl border border-white/10 bg-[#141414] p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[color:var(--color-accent-soft)] text-[color:var(--color-accent)]">
                    <Icon size={22} className="h-[22px] w-[22px]" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-400">{item.description}</p>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
