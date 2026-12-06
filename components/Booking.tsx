import { ExternalLink } from "lucide-react";
import { site } from "@/lib/config";

export function Booking() {
  return (
    <section id="agendamento" className="border-t border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[color:var(--color-accent)]">
          Agendamento
        </p>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {site.booking.title}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-400 sm:text-base">
          {site.booking.subtitle}
        </p>
        <div className="mt-8">
          <a
            href={site.booking.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[color:var(--color-accent)] px-8 py-3 text-sm font-semibold text-[color:var(--color-accent-fg)] transition hover:brightness-110"
          >
            {site.booking.buttonLabel}
            <ExternalLink size={18} className="h-[18px] w-[18px] shrink-0" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
