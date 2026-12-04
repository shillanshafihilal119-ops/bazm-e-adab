import Link from "next/link";
import type { ReactNode } from "react";
import { CornerOrnament } from "@/components/brand/Ornament";
import { ArrowLeft } from "@/components/ui/Icons";

interface PageHeaderProps {
  label: string;
  title: string;
  urduTitle?: string;
  intro?: string;
  children?: ReactNode;
  breadcrumb?: { label: string; href: string };
  tone?: "ivory" | "parchment" | "forest";
  folio?: string;
}

export function PageHeader({
  label,
  title,
  urduTitle,
  intro,
  children,
  breadcrumb,
  tone = "ivory",
  folio,
}: PageHeaderProps) {
  const toneClasses = {
    ivory: "bg-ivory text-ink",
    parchment: "bg-parchment-light text-ink",
    forest: "bg-forest text-ivory",
  }[tone];
  const isDark = tone === "forest";

  return (
    <section
      className={`relative overflow-hidden border-b border-ink/10 ${toneClasses}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 opacity-[0.5] ${
          isDark ? "text-gold/25" : "text-burgundy/15"
        }`}
      >
        <CornerOrnament className="absolute -right-10 -top-10 h-56 w-56 rotate-180 sm:h-72 sm:w-72" />
        <CornerOrnament className="absolute -bottom-12 -left-10 h-56 w-56 sm:h-72 sm:w-72" />
      </div>

      <div className="container-editorial relative py-16 sm:py-20 lg:py-24">
        {breadcrumb && (
          <Link
            href={breadcrumb.href}
            className={`micro-label mb-8 inline-flex items-center gap-2 transition-colors ${
              isDark
                ? "text-parchment/70 hover:text-ivory"
                : "text-ink-faint hover:text-burgundy"
            }`}
          >
            <ArrowLeft className="h-3 w-3" />
            {breadcrumb.label}
          </Link>
        )}

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.55fr)] lg:items-end lg:gap-16">
          <div>
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className={`h-px w-10 ${isDark ? "bg-gold-light/70" : "bg-gold"}`}
              />
              <p className={isDark ? "eyebrow-light" : "eyebrow"}>{label}</p>
            </div>
            <h1 className="display-page mt-6 max-w-4xl">{title}</h1>
            {urduTitle && (
              <p
                lang="ur"
                dir="rtl"
                className={`font-urdu mt-4 text-2xl leading-[1.9] sm:text-3xl ${
                  isDark ? "text-gold-light" : "text-burgundy"
                }`}
              >
                {urduTitle}
              </p>
            )}
          </div>

          {intro && (
            <div className="lg:pb-2">
              <p
                className={`max-w-xl text-[1.06rem] leading-relaxed sm:text-[1.14rem] ${
                  isDark ? "text-parchment/85" : "text-ink-soft"
                }`}
              >
                {intro}
              </p>
              {children && <div className="mt-7">{children}</div>}
            </div>
          )}
        </div>

        <div
          className={`mt-12 flex items-center justify-between gap-5 border-t pt-4 sm:mt-14 ${
            isDark ? "border-parchment/15" : "border-ink/10"
          }`}
        >
          <p
            className={`micro-label flex flex-wrap items-baseline gap-x-2.5 gap-y-1 ${
              isDark ? "text-parchment/45" : "text-ink-faint"
            }`}
          >
            <span
              aria-hidden="true"
              className={`me-1 h-1 w-1 rotate-45 ${
                isDark ? "bg-gold-light/70" : "bg-gold"
              }`}
            />
            <span lang="en" className="font-body">
              Bazm-e-Adab
            </span>
            <span aria-hidden="true" className="opacity-50">
              ·
            </span>
            <span
              lang="ur"
              className={`font-urdu text-[0.86rem] normal-case leading-none tracking-normal ${
                isDark ? "text-parchment/60" : "text-burgundy/70"
              }`}
            >
              بزمِ ادب
            </span>
          </p>

          {folio && (
            <p
              aria-hidden="true"
              lang="en"
              dir="ltr"
              className={`shrink-0 font-display text-[1.3rem] leading-none ${
                isDark ? "text-gold-light/65" : "text-gold-deep/75"
              }`}
            >
              {folio}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
