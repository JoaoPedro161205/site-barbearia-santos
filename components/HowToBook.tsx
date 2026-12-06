import { BookingButton } from "@/components/BookingButton";
import { ScrollReveal } from "@/components/ScrollReveal";
import { site } from "@/lib/config";

export function HowToBook() {
  return (
    <section id="como-agendar" className="border-t border-white/10 bg-[#0b0b0b] py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <ScrollReveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[color:var(--color-accent)]">
            Como agendar
          </p>
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            Pelo CashBarber, em 3 passos
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-400 sm:text-base">
            Abra a agenda da casa, escolha o horário e confirme por lá.
          </p>
        </ScrollReveal>

        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {site.bookingSteps.map((step, index) => (
            <ScrollReveal key={step.title} delay={((index + 1) as 1 | 2 | 3)}>
              <li className="relative h-full rounded-2xl border border-white/10 bg-[#141414] p-6">
                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--color-accent)] font-display text-lg font-bold text-[color:var(--color-accent-fg)]">
                  {index + 1}
                </span>
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-400">{step.text}</p>
              </li>
            </ScrollReveal>
          ))}
        </ol>

        <ScrollReveal className="mt-10">
          <BookingButton label="Abrir agenda" size="lg" />
        </ScrollReveal>
      </div>
    </section>
  );
}
