import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/content/types";
import { articles } from "@/content/journal";
import { ui } from "@/content/ui";
import { paths } from "@/lib/paths";
import { getImageBlur } from "@/lib/images";
import { PageHeader } from "@/components/ui/PageHeader";
import { TextLink, ButtonLink } from "@/components/ui/ButtonLink";
import { Ornament } from "@/components/brand/Ornament";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { ArrowUpRight } from "@/components/ui/Icons";

interface JournalViewProps {
  locale: Locale;
}

export function JournalView({ locale }: JournalViewProps) {
  const copy = ui[locale];
  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <>
      <PageHeader
        label={copy.journalPage.hero.label}
        title={copy.journalPage.hero.title}
        urduTitle={locale === "en" ? copy.journalPage.hero.urduTitle : undefined}
        intro={copy.journalPage.hero.intro}
        folio="04"
      />

      <div className="border-b border-gold/35 bg-parchment-light">
        <div className="container-editorial flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:py-5">
          <div className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className="mt-2 h-2 w-2 shrink-0 rotate-45 border border-burgundy/70"
            />
            <p className="max-w-4xl text-[0.84rem] leading-relaxed text-burgundy">
              {copy.journalPage.notice}
            </p>
          </div>
          <p className="micro-label shrink-0 ps-6 text-burgundy/55 sm:ps-0 sm:text-end">
            {String(articles.length).padStart(2, "0")} ·{" "}
            {copy.common.editorialExamples}
          </p>
        </div>
      </div>

      <section className="bg-ivory py-14 sm:py-16 lg:py-20">
        <div className="container-editorial">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="eyebrow">{copy.journalPage.featured}</p>
            <span className="micro-label border border-burgundy/25 px-3 py-1.5 text-burgundy">
              {copy.common.editorialExample}
            </span>
          </div>

          <div className="mt-7 grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16">
            <Link
              href={paths.article(locale, featured.slug)}
              className="reveal group relative aspect-[16/11] overflow-hidden bg-parchment-deep"
            >
              <Image
                src={featured.image}
                alt={featured.imageAlt[locale]}
                fill
                sizes="(min-width: 1024px) 55vw, 92vw"
                quality={84}
                placeholder="blur"
                blurDataURL={getImageBlur(featured.image)}
                className="object-cover transition-transform duration-[900ms] ease-literary group-hover:scale-[1.035]"
                style={{ objectPosition: featured.imagePosition ?? "50% 50%" }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest/45 via-transparent to-transparent"
              />
              <span
                className={`absolute start-4 top-4 border border-ivory/30 bg-forest/80 px-3 py-1.5 text-parchment backdrop-blur-sm ${
                  locale === "ur"
                    ? "font-urdu text-[0.78rem] leading-[1.8]"
                    : "text-[0.56rem] uppercase tracking-[0.16em]"
                }`}
              >
                {copy.common.unpublishedDraft}
              </span>
            </Link>

            <div className="reveal">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-burgundy/75">
                <span className="eyebrow">{featured.category[locale]}</span>
                <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-gold" />
                <span className="micro-label text-ink-faint">
                  {featured.readingTime} {copy.common.minRead}
                </span>
              </div>

              <h2 className="display-section mt-4 max-w-2xl text-ink">
                <Link
                  href={paths.article(locale, featured.slug)}
                  className="transition-colors hover:text-burgundy"
                >
                  {featured.title[locale]}
                </Link>
              </h2>
              <p
                lang={locale === "en" ? "ur" : "en"}
                dir={locale === "en" ? "rtl" : "ltr"}
                className={`mt-2 text-burgundy/75 ${
                  locale === "en"
                    ? "font-urdu text-[1.15rem] leading-[1.9]"
                    : "font-body text-[0.95rem] italic"
                }`}
              >
                {featured.title[locale === "en" ? "ur" : "en"]}
              </p>

              <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-ink-soft">
                {featured.excerpt[locale]}
              </p>

              <TextLink
                href={paths.article(locale, featured.slug)}
                className="mt-7"
              >
                {copy.common.readArticle}
              </TextLink>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-parchment-light/40 py-16 sm:py-20">
        <div className="container-editorial">
          <div className="reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">{copy.journalPage.hero.label}</p>
              <h2 className="mt-3 font-display text-[2rem] leading-tight text-ink sm:text-[2.5rem]">
                {copy.journalPage.allPieces}
              </h2>
            </div>
            <p className="micro-label text-ink-faint">
              {articles.length} {locale === "en" ? "pieces" : "تحریریں"}
            </p>
          </div>

          <div className="reveal mt-9 grid gap-10 sm:grid-cols-2 sm:gap-8">
            {rest.map((article) => (
              <ArticleCard key={article.slug} article={article} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 sm:py-20">
        <div className="container-editorial">
          <div className="reveal relative overflow-hidden border border-ink/15 bg-ivory-warm p-8 text-center sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 0%, rgba(182,154,101,0.28) 0, transparent 48%)",
              }}
            />
            <div className="relative">
              <Ornament tone="gold" className="mb-6" />
              <h2 className="font-display text-[1.9rem] leading-tight text-ink sm:text-[2.3rem]">
                {copy.journalPage.forthcoming.title}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-[0.98rem] leading-relaxed text-ink-soft">
                {copy.journalPage.forthcoming.body}
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <ButtonLink href={paths.contact(locale)} variant="outline">
                  {copy.common.contactAcademy}
                </ButtonLink>
                <Link
                  href={paths.about(locale)}
                  className="micro-label group inline-flex items-center gap-2 px-3 py-3 text-burgundy transition-colors hover:text-gold-deep"
                >
                  {copy.nav.about}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
