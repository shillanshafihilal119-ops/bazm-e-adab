interface OrnamentProps {
  tone?: "dark" | "light" | "gold";
  className?: string;
  variant?: "diamond" | "star" | "rule";
}

export function Ornament({
  tone = "gold",
  className = "",
  variant = "diamond",
}: OrnamentProps) {
  const color =
    tone === "light"
      ? "text-parchment"
      : tone === "dark"
        ? "text-burgundy"
        : "text-gold";

  if (variant === "rule") {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center gap-4 ${color} ${className}`}
      >
        <span className="h-px flex-1 bg-current opacity-40" />
        <span className="h-1 w-1 rotate-45 border border-current" />
        <span className="h-px flex-1 bg-current opacity-40" />
      </div>
    );
  }

  if (variant === "star") {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className={`${color} ${className}`}
      >
        <path
          d="M24 4 28.5 19.5 44 24l-15.5 4.5L24 44l-4.5-15.5L4 24l15.5-4.5L24 4Z"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <circle cx="24" cy="24" r="3.2" stroke="currentColor" strokeWidth="0.8" />
      </svg>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-4 ${color} ${className}`}
    >
      <span className="h-px w-12 bg-current opacity-45 sm:w-16" />
      <svg viewBox="0 0 24 24" fill="none" className="h-3 w-3">
        <path d="M12 2 22 12 12 22 2 12 12 2Z" stroke="currentColor" strokeWidth="1" />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" />
      </svg>
      <span className="h-px w-12 bg-current opacity-45 sm:w-16" />
    </div>
  );
}

export function CornerOrnament({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 78V20C2 10 10 2 20 2h58" stroke="currentColor" strokeWidth="0.8" />
      <path d="M10 78V22c0-7 5-12 12-12h56" stroke="currentColor" strokeWidth="0.5" opacity="0.55" />
      <path d="M2 30c9 0 16 7 16 16M30 2c0 9 7 16 16 16" stroke="currentColor" strokeWidth="0.8" opacity="0.8" />
    </svg>
  );
}
