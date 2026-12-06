"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { getPreviewBannerText, site } from "@/lib/config";

export function PreviewBanner() {
  const [open, setOpen] = useState(true);

  if (!site.preview || !open) return null;

  return (
    <div
      className="relative z-[60] border-b border-[color:var(--color-accent)]/35 bg-[#141414] px-4 py-3 sm:px-6"
      role="region"
      aria-label="Aviso de prévia"
    >
      <div className="mx-auto flex max-w-5xl items-start justify-between gap-3 sm:items-center">
        <p className="pr-2 text-sm leading-relaxed text-stone-300">{getPreviewBannerText()}</p>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-stone-200 transition hover:opacity-80"
          aria-label="Fechar faixa"
        >
          <X size={16} aria-hidden />
        </button>
      </div>
    </div>
  );
}
