import Image from "next/image";
import Link from "next/link";
import type { Article, Locale } from "@/content/types";
import { getRelatedArticles } from "@/content/journal";
import { ui } from "@/content/ui";
import { paths } from "@/lib/paths";
import { getImageBlur } from "@/lib/images";
import { TextLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { ReadingProgress } from "@/components/article/ReadingProgress";
import { Ornament } from "@/components/brand/Ornament";
import { ArrowLeft } from "@/components/ui/Icons";

interface ArticleViewProps {
  article: Article;
  locale: Locale;
}

export function ArticleView({ article, locale }: ArticleViewProps) {
  const copy = ui[locale];
  const related = getRelatedArticles(article, 2);

  const aboutDraftBody =
    locale === "en"
      ? "This piece was written for the journal template. It shows how an essay will appear when the first public issue is published."
      : "یہ تحریر جریدے کے سانچے کے لیے لکھی گئی ہے۔ یہ دکھاتی ہے کہ پہلا عوامی شمارہ شائع ہونے پر مضمون کیسے نظر آئے گا۔";

  return (
    <article>
      <ReadingProgress />
      <header className="border-b border-ink/10 bg-parchment-light/40">
        <div className="container-editorial py-10 sm:py-14">
          <Link
            href={paths.journal(locale)}
            className="micro-label inline-flex items-center gap-2 text-ink-faint transition-colors hover:text-burgundy"
          >
            <ArrowLeft className="h-3 w-3" />
            {copy.common.backToJournal}
          </Link>

          <div className="mx-auto mt-9 max-w-4xl text-center">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span className="eyebrow">{article.category[locale]}</span>
              <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-gold" />
              <span className="micro-label text-ink-faint">
                {article.readingTime} {copy.common.minRead}
              </span>
            </div>

            <div className="mt-5 inline-flex items-center gap-2 border border-burgundy/30 bg-burgundy/[0.04] px-4 py-2">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-burgundy"
              />
              <span className="micro-label text-burgundy">
                {copy.common.editorialExample} · {copy.common.unpublishedDraft}
              </span>
            </div>

            <h1 className="display-page mt-5 text-ink">{article.title[locale]}</h1>
            <p
              lang={locale === "en" ? "ur" : "en"}
              dir={locale === "en" ? "rtl" : "ltr"}
              className={`mt-3 text-burgundy/75 ${
                locale === "en"
                  ? "font-urdu text-[1.2rem] leading-[1.9]"
                  : "font-body text-[0.95rem] italic"
              }`}
            >
              {article.title[locale === "en" ? "ur" : "en"]}
            </p>
            <p className="mx-auto mt-5 max-w-2xl font-display text-[1.25rem] italic leading-[1.4] text-ink-soft sm:text-[1.45rem]">
              {article.subtitle[locale]}
            </p>
            <p className="micro-label mt-6 text-ink-faint">
              {copy.journalPage.article.byline}
            </p>
          </div>
        </div>
      </header>

      <div className="bg-ivory pt-10">
        <div className="container-editorial">
          <div className="reveal relative aspect-[16/9] overflow-hidden bg-parchment-deep">
            <Image
              src={article.image}
              alt={article.imageAlt[locale]}
              fill
              priority
              sizes="(min-width: 1200px) 1100px, 92vw"
              quality={84}
              placeholder="blur"
              blurDataURL={getImageBlur(article.image)}
              className="object-cover"
              style={{ objectPosition: article.imagePosition ?? "50% 50%" }}
            />
          </div>
          <p className="mt-3 text-[0.7rem] leading-relaxed text-ink-faint">
            {article.imageAlt[locale]}
          </p>
        </div>
      </div>

      <div className="bg-ivory py-12 sm:py-16">
        <div className="container-editorial grid gap-12 lg:grid-cols-[minmax(0,0.3fr)_minmax(0,0.7fr)] lg:items-start lg:gap-16">
          <aside className="space-y-5 lg:sticky lg:top-32 lg:self-start">
            <div className="border border-burgundy/25 bg-burgundy/[0.035] p-5">
              <p className="micro-label text-burgundy">
                {copy.common.unpublishedDraft}
              </p>
              <p className="mt-3 text-[0.84rem] leading-relaxed text-ink-soft">
                {copy.journalPage.article.draftNotice}
              </p>
            </div>

            <div className="border border-ink/15 bg-ivory-warm p-5">
              <p className="micro-label text-ink-faint">
                {copy.journalPage.article.aboutDraft}
              </p>
              <p className="mt-2 text-[0.84rem] leading-relaxed text-ink-soft">
                {aboutDraftBody}
              </p>
              <Link
                href={paths.contact(locale)}
                className="link-arrow mt-4 text-[0.58rem]"
              >
                {copy.common.contactAcademy}
              </Link>
            </div>

            <Link
              href={paths.journal(locale)}
              className="micro-label inline-flex items-center gap-2 text-ink-faint transition-colors hover:text-burgundy"
            >
              <ArrowLeft className="h-3 w-3" />
              {copy.journalPage.article.back}
            </Link>
          </aside>

          <div className="article-body prose-literary max-w-reading text-[1.04rem] leading-[1.85] text-ink-soft">
            {article.body[locale].map((block, index) => {
              if (block.type === "h2") {
                return (
                  <h2
                    key={`${block.type}-${index}`}
                    className="mb-4 mt-10 font-display text-[1.8rem] leading-[1.12] text-ink first:mt-0 sm:text-[2.1rem]"
                  >
                    {block.text[locale]}
                  </h2>
                );
              }

              if (block.type === "quote") {
                return (
                  <blockquote
                    key={`${block.type}-${index}`}
                    className="my-8 border-s-2 border-gold ps-6"
                  >
                    <p className="font-display text-[1.5rem] italic leading-[1.4] text-ink">
                      {block.text[locale]}
                    </p>
                  </blockquote>
                );
              }

              return (
                <p key={`${block.type}-${index}`}>{block.text[locale]}</p>
              );
            })}

            <Ornament tone="gold" className="mt-12 justify-start" />
          </div>
        </div>
      </div>

      <section className="border-t border-ink/10 bg-parchment-light/40 py-16 sm:py-20">
        <div className="container-editorial">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              label={copy.journalPage.article.label}
              title={copy.journalPage.article.more}
            />
            <TextLink href={paths.journal(locale)} className="shrink-0 sm:pb-2">
              {copy.common.backToJournal}
            </TextLink>
          </div>

          <div className="reveal mt-9 grid gap-10 sm:grid-cols-2">
            {related.map((item) => (
              <ArticleCard key={item.slug} article={item} locale={locale} />
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
