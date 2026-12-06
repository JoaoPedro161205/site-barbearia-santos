"use client";

import { useEffect, useState } from "react";
import {
  DAY_KEYS,
  DAY_LABELS,
  formatDaySchedule,
  getSaoPauloParts,
  type WeeklySchedule,
} from "@/lib/businessHours";

type Props = {
  schedule: WeeklySchedule;
};

export function WeeklyHoursList({ schedule }: Props) {
  const [todayKey, setTodayKey] = useState<(typeof DAY_KEYS)[number] | null>(null);

  useEffect(() => {
    setTodayKey(getSaoPauloParts().day);
  }, []);

  const order = DAY_KEYS.slice(1).concat(DAY_KEYS[0]);

  return (
    <ul className="space-y-1.5 text-sm">
      {order.map((key) => {
        const isToday = todayKey === key;
        return (
          <li
            key={key}
            className={`flex items-baseline justify-between gap-4 px-2.5 py-1.5 ${
              isToday ? "rounded-lg bg-[color:var(--color-accent-soft)]" : ""
            }`}
          >
            <span className="font-medium text-stone-300">
              {DAY_LABELS[key]}
              {isToday ? (
                <span className="ml-1.5 text-[10px] font-semibold uppercase tracking-wider opacity-70">
                  hoje
                </span>
              ) : null}
            </span>
            <span className="tabular-nums text-stone-400">
              {formatDaySchedule(schedule[key])}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
