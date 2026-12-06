import { CalendarDays } from "lucide-react";
import { site } from "@/lib/config";

type Props = {
  label?: string;
  size?: "md" | "lg";
  className?: string;
};

export function BookingButton({
  label = "Agendar horário",
  size = "md",
  className = "",
}: Props) {
  const sizeClass =
    size === "lg" ? "min-h-[52px] px-8 py-4 text-base sm:text-lg" : "min-h-[48px] px-5 py-3 text-sm sm:text-base";
  const iconPx = size === "lg" ? 22 : 18;

  return (
    <a
      href={site.booking.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-press inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-[color:var(--color-accent)] font-semibold text-[color:var(--color-accent-fg)] shadow-glow ${sizeClass} ${className}`}
    >
      <CalendarDays
        size={iconPx}
        className="shrink-0"
        strokeWidth={2.25}
        aria-hidden
        style={{ width: iconPx, height: iconPx }}
      />
      {label}
    </a>
  );
}
