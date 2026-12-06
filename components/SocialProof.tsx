import { Star } from "lucide-react";
import { site } from "@/lib/config";

export function SocialProof({ className = "" }: { className?: string }) {
  const rating = site.socialProof.googleRating;
  const ratingLabel =
    rating != null
      ? `${String(rating).replace(".", ",")} · ${site.socialProof.googleReviewsLabel}`
      : site.socialProof.googleReviewsLabel;

  return (
    <div
      className={`inline-flex max-w-full flex-col gap-2 rounded-2xl border border-white/10 bg-black/55 px-4 py-3 backdrop-blur-sm sm:flex-row sm:items-center sm:gap-4 ${className}`}
      role="group"
      aria-label="Prova social"
    >
      <div className="flex items-center gap-1 text-[color:var(--color-accent)]" aria-hidden>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={16} className="h-4 w-4 shrink-0 fill-current" />
        ))}
      </div>
      <p className="text-sm leading-snug text-stone-200">
        <span className="font-semibold text-white">{ratingLabel}</span>
        <span className="mx-2 text-stone-500" aria-hidden>
          ·
        </span>
        <span>{site.socialProof.yearsLabel}</span>
      </p>
    </div>
  );
}
