import type { LucideIcon } from "lucide-react";
import {
  CircleDot,
  Droplets,
  Eye,
  Paintbrush,
  Palette,
  Scissors,
  Sparkles,
} from "lucide-react";
import { BookingButton } from "@/components/BookingButton";
import { ScrollReveal } from "@/components/ScrollReveal";
import { site } from "@/lib/config";

const ICONS: Record<(typeof site.services)[number]["icon"], LucideIcon> = {
  Scissors,
  Paintbrush,
  Sparkles,
  Palette,
  Eye,
  CircleDot,
  Droplets,
};

export function Services() {
  const hidePrices = site.hideIllustrative;
  const services = site.hideIllustrative
    ? site.services.filter((service) => !service.illustrative)
    : site.services;

  return (
    <section id="servicos" className="section-alt border-t border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <ScrollReveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[color:var(--color-accent)]">
            Serviços
          </p>
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            O que você encontra aqui
          </h2>
          {hidePrices ? (
            <p className="mt-3 text-sm text-stone-500">Valores conforme a tabela da barbearia</p>
          ) : null}
        </ScrollReveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {services.map((service, index) => {
            const Icon = ICONS[service.icon];
            return (
              <ScrollReveal key={service.title} delay={((index % 4) + 1) as 1 | 2 | 3 | 4}>
                <article className="flex h-full gap-4 rounded-2xl border border-white/10 bg-[#141414] p-5 sm:p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[color:var(--color-accent-soft)] text-[color:var(--color-accent)]">
                    <Icon size={22} className="h-[22px] w-[22px]" aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                        {service.title}
                      </h3>
                      {!hidePrices && service.priceLabel ? (
                        <p className="shrink-0 text-sm font-semibold tabular-nums text-[color:var(--color-accent)]">
                          {service.priceLabel}
                        </p>
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-stone-400">{service.description}</p>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal className="mt-10">
          <BookingButton />
        </ScrollReveal>
      </div>
    </section>
  );
}
