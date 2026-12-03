import type { CourseStatus } from "@/content/types";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";

interface StatusBadgeProps {
  status: CourseStatus;
  locale: Locale;
  tone?: "dark" | "light";
  showDot?: boolean;
}

export function StatusBadge({
  status,
  locale,
  tone = "dark",
  showDot = true,
}: StatusBadgeProps) {
  const isOpen = status === "enrolling";
  const label = isOpen ? ui[locale].common.enrolling : ui[locale].common.planned;
  const labelClass =
    locale === "ur"
      ? "font-urdu text-[0.8rem] leading-[1.8]"
      : "text-[0.6rem] uppercase tracking-[0.16em]";

  if (tone === "light") {
    return (
      <span
        className={`inline-flex items-center gap-2 border px-3 py-1.5 ${labelClass} ${
          isOpen
            ? "border-gold-light/60 text-gold-light"
            : "border-parchment/30 text-parchment/70"
        }`}
      >
        {showDot && <span className="status-dot" aria-hidden="true" />}
        {label}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2 border px-3 py-1.5 ${labelClass} ${
        isOpen
          ? "border-burgundy/40 bg-burgundy/[0.045] text-burgundy"
          : "border-ink/20 text-ink-faint"
      }`}
    >
      {showDot && <span className="status-dot" aria-hidden="true" />}
      {label}
    </span>
  );
}
