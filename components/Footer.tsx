import { Instagram, MessageCircle } from "lucide-react";
import { hasInstagram, hasWhatsApp, site } from "@/lib/config";
import { buildWhatsAppUrl } from "@/lib/format";

export function Footer() {
  const year = new Date().getFullYear();
  const showWhatsApp = hasWhatsApp();
  const showInstagram = hasInstagram();

  return (
    <footer className="border-t border-white/10 bg-[#0b0b0b] py-10 pb-28 md:pb-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-[color:var(--color-accent)]">
            {site.name}
          </p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-stone-500">{site.motto}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {showInstagram ? (
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-stone-300 transition hover:border-[color:var(--color-accent)]/40 hover:text-[color:var(--color-accent)]"
            >
              <Instagram size={16} className="h-4 w-4 shrink-0" aria-hidden />
              {site.instagram.handle}
            </a>
          ) : null}
          {showWhatsApp ? (
            <a
              href={buildWhatsAppUrl(site.whatsapp, site.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-stone-300 transition hover:border-[color:var(--color-accent)]/40 hover:text-[color:var(--color-accent)]"
            >
              <MessageCircle size={20} className="h-5 w-5 shrink-0" aria-hidden />
            </a>
          ) : null}
        </div>
        <p className="text-xs text-stone-600">
          © {year} {site.fullName}
        </p>
      </div>
    </footer>
  );
}
