import type { CSSProperties, ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { DM_Sans, Oswald } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { PreviewBanner } from "@/components/PreviewBanner";
import { absoluteUrl, site } from "@/lib/config";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: "Claudio Design Black · Barbearia em Santos",
  description:
    "Barbearia em Santos com 6 anos de história e mais de 300 avaliações no Google. Cortes, barba, platinado e Clube Claudio Design Black. Agende pelo CashBarber.",
  applicationName: site.name,
  robots: site.preview
    ? { index: false, follow: false }
    : { index: true, follow: true },
  openGraph: {
    title: "Claudio Design Black · Barbearia em Santos",
    description: `${site.motto}. Cortes, barba e clube de assinatura em Santos, SP.`,
    locale: "pt_BR",
    type: "website",
    siteName: site.name,
    url: absoluteUrl("/"),
    images: [
      {
        url: absoluteUrl("/og.png"),
        width: 1200,
        height: 630,
        alt: "Claudio Design Black · Barbearia em Santos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Claudio Design Black · Barbearia em Santos",
    description: `${site.motto}. Agende pelo CashBarber.`,
    images: [absoluteUrl("/og.png")],
  },
};

export const viewport: Viewport = {
  themeColor: site.colors.accent,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const style = {
    "--color-accent": site.colors.accent,
    "--color-accent-soft": site.colors.accentSoft,
    "--color-accent-fg": site.colors.accentFg,
    "--color-glow": site.colors.glow,
    "--color-garden": site.colors.garden,
  } as CSSProperties;

  return (
    <html lang="pt-BR">
      <body
        className={`${oswald.variable} ${dmSans.variable} ${dmSans.className}`}
        style={style}
      >
        <JsonLd />
        <PreviewBanner />
        {children}
      </body>
    </html>
  );
}
