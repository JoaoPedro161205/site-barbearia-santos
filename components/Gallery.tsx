import Image from "next/image";
import { ScrollReveal } from "@/components/ScrollReveal";
import { site } from "@/lib/config";

export function Gallery() {
  return (
    <section id="galeria" className="border-t border-white/10 bg-[#0b0b0b] py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <ScrollReveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[color:var(--color-accent)]">
            Galeria
          </p>
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            O clima da casa
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-400 sm:text-base">
            Laranja, madeira e o cuidado de quem vive o ofício todos os dias.
          </p>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 md:gap-4">
          {site.gallery.map((item, index) => (
            <ScrollReveal key={item.label} delay={((index % 4) + 1) as 1 | 2 | 3 | 4}>
              <div
                className="gallery-card relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10"
                style={{ backgroundColor: item.bg }}
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent px-4 pb-4 pt-16"
                  aria-hidden
                />
                <p className="absolute bottom-4 left-4 z-10 text-xs font-semibold uppercase tracking-[0.2em] text-stone-100">
                  {item.label}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
