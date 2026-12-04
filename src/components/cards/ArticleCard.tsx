import Image from "next/image";
import Link from "next/link";
import type { Article, Locale } from "@/content/types";
import { ui } from "@/content/ui";
import { getImageBlur } from "@/lib/images";
import { paths } from "@/lib/paths";
import { ArrowUpRight } from "@/components/ui/Icons";

interface ArticleCardProps {
  article: Article;
  locale: Locale;
  variant?: "default" | "featured";
  className?: string;
}

export function ArticleCard({
  article,
  locale,
  variant = "default",
  className = "",
}: ArticleCardProps) {
  const copy = ui[locale];
  const featured = variant === "featured";

  return (
    <Link
      href={paths.article(locale, article.slug)}
      className={`group flex h-full flex-col ${className}`}
    >
      <div
        className={`relative overflow-hidden bg-parchment-deep ${
          featured ? "aspect-[16/10] sm:aspect-[16/9]" : "aspect-[16/10]"
        }`}
      >
        <Image
          src={article.image}
          alt={article.imageAlt[locale]}
          fill
          sizes={
            featured
              ? "(min-width: 1024px) 58vw, 92vw"
              : "(min-width: 1024px) 30vw, 92vw"
          }
          placeholder="blur"
          blurDataURL={getImageBlur(article.image)}
          className="object-cover transition-transform duration-[900ms] ease-literary group-hover:scale-[1.04]"
          style={{ objectPosition: article.imagePosition ?? "50% 50%" }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent opacity-70"
        />
        <span
          className={`absolute start-4 top-4 border border-ivory/30 bg-forest/80 px-3 py-1.5 text-parchment backdrop-blur-sm ${
            locale === "ur"
              ? "font-urdu text-[0.76rem] leading-[1.8]"
              : "text-[0.56rem] uppercase tracking-[0.16em]"
          }`}
        >
          {copy.common.editorialExample}
        </span>
      </div>

      <div className={`flex flex-1 flex-col ${featured ? "pt-7" : "pt-5"}`}>
        <div
          className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-burgundy/75 ${
            locale === "ur"
              ? "font-urdu text-[0.8rem] leading-[1.8]"
              : "text-[0.58rem] uppercase tracking-[0.17em]"
          }`}
        >
          <span>{article.category[locale]}</span>
          <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-gold" />
          <span>
            {article.readingTime} {copy.common.minRead}
          </span>
        </div>

        <h3
          className={`mt-3 font-display leading-[1.08] text-ink transition-colors duration-300 group-hover:text-burgundy ${
            featured
              ? "text-[2rem] sm:text-[2.7rem]"
              : "text-[1.55rem] sm:text-[1.75rem]"
          }`}
        >
          {article.title[locale]}
        </h3>

        <p
          lang={locale === "en" ? "ur" : "en"}
          dir={locale === "en" ? "rtl" : "ltr"}
          className={`mt-2 text-burgundy/70 ${
            locale === "en"
              ? "font-urdu text-[1.02rem] leading-[1.9]"
              : "font-body text-[0.86rem] italic"
          }`}
        >
          {article.title[locale === "en" ? "ur" : "en"]}
        </p>

        <p
          className={`mt-4 text-ink-soft ${
            featured
              ? "max-w-2xl text-[1.02rem] leading-relaxed"
              : "text-[0.94rem] leading-relaxed"
          }`}
        >
          {featured ? article.excerpt[locale] : article.subtitle[locale]}
        </p>

        <span
          className={`inline-flex items-center gap-2 pt-5 text-burgundy transition-colors group-hover:text-gold-deep ${
            featured ? "mt-4" : "mt-auto"
          } ${
            locale === "ur"
              ? "font-urdu text-[0.85rem] leading-[1.8]"
              : "text-[0.6rem] uppercase tracking-[0.18em]"
          }`}
        >
          {copy.common.readArticle}
          <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
