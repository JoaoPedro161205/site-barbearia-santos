import { absoluteUrl, hasInstagram, hasWhatsApp, site } from "@/lib/config";

export function JsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Barbershop",
    name: site.fullName,
    description: `${site.motto}. Barbearia em ${site.city}.`,
    url: absoluteUrl("/"),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Santos",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    areaServed: site.city,
    slogan: site.motto,
  };

  if (hasInstagram()) {
    data.sameAs = [site.instagram.url];
  }

  if (hasWhatsApp()) {
    data.telephone = `+${site.whatsapp.replace(/\D/g, "")}`;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
