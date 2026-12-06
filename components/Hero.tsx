import Image from "next/image";
import { BookingButton } from "@/components/BookingButton";
import { SocialProof } from "@/components/SocialProof";
import { site } from "@/lib/config";

export function Hero() {
  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-[#0b0b0b] pt-[5.5rem] sm:pt-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={site.hero.image}
          alt={site.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/45" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-transparent to-black/50" aria-hidden />
        <div className="hero-bg-glow absolute inset-0" aria-hidden />
        <div className="hero-lines absolute inset-0 opacity-60" aria-hidden />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 pb-16 sm:px-6 sm:pb-24">
        <div className="max-w-2xl">
          <p className="hero-enter font-display text-3xl font-bold uppercase leading-none tracking-[0.04em] text-[color:var(--color-accent)] sm:text-5xl">
            {site.name}
          </p>
          <p className="hero-enter hero-enter-delay-1 mt-3 text-xs font-semibold uppercase tracking-[0.22em] text-stone-200 sm:text-sm">
            {site.motto}
          </p>
          <h1 className="hero-enter hero-enter-delay-2 mt-5 font-display text-3xl font-bold uppercase leading-[1.05] tracking-tight text-white sm:text-5xl">
            {site.hero.title}
          </h1>
          <p className="hero-enter hero-enter-delay-3 mt-5 max-w-lg text-base leading-relaxed text-stone-300 sm:text-lg">
            {site.hero.subtitle}
          </p>
          <div className="hero-enter hero-enter-delay-4 mt-7">
            <SocialProof />
          </div>
          <div className="hero-enter hero-enter-delay-4 mt-8">
            <BookingButton size="lg" />
          </div>
        </div>
      </div>
    </section>
  );
}
