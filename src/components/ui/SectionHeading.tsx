import type { ReactNode } from "react";
import { Ornament } from "@/components/brand/Ornament";

interface SectionHeadingProps {
  label: string;
  title: string;
  urduTitle?: string;
  intro?: string;
  tone?: "dark" | "light";
  align?: "start" | "center";
  className?: string;
  children?: ReactNode;
}

export function SectionHeading({
  label,
  title,
  urduTitle,
  intro,
  tone = "dark",
  align = "start",
  className = "",
  children,
}: SectionHeadingProps) {
  const isLight = tone === "light";
  const isCenter = align === "center";

  return (
    <div
      className={`${isCenter ? "mx-auto max-w-3xl text-center" : ""} ${className}`}
    >
      <div
        className={`flex items-center gap-4 ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-px w-8 ${isLight ? "bg-gold-light/70" : "bg-gold"}`}
        />
        <p className={isLight ? "eyebrow-light" : "eyebrow"}>{label}</p>
      </div>

      <h2
        className={`display-section mt-5 ${
          isLight ? "text-ivory" : "text-ink"
        }`}
      >
        {title}
      </h2>

      {urduTitle && (
        <p
          lang="ur"
          dir="rtl"
          className={`font-urdu mt-3 text-xl leading-[1.9] sm:text-2xl ${
            isLight ? "text-gold-light" : "text-burgundy"
          }`}
        >
          {urduTitle}
        </p>
      )}

      {intro && (
        <p
          className={`mt-6 max-w-2xl text-[1.06rem] leading-relaxed sm:text-[1.12rem] ${
            isCenter ? "mx-auto" : ""
          } ${isLight ? "text-parchment/85" : "text-ink-soft"}`}
        >
          {intro}
        </p>
      )}

      {children}

      {isCenter && <Ornament className="mt-8" tone={isLight ? "light" : "gold"} />}
    </div>
  );
}
