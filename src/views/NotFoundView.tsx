import Link from "next/link";
import type { Locale } from "@/content/types";
import { ui } from "@/content/ui";
import { paths } from "@/lib/paths";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Ornament } from "@/components/brand/Ornament";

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
        <p className="mt-8">
          <Link
            href={paths.contact(locale)}
            className="micro-label text-ink-faint underline decoration-ink/20 underline-offset-4 transition-colors hover:text-burgundy"
          >
            {copy.common.contactAcademy}
          </Link>
        </p>
        <Ornament tone="gold" className="mt-10" />
      </div>
    </section>
  );
}
