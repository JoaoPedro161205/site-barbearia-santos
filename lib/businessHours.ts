export const DAY_KEYS = [
  "sun",
  "mon",
  "tue",
  "wed",
  "thu",
  "fri",
  "sat",
] as const;

export type DayKey = (typeof DAY_KEYS)[number];

export type TimeSlot = {
  open: string;
  close: string;
};

export type DaySchedule =
  | { closed: true }
  | { closed?: false; slots: readonly TimeSlot[] };

export type WeeklySchedule = Record<DayKey, DaySchedule>;

export type OpenStatus =
  | { kind: "open" }
  | { kind: "closed"; nextDayLabel: string; nextOpenLabel: string };

export const DAY_LABELS: Record<DayKey, string> = {
  sun: "Domingo",
  mon: "Segunda",
  tue: "Terça",
  wed: "Quarta",
  thu: "Quinta",
  fri: "Sexta",
  sat: "Sábado",
};

const TZ = "America/Sao_Paulo";

export function getSaoPauloParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TZ,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const weekdayMap: Record<string, DayKey> = {
    Sun: "sun",
    Mon: "mon",
    Tue: "tue",
    Wed: "wed",
    Thu: "thu",
    Fri: "fri",
    Sat: "sat",
  };

  const day = weekdayMap[get("weekday")] ?? "mon";
  const hour = Number(get("hour"));
  const minute = Number(get("minute"));

  return { day, minutes: hour * 60 + minute };
}

function parseTimeToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export function formatHourLabel(time: string): string {
  const [h, m] = time.split(":").map(Number);
  if (m === 0) return `${h}h`;
  return `${h}h${String(m).padStart(2, "0")}`;
}

export function formatSlotsLabel(slots: readonly TimeSlot[]): string {
  return slots
    .map((s) => `${formatHourLabel(s.open)} às ${formatHourLabel(s.close)}`)
    .join(" e ");
}

export function formatDaySchedule(day: DaySchedule): string {
  if ("closed" in day && day.closed) return "Fechado";
  return formatSlotsLabel(day.slots);
}

function isOpenInDay(day: DaySchedule, minutes: number): boolean {
  if ("closed" in day && day.closed) return false;
  return day.slots.some((slot) => {
    const open = parseTimeToMinutes(slot.open);
    const close = parseTimeToMinutes(slot.close);
    return minutes >= open && minutes < close;
  });
}

function nextOpening(
  schedule: WeeklySchedule,
  fromDay: DayKey,
  fromMinutes: number,
): { dayKey: DayKey; open: string } | null {
  const startIdx = DAY_KEYS.indexOf(fromDay);

  for (let offset = 0; offset < 7; offset++) {
    const dayKey = DAY_KEYS[(startIdx + offset) % 7];
    const day = schedule[dayKey];
    if ("closed" in day && day.closed) continue;

    for (const slot of day.slots) {
      const openMin = parseTimeToMinutes(slot.open);
      if (offset === 0 && openMin <= fromMinutes) continue;
      return { dayKey, open: slot.open };
    }
  }

  return null;
}

export function getOpenStatus(
  schedule: WeeklySchedule,
  date = new Date(),
): OpenStatus {
  const { day, minutes } = getSaoPauloParts(date);
  const today = schedule[day];

  if (isOpenInDay(today, minutes)) {
    return { kind: "open" };
  }

  const next = nextOpening(schedule, day, minutes);
  if (!next) {
    return { kind: "closed", nextDayLabel: "em breve", nextOpenLabel: "—" };
  }

  const isToday = next.dayKey === day;
  const nextDayLabel = isToday ? "hoje" : DAY_LABELS[next.dayKey].toLowerCase();

  return {
    kind: "closed",
    nextDayLabel,
    nextOpenLabel: formatHourLabel(next.open),
  };
}

export function weekDays(
  days: DayKey[],
  slots: readonly TimeSlot[],
): WeeklySchedule {
  const allClosed: WeeklySchedule = {
    sun: { closed: true },
    mon: { closed: true },
    tue: { closed: true },
    wed: { closed: true },
    thu: { closed: true },
    fri: { closed: true },
    sat: { closed: true },
  };

  for (const d of days) {
    allClosed[d] = { slots };
  }

  return allClosed;
}
