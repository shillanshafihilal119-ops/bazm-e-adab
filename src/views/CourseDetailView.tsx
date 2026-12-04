import Link from "next/link";
import type { Course, Locale } from "@/content/types";
import { courses, getCategory, getRelatedCourses } from "@/content/courses";
import { ui } from "@/content/ui";
import { paths } from "@/lib/paths";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { BookCover } from "@/components/ui/BookCover";
import { ButtonLink, TextLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { CourseCard } from "@/components/cards/CourseCard";
import { ArrowLeft, CheckIcon } from "@/components/ui/Icons";

interface CourseDetailViewProps {
  course: Course;
  locale: Locale;
}

export function CourseDetailView({ course, locale }: CourseDetailViewProps) {
  const copy = ui[locale];
  const category = getCategory(course.category);
  const related = getRelatedCourses(course, 3);
  const otherLocale: Locale = locale === "en" ? "ur" : "en";
  const formatItems = copy.courseFormat[locale];
  const isOpen = course.status === "enrolling";
  const courseNumber = String(
    courses.findIndex((item) => item.slug === course.slug) + 1,
  ).padStart(2, "0");

  const coverLabel = isOpen
    ? locale === "en"
      ? "Open for enrolment enquiries"
      : "داخلے کے استفسار کے لیے کھلا"
    : locale === "en"
      ? "A course in preparation"
      : "زیرِ تیاری کورس";

  return (
    <>
      <section className="border-b border-ink/10 bg-parchment-light/50">
        <div className="container-editorial py-10 sm:py-14">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={paths.courses(locale)}
              className="micro-label inline-flex items-center gap-2 text-ink-faint transition-colors hover:text-burgundy"
            >
              <ArrowLeft className="h-3 w-3" />
              {copy.coursesPage.detail.backToCatalogue}
            </Link>
            <p className="micro-label text-ink-faint">
              {courseNumber} / {String(courses.length).padStart(2, "0")}
            </p>
          </div>

          <div className="mt-9 grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:gap-16">
            <div className="reveal">
              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow">{category?.name[locale]}</span>
                <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-gold" />
                <StatusBadge status={course.status} locale={locale} />
              </div>

              <h1 className="display-page mt-4 max-w-3xl text-ink">
                {course.title[locale]}
              </h1>
              <p
                lang={otherLocale}
                dir={otherLocale === "ur" ? "rtl" : "ltr"}
                className={`mt-3 text-burgundy/80 ${
                  otherLocale === "ur"
                    ? "font-urdu text-[1.35rem] leading-[1.9]"
                    : "font-body text-[1.02rem] italic"
                }`}
              >
                {course.title[otherLocale]}
              </p>

              <p className="mt-5 max-w-2xl text-[1.05rem] leading-relaxed text-ink-soft sm:text-[1.14rem]">
                {course.tagline[locale]}
              </p>

              <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
                <a
                  href="#enquire"
                  className="btn btn-primary group w-full justify-center sm:w-auto"
                >
                  <span>{copy.common.enquireNow}</span>
                </a>
                <Link
                  href={paths.courses(locale)}
                  className="btn btn-outline w-full justify-center sm:w-auto"
                >
                  {copy.common.backToCourses}
                </Link>
              </div>
            </div>

            <div className="reveal mx-auto w-full max-w-[17rem] sm:max-w-[19rem]">
              <BookCover
                title={course.title[locale]}
                urduTitle={course.title.ur}
                locale={locale}
                label={coverLabel}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10 bg-ivory lg:hidden">
        <div className="container-editorial grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-s-2 border-gold/45 ps-4">
            <p className="micro-label text-ink-faint">{copy.coursesPage.detail.status}</p>
            <div className="mt-2">
              <StatusBadge status={course.status} locale={locale} />
            </div>
          </div>
          <div className="border-s-2 border-gold/45 ps-4">
            <p className="micro-label text-ink-faint">
              {copy.coursesPage.detail.department}
            </p>
            <p className="mt-1.5 text-[0.95rem] text-ink">{category?.name[locale]}</p>
          </div>
          <div className="border-s-2 border-gold/45 ps-4">
            <p className="micro-label text-ink-faint">
              {copy.coursesPage.detail.language}
            </p>
            <p className="mt-1.5 text-[0.95rem] text-ink">
              {copy.coursesPage.detail.languageValue}
            </p>
          </div>
          <div className="border-s-2 border-gold/45 ps-4">
            <p className="micro-label text-ink-faint">
              {copy.coursesPage.detail.dates}
            </p>
            <p className="mt-1.5 text-[0.95rem] text-ink">
              {copy.coursesPage.detail.datesValue}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 sm:py-20">
        <div className="container-editorial grid gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-start lg:gap-16">
          <div className="space-y-12">
            <div className="reveal">
              <p className="eyebrow">{copy.coursesPage.detail.overview}</p>
              <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-ink-soft">
                {course.description[locale]}
              </p>
            </div>

            <div className="reveal">
              <h2 className="font-display text-[1.75rem] leading-tight text-ink sm:text-[2rem]">
                {copy.coursesPage.detail.objectives}
              </h2>
              <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {course.objectives[locale].map((objective) => (
                  <li
                    key={objective}
                    className="flex items-start gap-3 border-t border-ink/10 pt-3 text-[0.95rem] leading-relaxed text-ink-soft"
                  >
                    <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-gold-deep" />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal">
              <h2 className="font-display text-[1.75rem] leading-tight text-ink sm:text-[2rem]">
                {copy.coursesPage.detail.topics}
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {course.topics[locale].map((topic) => (
                  <li
                    key={topic}
                    className="border border-ink/15 bg-ivory-warm px-3.5 py-2 text-[0.88rem] leading-relaxed text-ink-soft"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal grid gap-8 sm:grid-cols-2">
              <div>
                <h2 className="font-display text-[1.6rem] leading-tight text-ink">
                  {copy.coursesPage.detail.audience}
                </h2>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">
                  {course.audience[locale]}
                </p>
              </div>
              <div>
                <h2 className="font-display text-[1.6rem] leading-tight text-ink">
                  {copy.coursesPage.detail.formatHeading}
                </h2>
                <ul className="mt-3 space-y-2">
                  {formatItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[0.92rem] leading-relaxed text-ink-soft"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1 w-1 shrink-0 rotate-45 bg-gold-deep"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div id="enquire" className="reveal scroll-mt-32 border border-ink/15 bg-ivory-warm p-6 sm:p-8">
              <EnquiryForm locale={locale} mode="course" course={course} />
            </div>
          </div>

          <aside className="hidden space-y-6 lg:sticky lg:top-32 lg:block lg:self-start">
            <div className="border border-ink/15 bg-parchment-light/35 p-6">
              <h2 className="font-display text-[1.7rem] leading-tight text-ink">
                {copy.coursesPage.detail.atAGlance}
              </h2>
              <dl className="mt-5 divide-y divide-ink/10 border-t border-ink/10">
                <div className="py-3.5">
                  <dt className="micro-label text-ink-faint">
                    {copy.coursesPage.detail.status}
                  </dt>
                  <dd className="mt-2">
                    <StatusBadge status={course.status} locale={locale} />
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="micro-label text-ink-faint">
                    {copy.coursesPage.detail.department}
                  </dt>
                  <dd className="mt-1.5 text-[0.92rem] text-ink">
                    {category?.name[locale]}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="micro-label text-ink-faint">
                    {copy.coursesPage.detail.language}
                  </dt>
                  <dd className="mt-1.5 text-[0.92rem] text-ink">
                    {copy.coursesPage.detail.languageValue}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="micro-label text-ink-faint">
                    {copy.coursesPage.detail.format}
                  </dt>
                  <dd className="mt-1.5 text-[0.92rem] leading-relaxed text-ink">
                    {formatItems[0]}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="micro-label text-ink-faint">
                    {copy.coursesPage.detail.dates}
                  </dt>
                  <dd className="mt-1.5 text-[0.92rem] text-ink">
                    {copy.coursesPage.detail.datesValue}
                  </dd>
                </div>
              </dl>
              <a href="#enquire" className="btn btn-primary mt-6 w-full">
                {copy.common.enquire}
              </a>
            </div>

            <div
              className={`border p-5 text-[0.9rem] leading-relaxed ${
                isOpen
                  ? "border-gold/50 bg-parchment-light/40 text-ink-soft"
                  : "border-ink/15 bg-ivory-warm text-ink-soft"
              }`}
            >
              <p className="micro-label mb-2 text-burgundy">
                {isOpen
                  ? copy.coursesPage.status.openTitle
                  : copy.coursesPage.status.plannedTitle}
              </p>
              <p>
                {isOpen
                  ? copy.coursesPage.detail.openNote
                  : copy.coursesPage.detail.plannedNote}
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-parchment-light/40 py-16 sm:py-20">
        <div className="container-editorial">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              label={copy.coursesPage.detail.catalogue}
              title={copy.coursesPage.detail.related}
            />
            <TextLink href={paths.courses(locale)} className="shrink-0 sm:pb-2">
              {copy.common.allCourses}
            </TextLink>
          </div>

          <div className="reveal mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <CourseCard key={item.slug} course={item} locale={locale} />
            ))}
          </div>

          <div className="mt-10">
            <ButtonLink href={paths.contact(locale)} variant="outline">
              {copy.common.contactAcademy}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
