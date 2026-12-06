import { ExternalLink, Star } from "lucide-react";
import { InitialAvatar } from "@/components/InitialAvatar";
import { ScrollReveal } from "@/components/ScrollReveal";
import { site } from "@/lib/config";

export function Testimonials() {
  const hideQuotes = site.hideIllustrative;

  return (
    <section id="avaliacoes" className="section-alt border-t border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <ScrollReveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[color:var(--color-accent)]">
            Avaliações
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex text-[color:var(--color-accent)]" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={22} className="h-[22px] w-[22px] fill-current" />
              ))}
            </div>
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
              {site.socialProof.googleReviewsLabel}
            </h2>
          </div>
          <p className="mt-3 text-sm text-stone-400 sm:text-base">{site.socialProof.yearsLabel}</p>
          <a
            href={site.socialProof.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-[color:var(--color-accent)]/50 hover:bg-white/5"
          >
            Ver avaliações no Google
            <ExternalLink size={16} className="h-4 w-4 shrink-0" aria-hidden />
          </a>
        </ScrollReveal>

        {!hideQuotes ? (
          <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 no-scrollbar md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
            {site.testimonials.map((item) => (
              <figure
                key={item.nome}
                className="flex w-[85%] shrink-0 snap-center flex-col rounded-2xl border border-white/10 bg-[#141414] p-6 md:w-auto md:shrink"
              >
                <div className="mb-4 flex text-[color:var(--color-accent)]" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <blockquote className="flex-1 text-sm leading-relaxed text-stone-300">
                  “{item.comentario}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <InitialAvatar name={item.nome} />
                  <p className="font-semibold text-white">{item.nome}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
