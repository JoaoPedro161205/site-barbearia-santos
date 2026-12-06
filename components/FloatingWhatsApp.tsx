import { MessageCircle } from "lucide-react";
import { hasWhatsApp, site } from "@/lib/config";
import { buildWhatsAppUrl } from "@/lib/format";

export function FloatingWhatsApp() {
  if (!hasWhatsApp()) return null;

  return (
    <a
      href={buildWhatsAppUrl(site.whatsapp, site.whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-24 right-4 z-40 inline-flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-[color:var(--color-accent)] text-[color:var(--color-accent-fg)] shadow-glow transition hover:scale-105 md:bottom-5 md:right-5 md:z-50"
      style={{ width: 56, height: 56, minWidth: 56, minHeight: 56 }}
    >
      <MessageCircle
        size={24}
        className="h-6 w-6 shrink-0"
        strokeWidth={2}
        aria-hidden
        style={{ width: 24, height: 24 }}
      />
    </a>
  );
}
