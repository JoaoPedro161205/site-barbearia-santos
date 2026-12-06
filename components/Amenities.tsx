import type { LucideIcon } from "lucide-react";
import { AirVent, CreditCard, ParkingCircle, Sparkles, Wifi } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { site } from "@/lib/config";

const ICONS: Record<(typeof site.amenities)[number]["icon"], LucideIcon> = {
  Wifi,
  CreditCard,
  AirVent,
  ParkingCircle,
  Sparkles,
};

export function Amenities() {
  return (
    <section className="border-t border-white/10 py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <ScrollReveal>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-[color:var(--color-accent)]">
            Comodidades
          </p>
          <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
            Do jeito que a casa funciona
          </h2>
        </ScrollReveal>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 md:gap-4">
          {site.amenities.map((item, index) => {
            const Icon = ICONS[item.icon];
            return (
              <ScrollReveal key={item.label} delay={((index % 4) + 1) as 1 | 2 | 3 | 4}>
                <li className="flex flex-col items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-5 text-center">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--color-accent-soft)] text-[color:var(--color-accent)]">
                    <Icon size={20} className="h-5 w-5 shrink-0" aria-hidden />
                  </span>
                  <span className="text-xs font-medium leading-snug text-stone-300 sm:text-sm">
                    {item.label}
                  </span>
                </li>
              </ScrollReveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
