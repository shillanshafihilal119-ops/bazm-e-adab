import Image from "next/image";
import type { Locale } from "@/content/types";
import { articles } from "@/content/journal";
import { courses, getCourse } from "@/content/courses";
import { departments } from "@/content/departments";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { paths } from "@/lib/paths";
import { getImageBlur } from "@/lib/images";
import { ButtonLink, TextLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { BookCover } from "@/components/ui/BookCover";
import { Ornament } from "@/components/brand/Ornament";
import { ArrowDown, CheckIcon } from "@/components/ui/Icons";
import { DepartmentCard } from "@/components/cards/DepartmentCard";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { CourseCard } from "@/components/cards/CourseCard";

interface HomeViewProps {
  locale: Locale;
}

export function HomeView({ locale }: HomeViewProps) {
  const copy = ui[locale];
  const featuredCourse = courses.find((course) => course.featured) ?? courses[0];
  const otherLocale: Locale = locale === "en" ? "ur" : "en";
  const selectedCourses = [
    "reading-ghalib",
    "psychology-of-literary-characters",
    "short-story-writing-workshop",
  ]
    .map((slug) => getCourse(slug))
    .filter((course) => course !== undefined);

  const heroAlt =
    locale === "en"
      ? "The Long Room of Trinity College Dublin: a long barrel-vaulted library lined with shelves of old books."
      : "ٹرنٹی کالج ڈبلن کا لانگ روم: پرانی کتابوں کی الماریوں کے ساتھ ایک طویل محرابی لائبریری۔";

  return (
    <>
      <section className="relative isolate flex min-h-[calc(100svh-4.6rem)] flex-col overflow-hidden bg-forest text-ivory lg:min-h-[calc(100svh-7.6rem)]">
        <Image
          src="/images/hero-library.webp"
          alt={heroAlt}
          fill
          priority
          sizes="100vw"
          quality={84}
          placeholder="blur"
          blurDataURL={getImageBlur("/images/hero-library.webp")}
          className="object-cover object-center motion-safe:animate-hero-drift"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-forest via-forest/90 to-forest/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest via-forest/20 to-forest/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.08] mix-blend-screen"
          style={{
            backgroundImage:
              "radial-gradient(circle at 18% 30%, #D8C6A5 0, transparent 32%), radial-gradient(circle at 82% 75%, #B69A65 0, transparent 30%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-ivory/15 sm:inset-5 lg:inset-7"
        />

        <div className="container-editorial relative flex flex-1 flex-col justify-between py-8 sm:py-10 lg:py-12">
          <div className="flex items-start justify-between gap-6">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-8 bg-gold/80" />
              <p
                className={`max-w-sm ${
                  locale === "ur"
                    ? "font-urdu text-[0.95rem] leading-[1.9] text-parchment/80"
                    : "text-[0.6rem] uppercase leading-relaxed tracking-[0.2em] text-parchment/80 sm:text-[0.66rem]"
                }`}
              >
                {copy.home.hero.overline}
              </p>
            </div>
            <p
              lang={locale === "ur" ? "ur" : "en"}
              dir={locale === "ur" ? "rtl" : "ltr"}
              className={`hidden text-right text-parchment/75 sm:block ${
                locale === "ur"
                  ? "font-urdu text-[1.05rem] leading-[1.9]"
                  : "font-display text-[1.15rem] italic leading-relaxed"
              }`}
            >
              {copy.home.hero.aside}
            </p>
          </div>

          <div className="py-14 sm:py-20 lg:py-16">
            <div
              className={`flex items-center gap-3 text-gold-light ${
                locale === "ur"
                  ? "font-urdu text-[0.9rem] leading-[1.8]"
                  : "text-[0.58rem] uppercase tracking-[0.22em]"
              }`}
            >
              <span className="h-1 w-1 rotate-45 bg-gold" />
              {site.descriptor[locale]}
            </div>

            <h1
              lang="en"
              className="display-hero mt-6 max-w-5xl whitespace-nowrap font-display text-ivory"
            >
              Bazm-e-Adab
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <p
                lang="ur"
                dir="rtl"
                className="font-urdu text-[2.15rem] leading-[1.7] text-parchment sm:text-[2.6rem]"
              >
                بزمِ ادب
              </p>
              <span aria-hidden="true" className="hidden h-px w-14 bg-gold/60 sm:block" />
              <p
                className={
                  locale === "ur"
                    ? "font-urdu text-[1.25rem] leading-[2] text-parchment/90 sm:text-[1.45rem]"
                    : "font-display text-[1.25rem] italic text-parchment/90 sm:text-[1.45rem]"
                }
              >
                {site.tagline[locale]}
              </p>
            </div>

            <p className="mt-8 max-w-2xl text-[1.02rem] leading-relaxed text-parchment/80 sm:text-[1.12rem]">
              {site.introduction[locale]}
            </p>

            <div className="mt-9 flex flex-wrap gap-3 sm:gap-4">
              <ButtonLink
                href={paths.courses(locale)}
                variant="gold"
                className="w-full justify-center sm:w-auto"
              >
                {copy.common.exploreCourses}
              </ButtonLink>
              <ButtonLink
                href={paths.about(locale)}
                variant="light"
                className="w-full justify-center sm:w-auto"
              >
                {copy.common.discoverAcademy}
              </ButtonLink>
            </div>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-5 border-t border-ivory/20 pt-5">
            <a
              href="#motto"
              className={`group inline-flex items-center gap-3 text-parchment/70 transition-colors hover:text-ivory ${
                locale === "ur"
                  ? "font-urdu text-[0.9rem] leading-[1.8]"
                  : "text-[0.6rem] uppercase tracking-[0.2em]"
              }`}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-parchment/30 transition-colors group-hover:border-gold">
                <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </span>
              {copy.home.hero.scroll}
            </a>
            <p
              className={`hidden max-w-sm text-end text-parchment/55 md:block ${
                locale === "ur"
                  ? "font-urdu text-[0.88rem] leading-[1.9]"
                  : "text-[0.72rem] leading-relaxed"
              }`}
            >
              {site.motto[locale]}
            </p>
          </div>
        </div>
      </section>

      <section id="motto" className="border-b border-ink/10 bg-parchment-light">
        <div className="reveal container-editorial grid gap-7 py-11 sm:py-12 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-12">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-gold-deep/70" />
            <p className="eyebrow">{copy.home.motto.label}</p>
          </div>
          <div className="text-center">
            <p
              lang="ur"
              dir="rtl"
              className="font-urdu text-[1.35rem] leading-[2] text-burgundy sm:text-[1.55rem]"
            >
              {site.motto.ur}
            </p>
            <p className="mt-1.5 font-body text-[0.92rem] italic leading-relaxed text-ink-soft">
              {site.motto.en}
            </p>
          </div>
          <Ornament tone="gold" className="justify-center lg:justify-end" />
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-24 lg:py-28">
        <div className="container-editorial grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          <div className="reveal relative mx-auto w-full max-w-md lg:mx-0">
            <div
              aria-hidden="true"
              className="arch-image absolute -inset-3 border border-gold/40"
            />
            <div className="arch-image relative aspect-[3/4] overflow-hidden bg-parchment-deep">
              <Image
                src="/images/reading-corot.webp"
                alt={
                  locale === "en"
                    ? "Camille Corot's painting A Woman Reading: a woman in a dark dress absorbed in a book."
                    : "کامِی کورو کی مصوری 'عورت پڑھتے ہوئے': گہرے لباس میں ایک عورت کتاب میں محو۔"
                }
                fill
                sizes="(min-width: 1024px) 34vw, 88vw"
                quality={84}
                placeholder="blur"
                blurDataURL={getImageBlur("/images/reading-corot.webp")}
                className="object-cover"
              />
            </div>
            <p className="mt-5 max-w-xs text-[0.72rem] leading-relaxed text-ink-faint">
              {copy.home.intro.imageCaption}
            </p>
          </div>

          <div className="reveal">
            <SectionHeading
              label={copy.home.intro.label}
              title={copy.home.intro.title}
              urduTitle={locale === "en" ? copy.home.intro.urduTitle : undefined}
            />

            <p className="mt-8 font-display text-[1.5rem] leading-[1.35] text-burgundy sm:text-[1.75rem]">
              {copy.home.intro.lead}
            </p>

            <div className="mt-6 grid gap-5 text-[1rem] leading-relaxed text-ink-soft sm:grid-cols-2">
              <p>{copy.home.intro.body}</p>
              <p>{copy.home.intro.second}</p>
            </div>

            <dl className="mt-10 grid grid-cols-3 border-y border-ink/10 py-6">
              {copy.home.intro.facts.map((fact) => (
                <div key={fact.label} className="px-3 first:ps-0 last:pe-0">
                  <dt className="sr-only">{fact.label}</dt>
                  <dd>
                    <span
                      className={
                        locale === "ur"
                          ? "block font-urdu text-[1.9rem] leading-[1.9] text-burgundy sm:text-[2.2rem]"
                          : "block font-display text-[2rem] leading-none text-burgundy sm:text-[2.4rem]"
                      }
                    >
                      {fact.value}
                    </span>
                    <span
                      className={`mt-2 block text-ink-faint ${
                        locale === "ur"
                          ? "font-urdu text-[0.88rem] leading-[1.9]"
                          : "text-[0.6rem] uppercase leading-relaxed tracking-[0.14em]"
                      }`}
                    >
                      {fact.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>

            <TextLink href={paths.about(locale)} className="mt-8">
              {copy.common.discoverAcademy}
            </TextLink>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-forest py-20 text-ivory sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 12% 18%, #D8C6A5 0, transparent 30%), radial-gradient(circle at 88% 82%, #B69A65 0, transparent 28%)",
          }}
        />
        <div className="container-editorial relative">
          <div className="reveal flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              label={copy.home.departments.label}
              title={copy.home.departments.title}
              urduTitle={locale === "en" ? copy.home.departments.urduTitle : undefined}
              intro={copy.home.departments.intro}
              tone="light"
            />
            <TextLink href={paths.departments(locale)} tone="light" className="shrink-0 lg:pb-2">
              {copy.home.departments.link}
            </TextLink>
          </div>

          <div className="reveal mt-12 grid gap-9 sm:grid-cols-2 xl:grid-cols-5 xl:gap-6">
            {departments.map((department) => (
              <DepartmentCard
                key={department.id}
                department={department}
                locale={locale}
                tone="dark"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-burgundy py-20 text-ivory sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-1/2 hidden h-[34rem] w-[34rem] -translate-y-1/2 rounded-full border border-gold/15 lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 top-1/2 hidden h-[24rem] w-[24rem] -translate-y-1/2 rounded-full border border-gold/10 lg:block"
        />
        <div className="container-editorial relative grid gap-14 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:items-center lg:gap-20">
          <div className="reveal mx-auto w-full max-w-[19rem] sm:max-w-[21rem]">
            <BookCover
              title={featuredCourse.title[locale]}
              urduTitle={featuredCourse.title.ur}
              locale={locale}
              label={copy.home.featured.coverLabel}
            />
            <p className="micro-label mt-7 text-center text-parchment/55">
              {copy.home.featured.coverLabel}
            </p>
          </div>

          <div className="reveal">
            <div className="flex flex-wrap items-center gap-4">
              <p className="eyebrow-light">{copy.home.featured.label}</p>
              <StatusBadge status={featuredCourse.status} locale={locale} tone="light" />
            </div>

            <h2 className="display-section mt-5 max-w-2xl text-ivory">
              {featuredCourse.title[locale]}
            </h2>
            <p
              lang={otherLocale}
              dir={otherLocale === "ur" ? "rtl" : "ltr"}
              className={`mt-3 text-gold-light ${
                otherLocale === "ur"
                  ? "font-urdu text-[1.35rem] leading-[1.9]"
                  : "font-body text-[1.05rem] italic"
              }`}
            >
              {featuredCourse.title[otherLocale]}
            </p>

            <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-parchment/85">
              {copy.home.featured.description}
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {copy.home.featured.details.map((detail) => (
                <li key={detail} className="flex items-start gap-3 text-[0.92rem] text-parchment/80">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-gold-light" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap gap-3 sm:gap-4">
              <ButtonLink
                href={paths.course(locale, featuredCourse.slug)}
                variant="gold"
              >
                {copy.home.featured.cta}
              </ButtonLink>
              <ButtonLink href={paths.courses(locale)} variant="light">
                {copy.home.featured.all}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-parchment-light/35 py-20 sm:py-24 lg:py-28">
        <div className="container-editorial">
          <div className="reveal flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              label={copy.home.catalogue.label}
              title={copy.home.catalogue.title}
              urduTitle={locale === "en" ? copy.home.catalogue.urduTitle : undefined}
              intro={copy.home.catalogue.intro}
            />
            <TextLink href={paths.courses(locale)} className="shrink-0 lg:pb-2">
              {copy.home.catalogue.cta}
            </TextLink>
          </div>

          <div className="reveal mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {selectedCourses.map((course, index) => (
              <CourseCard
                key={course.slug}
                course={course}
                locale={locale}
                number={String(index + 1).padStart(2, "0")}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-24 lg:py-28">
        <div className="container-editorial">
          <div className="reveal">
            <SectionHeading
              label={copy.home.why.label}
              title={copy.home.why.title}
              urduTitle={locale === "en" ? copy.home.why.urduTitle : undefined}
              intro={copy.home.why.intro}
              align="center"
            />
          </div>

          <div className="reveal mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {copy.home.why.reasons.map((reason, index) => (
              <div key={reason.title} className="border-t border-ink/15 pt-6">
                <span className="font-display text-[1.4rem] leading-none text-gold-deep">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-[1.6rem] leading-[1.12] text-ink">
                  {reason.title}
                </h3>
                <p className="mt-3 text-[0.96rem] leading-relaxed text-ink-soft">
                  {reason.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-parchment-light/55 py-20 sm:py-24 lg:py-28">
        <div className="container-editorial">
          <div className="reveal flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              label={copy.home.journal.label}
              title={copy.home.journal.title}
              urduTitle={locale === "en" ? copy.home.journal.urduTitle : undefined}
              intro={copy.home.journal.intro}
            />
            <TextLink href={paths.journal(locale)} className="shrink-0 lg:pb-2">
              {copy.home.journal.cta}
            </TextLink>
          </div>

          <div className="reveal mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
            <ArticleCard article={articles[0]} locale={locale} variant="featured" />
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1 lg:gap-9">
              {articles.slice(1).map((article) => (
                <ArticleCard key={article.slug} article={article} locale={locale} />
              ))}
            </div>
          </div>

          <p className="mt-10 border-t border-ink/10 pt-5 text-[0.76rem] leading-relaxed text-ink-faint">
            {copy.home.journal.note}
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-forest py-20 text-ivory sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 50%, #D8C6A5 0, transparent 42%)",
          }}
        />
        <div className="reveal container-editorial relative mx-auto max-w-4xl text-center">
          <p className="eyebrow-light">{copy.home.closing.label}</p>
          <h2 className="display-section mt-5 text-ivory">
            {copy.home.closing.title}
          </h2>
          {locale === "en" && (
            <p
              lang="ur"
              dir="rtl"
              className="font-urdu mx-auto mt-4 max-w-3xl text-[1.2rem] leading-[2] text-parchment/85 sm:text-[1.35rem]"
            >
              {copy.home.closing.urduTitle}
            </p>
          )}
          <p className="mx-auto mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-parchment/80">
            {copy.home.closing.body}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3 sm:gap-4">
            <ButtonLink href={paths.courses(locale)} variant="gold">
              {copy.home.closing.cta}
            </ButtonLink>
            <ButtonLink href={paths.contact(locale)} variant="light">
              {copy.home.closing.secondary}
            </ButtonLink>
          </div>
          <Ornament tone="light" className="mt-12" />
        </div>
      </section>
    </>
  );
}
