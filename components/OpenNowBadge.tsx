"use client";

import { useEffect, useState } from "react";
import { getOpenStatus, type WeeklySchedule } from "@/lib/businessHours";

type Props = {
  schedule: WeeklySchedule;
  className?: string;
};

export function OpenNowBadge({ schedule, className = "" }: Props) {
  const [mounted, setMounted] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    setMounted(true);
    const id = window.setInterval(() => setTick((t) => t + 1), 60_000);
    return () => window.clearInterval(id);
  }, []);

  if (!mounted) {
    return (
      <span
        className={`inline-flex min-h-[1.75rem] items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-stone-400 ${className}`}
        aria-hidden
      >
        Horário local
      </span>
    );
  }

  void tick;
  const status = getOpenStatus(schedule);

  if (status.kind === "open") {
    return (
      <span
        className={`inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300 ${className}`}
        role="status"
      >
        <span className="relative flex h-2 w-2" aria-hidden>
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        Aberto agora
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-stone-300 ${className}`}
      role="status"
    >
      Fechado agora · Abre {status.nextDayLabel} às {status.nextOpenLabel}
    </span>
  );
}
