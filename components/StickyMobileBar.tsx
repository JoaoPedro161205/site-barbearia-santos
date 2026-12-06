"use client";

import { useEffect, useState } from "react";
import { CalendarDays } from "lucide-react";
import { site } from "@/lib/config";

export function StickyMobileBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("topo");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0.15 },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#0b0b0b]/92 px-4 pt-3 backdrop-blur-xl transition-transform duration-300 md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <a
        href={site.booking.url}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-press inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[color:var(--color-accent)] px-5 text-sm font-semibold text-[color:var(--color-accent-fg)] shadow-glow"
      >
        <CalendarDays size={18} className="h-[18px] w-[18px] shrink-0" aria-hidden />
        Agendar horário
      </a>
    </div>
  );
}
