import type { Locale } from "@/content/types";
import { Ornament } from "@/components/brand/Ornament";

interface BookCoverProps {
  title: string;
  urduTitle: string;
  locale: Locale;
  label?: string;
  className?: string;
}

export function BookCover({
  title,
  urduTitle,
  locale,
  label,
  className = "",
}: BookCoverProps) {
  const coverLabel =
    label ??
    (locale === "ur" ? "بزمِ ادب · کورس" : "Bazm-e-Adab · Course");

  return (
    <div
      className={`book-cover overflow-hidden transition-transform duration-700 ease-literary hover:-rotate-1 hover:scale-[1.015] ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-[7%] border border-gold/50" />
      <div className="absolute inset-[8.5%] border border-gold/20" />

      <div className="relative flex h-full flex-col items-center justify-between px-[14%] py-[13%] text-center">
        <div>
          <p
            className={
              locale === "ur"
                ? "font-urdu text-[0.82rem] leading-[1.9] text-gold-light/90"
                : "text-[0.54rem] uppercase tracking-[0.26em] text-gold-light/90"
            }
          >
            {coverLabel}
          </p>
          <span className="mx-auto mt-3 block h-px w-8 bg-gold/50" />
        </div>

        <div className="w-full">
          <p
            className={`text-ivory ${
              locale === "ur"
                ? "font-urdu text-[1.45rem] leading-[1.9]"
                : "font-display text-[clamp(1.3rem,2.4vw,2.1rem)] leading-[1.08]"
            }`}
          >
            {title}
          </p>
          {locale === "en" && (
            <p
              lang="ur"
              dir="rtl"
              className="font-urdu mt-4 text-[clamp(1.1rem,2vw,1.5rem)] leading-[1.9] text-parchment/90"
            >
              {urduTitle}
            </p>
          )}
          <Ornament tone="light" className="mt-6 opacity-70" />
        </div>

        <div>
          <span className="mx-auto mb-3 block h-8 w-px bg-gold/40" />
          <p
            lang="en"
            className="font-body text-[0.5rem] uppercase tracking-[0.24em] text-gold-light/80"
          >
            The Literary Academy
          </p>
          <p
            lang="ur"
            dir="rtl"
            className="font-urdu mt-1 text-[0.78rem] leading-[1.8] text-parchment/60"
          >
            بزمِ ادب
          </p>
        </div>
      </div>
    </div>
  );
}
