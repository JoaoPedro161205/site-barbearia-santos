import { ScrollReveal } from "@/components/ScrollReveal";
import { site } from "@/lib/config";

export function About() {
  return (
    <section id="sobre" className="border-t border-white/10 bg-[#0b0b0b] py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <ScrollReveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[color:var(--color-accent)]">
            Sobre
          </p>
          <h2 className="max-w-xl font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            {site.about.title}
          </h2>
          <p
            className="mt-5 inline-flex rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-100"
            style={{
              borderColor: "color-mix(in srgb, var(--color-garden) 60%, transparent)",
              backgroundColor: "color-mix(in srgb, var(--color-garden) 32%, transparent)",
            }}
          >
            {site.motto}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone-400">
            {site.about.text}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
