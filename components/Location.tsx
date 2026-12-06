import { MapPin } from "lucide-react";
import { BookingButton } from "@/components/BookingButton";
import { OpenNowBadge } from "@/components/OpenNowBadge";
import { ScrollReveal } from "@/components/ScrollReveal";
import { WeeklyHoursList } from "@/components/WeeklyHoursList";
import { googleMapsUrl, site } from "@/lib/config";

export function Location() {
  const cityOnly = Boolean(site.location.cityOnly);
  const mapsHref = googleMapsUrl(site.location.mapsQuery || site.location.address);
  const showNote = Boolean(site.location.note) && !site.hideIllustrative;

  return (
    <section id="localizacao" className="border-t border-white/10 py-20 sm:py-24">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:items-start">
        <ScrollReveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[color:var(--color-accent)]">
            Localização
          </p>
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            Onde nos encontrar
          </h2>

          {!site.hideIllustrative ? (
            <div className="mt-4">
              <OpenNowBadge schedule={site.schedule} />
            </div>
          ) : null}

          <p className="mt-6 text-lg font-medium text-white">{site.location.address}</p>

          {!site.hideIllustrative ? (
            <div className="mt-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--color-accent)]">
                Horário da semana
              </p>
              <WeeklyHoursList schedule={site.schedule} />
            </div>
          ) : null}

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {!cityOnly ? (
              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-[color:var(--color-accent)]/40 hover:bg-white/5"
              >
                <MapPin
                  size={18}
                  className="h-[18px] w-[18px] shrink-0 text-[color:var(--color-accent)]"
                  aria-hidden
                />
                Como chegar
              </a>
            ) : null}
            <BookingButton />
          </div>

          {showNote ? (
            <p className="mt-4 text-xs leading-relaxed text-stone-500">{site.location.note}</p>
          ) : null}
        </ScrollReveal>

        <ScrollReveal delay={2}>
          <div
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#141414]"
            aria-hidden
          >
            <div className="pointer-events-none absolute inset-0 opacity-40">
              <div className="absolute left-[12%] top-0 h-full w-px bg-white/10" />
              <div className="absolute left-[38%] top-0 h-full w-px bg-white/10" />
              <div className="absolute left-[64%] top-0 h-full w-px bg-white/10" />
              <div className="absolute left-[88%] top-0 h-full w-px bg-white/10" />
              <div className="absolute left-0 top-[22%] h-px w-full bg-white/10" />
              <div className="absolute left-0 top-[48%] h-px w-full bg-[color:var(--color-accent)]/25" />
              <div className="absolute left-0 top-[74%] h-px w-full bg-white/10" />
            </div>
            <div className="relative flex aspect-[16/11] flex-col items-center justify-center gap-3 text-[color:var(--color-accent)]">
              <MapPin size={48} className="h-12 w-12 shrink-0" aria-hidden />
              {!cityOnly ? (
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-400">
                  {site.location.address}
                </p>
              ) : (
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-400">
                  Localização
                </p>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
