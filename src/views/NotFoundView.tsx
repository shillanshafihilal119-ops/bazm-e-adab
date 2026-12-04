import Link from "next/link";
import type { Locale } from "@/content/types";
import { ui } from "@/content/ui";
import { paths } from "@/lib/paths";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Ornament } from "@/components/brand/Ornament";
import { ArrowUpRight } from "@/components/ui/Icons";

interface NotFoundViewProps {
  locale: Locale;
}

export function NotFoundView({ locale }: NotFoundViewProps) {
  const copy = ui[locale];

  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-ivory py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <span className="font-display text-[26vw] leading-none text-burgundy/[0.045]">
          404
        </span>
      </div>

      <div className="container-narrow relative text-center">
        <p className="eyebrow">{copy.notFound.label}</p>
        <h1 className="display-section mx-auto mt-4 max-w-3xl text-ink">
          {copy.notFound.title}
        </h1>
        <p
          lang={locale === "en" ? "ur" : "en"}
          dir={locale === "en" ? "rtl" : "ltr"}
          className={`mx-auto mt-3 max-w-2xl text-burgundy/80 ${
            locale === "en"
              ? "font-urdu text-[1.15rem] leading-[1.9]"
              : "font-body text-[0.95rem] italic"
          }`}
        >
          {copy.notFound.urduTitle}
        </p>
        <p className="mx-auto mt-5 max-w-xl text-[1rem] leading-relaxed text-ink-soft">
          {copy.notFound.body}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href={paths.home(locale)} variant="primary">
            {copy.notFound.cta}
          </ButtonLink>
          <ButtonLink href={paths.courses(locale)} variant="outline">
            {copy.common.exploreCourses}
          </ButtonLink>
        </div>
        <div className="mx-auto mt-10 max-w-xl border-t border-ink/10 pt-6">
          <p className="micro-label text-ink-faint">{copy.notFound.suggestions}</p>
          <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {[
              { label: copy.nav.courses, href: paths.courses(locale) },
              { label: copy.nav.journal, href: paths.journal(locale) },
              { label: copy.nav.contact, href: paths.contact(locale) },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group inline-flex items-center gap-1.5 text-[0.95rem] text-ink-soft transition-colors hover:text-burgundy"
                >
                  {item.label}
                  <ArrowUpRight className="h-3 w-3 text-gold-deep transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Ornament tone="gold" className="mt-10" />
      </div>
    </section>
  );
}
