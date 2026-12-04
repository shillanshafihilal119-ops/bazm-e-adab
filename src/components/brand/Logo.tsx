import Link from "next/link";
import { site } from "@/content/site";
import { paths } from "@/lib/paths";
import type { Locale } from "@/content/types";

interface LogoProps {
  locale: Locale;
  tone?: "dark" | "light";
  size?: "header" | "footer";
  className?: string;
}

function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 58"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4.5 53V22.5C4.5 12.2 13.2 4 24 4s19.5 8.2 19.5 18.5V53"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M9.5 53V23c0-8.7 6.5-14.8 14.5-14.8S38.5 14.3 38.5 23v30"
        stroke="currentColor"
        strokeWidth="0.6"
        opacity="0.55"
      />
      <path
        d="M24 21.5v25M24 21.5c-4.5 0-7.8 2.2-9.8 5.5 4.3-.9 7.4.2 9.8 2.4 2.4-2.2 5.5-3.3 9.8-2.4-2-3.3-5.3-5.5-9.8-5.5Z"
        fill="currentColor"
        opacity="0.9"
      />
      <circle cx="24" cy="51.2" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function Logo({
  locale,
  tone = "dark",
  size = "header",
  className = "",
}: LogoProps) {
  const isLight = tone === "light";
  const isFooter = size === "footer";

  return (
    <Link
      href={paths.home(locale)}
      aria-label={`${site.name} — ${site.descriptor[locale]}`}
      className={`group inline-flex items-center gap-3.5 ${
        isLight ? "text-ivory" : "text-ink"
      } ${className}`}
    >
      <Monogram
        className={`shrink-0 transition-colors duration-300 ${
          isFooter ? "h-14 w-auto" : "h-11 w-auto"
        } ${isLight ? "text-parchment" : "text-burgundy"}`}
      />
      <span className="flex flex-col">
        <span
          lang="en"
          className={`font-display uppercase leading-none ${
            isFooter
              ? "text-[1.65rem] tracking-[0.14em] sm:text-[1.9rem]"
              : "text-[1.25rem] tracking-[0.13em] sm:text-[1.42rem]"
          }`}
        >
          Bazm-e-Adab
        </span>
        <span className="mt-1.5 flex items-baseline gap-2.5">
          <span
            className={`font-urdu leading-[1.8] ${
              isFooter ? "text-xl" : "text-[0.95rem]"
            } ${isLight ? "text-gold-light" : "text-burgundy"}`}
          >
            بزمِ ادب
          </span>
          <span
            aria-hidden="true"
            className={`hidden h-px w-5 sm:block ${
              isLight ? "bg-gold/60" : "bg-gold/70"
            }`}
          />
          <span
            className={`hidden sm:block lg:hidden xl:block ${
              locale === "ur"
                ? "font-urdu text-[0.8rem] leading-[1.8]"
                : "text-[0.52rem] uppercase tracking-[0.2em]"
            } ${isLight ? "text-parchment/70" : "text-ink-faint"}`}
          >
            {site.descriptor[locale]}
          </span>
        </span>
      </span>
    </Link>
  );
}
