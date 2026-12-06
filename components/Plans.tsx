"use client";

import type { LucideIcon } from "lucide-react";
import { Check, Flame, Trophy, Zap } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { site } from "@/lib/config";
import { formatBRL } from "@/lib/format";

const planIcons: Record<(typeof site.plans)[number]["icon"], LucideIcon> = {
  Zap,
  Flame,
  Trophy,
};

export function Plans() {
  const hidePlans = site.hideIllustrative;

  return (
    <section id="planos" className="club-surface border-t border-white/10 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <ScrollReveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[color:var(--color-accent)]">
            Assinatura
          </p>
          <h2 className="max-w-2xl font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-5xl">
            {site.club.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-300 sm:text-lg">
            {site.club.subtitle}
          </p>
          {hidePlans ? (
            <p className="mt-2 text-sm text-stone-500">Valores conforme a tabela da barbearia</p>
          ) : null}
        </ScrollReveal>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {site.club.highlights.map((item, index) => (
            <ScrollReveal key={item} delay={((index % 4) + 1) as 1 | 2 | 3 | 4}>
              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-black/30 px-4 py-3">
                <Check
                  size={18}
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[color:var(--color-accent)]"
                  aria-hidden
                />
                <p className="text-sm text-stone-200">{item}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {hidePlans ? (
          <ScrollReveal className="mt-10">
            <a
              href={site.booking.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex min-h-[52px] items-center justify-center rounded-full bg-[color:var(--color-accent)] px-8 py-3 text-sm font-semibold uppercase tracking-wide text-[color:var(--color-accent-fg)]"
            >
              {site.club.ctaLabel}
            </a>
          </ScrollReveal>
        ) : (
          <div className="mt-12 grid gap-4 md:grid-cols-3 md:items-stretch">
            {site.plans.map((item, index) => {
              const Icon = planIcons[item.icon];
              const featured = Boolean(item.featured);
              return (
                <ScrollReveal key={item.title} delay={((index % 3) + 1) as 1 | 2 | 3}>
                  <article
                    className={`relative flex h-full flex-col rounded-2xl border p-6 ${
                      featured
                        ? "border-[color:var(--color-accent)]/60 bg-[#171310] shadow-glow md:-translate-y-2"
                        : "border-white/10 bg-[#141414]/90"
                    }`}
                  >
                    {featured ? (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[color:var(--color-accent)] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[color:var(--color-accent-fg)]">
                        Mais escolhido
                      </span>
                    ) : null}
                    <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[color:var(--color-accent)] text-[color:var(--color-accent-fg)]">
                      <Icon size={28} className="h-7 w-7 shrink-0" aria-hidden />
                    </span>
                    <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-3xl font-extrabold text-white tabular-nums">
                      {formatBRL(item.monthlyPrice)}
                      <span className="ml-1 text-sm font-semibold text-stone-400">/mês</span>
                    </p>
                    <p className="mt-1 text-sm text-stone-500">Cobrança mensal</p>
                    <ul className="mt-6 flex flex-1 flex-col gap-3">
                      {item.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2 text-sm text-stone-300">
                          <Check
                            size={16}
                            className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--color-accent)]"
                            aria-hidden
                          />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={site.booking.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press mt-8 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[color:var(--color-accent)] px-5 py-3 text-sm font-semibold uppercase tracking-wide text-[color:var(--color-accent-fg)]"
                    >
                      {site.club.ctaLabel}
                    </a>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
