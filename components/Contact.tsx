import { Instagram, MessageCircle } from "lucide-react";
import { BookingButton } from "@/components/BookingButton";
import { ScrollReveal } from "@/components/ScrollReveal";
import { hasInstagram, hasWhatsApp, site } from "@/lib/config";
import { buildWhatsAppUrl } from "@/lib/format";

export function Contact() {
  const showWhatsApp = hasWhatsApp();
  const showInstagram = hasInstagram();

  return (
    <section id="contato" className="border-t border-white/10 bg-[#0b0b0b] py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <ScrollReveal>
          <div className="rounded-3xl border border-[color:var(--color-accent)]/30 bg-gradient-to-br from-[#1a120e] via-[#141414] to-[#0b0b0b] px-6 py-10 sm:px-10 sm:py-14">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[color:var(--color-accent)]">
              Contato
            </p>
            <h2 className="max-w-xl font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-5xl">
              {site.contact.title}
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-stone-300">
              {site.contact.text}
            </p>
            {!site.location.cityOnly ? (
              <p className="mt-4 text-sm font-semibold text-white">{site.location.address}</p>
            ) : null}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <BookingButton size="lg" />
              {showWhatsApp ? (
                <a
                  href={buildWhatsAppUrl(site.whatsapp, site.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-[color:var(--color-accent)]/50 hover:bg-white/5"
                >
                  <MessageCircle size={20} className="h-5 w-5 shrink-0" aria-hidden />
                  WhatsApp
                </a>
              ) : null}
              {showInstagram ? (
                <a
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-[color:var(--color-accent)]/50 hover:bg-white/5"
                >
                  <Instagram size={20} className="h-5 w-5 shrink-0" aria-hidden />
                  {site.instagram.handle}
                </a>
              ) : null}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
