import Link from "next/link";
import type { Locale } from "@/content/types";
import { courseCategories, courses } from "@/content/courses";
import { ui } from "@/content/ui";
import { paths } from "@/lib/paths";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CourseCard } from "@/components/cards/CourseCard";

interface CoursesViewProps {
  locale: Locale;
}

export function CoursesView({ locale }: CoursesViewProps) {
  const copy = ui[locale];
  const featuredCourse = courses.find((course) => course.featured) ?? courses[0];
  const featuredIndex = courses.findIndex((course) => course.slug === featuredCourse.slug);

  return (
    <>
      <PageHeader
        label={copy.coursesPage.hero.label}
        title={copy.coursesPage.hero.title}
        urduTitle={locale === "en" ? copy.coursesPage.hero.urduTitle : undefined}
        intro={copy.coursesPage.hero.intro}
        folio="02"
      />

      <section className="border-b border-ink/10 bg-parchment-light/50">
        <div className="container-editorial py-10 sm:py-12">
          <p className="eyebrow mb-5">{copy.coursesPage.status.heading}</p>
          <div className="reveal grid gap-5 sm:grid-cols-2 lg:gap-8">
            <div className="border border-ink/12 bg-ivory p-5 sm:p-6">
              <StatusBadge status="enrolling" locale={locale} />
              <h2 className="mt-3 font-display text-[1.4rem] leading-tight text-ink">
                {copy.coursesPage.status.openHeading}
              </h2>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-soft">
                {copy.coursesPage.status.openBody}
              </p>
            </div>
            <div className="border border-ink/12 bg-ivory/70 p-5 sm:p-6">
              <StatusBadge status="planned" locale={locale} />
              <h2 className="mt-3 font-display text-[1.4rem] leading-tight text-ink">
                {copy.coursesPage.status.plannedHeading}
              </h2>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-soft">
                {copy.coursesPage.status.plannedBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-14 sm:py-16">
        <div className="container-editorial">
          <div className="reveal flex flex-col gap-6 border border-gold/40 bg-parchment-light/35 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="flex items-start gap-5">
              <span
                aria-hidden="true"
                className="hidden font-display text-[2.6rem] leading-none text-gold-deep sm:block"
              >
                {String(featuredIndex + 1).padStart(2, "0")}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <StatusBadge status={featuredCourse.status} locale={locale} />
                  <span className="eyebrow">{copy.common.flagship}</span>
                </div>
                <h2 className="mt-3 font-display text-[1.9rem] leading-[1.08] text-ink sm:text-[2.3rem]">
                  {featuredCourse.title[locale]}
                </h2>
                <p
                  lang={locale === "en" ? "ur" : "en"}
                  dir={locale === "en" ? "rtl" : "ltr"}
                  className={`mt-1 text-burgundy/75 ${
                    locale === "en"
                      ? "font-urdu text-[1.05rem] leading-[1.9]"
                      : "font-body text-[0.9rem] italic"
                  }`}
                >
                  {featuredCourse.title[locale === "en" ? "ur" : "en"]}
                </p>
                <p className="mt-3 max-w-2xl text-[0.96rem] leading-relaxed text-ink-soft">
                  {featuredCourse.tagline[locale]}
                </p>
              </div>
            </div>
            <ButtonLink
              href={paths.course(locale, featuredCourse.slug)}
              variant="primary"
              className="shrink-0"
            >
              {copy.common.viewCourse}
            </ButtonLink>
          </div>

          <div className="mt-12">
            <p className="eyebrow">{copy.coursesPage.categoriesLabel}</p>
            <nav
              aria-label={copy.coursesPage.categoriesLabel}
              className="hide-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1"
            >
              {courseCategories.map((category, index) => {
                const count = courses.filter(
                  (course) => course.category === category.id,
                ).length;
                return (
                  <Link
                    key={category.id}
                    href={`#${category.id}`}
                    className="group inline-flex shrink-0 items-center gap-3 border border-ink/15 bg-ivory px-4 py-2.5 transition-colors hover:border-burgundy/50 hover:bg-ivory-warm"
                  >
                    <span className="font-display text-[0.85rem] text-gold-deep">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={
                        locale === "ur"
                          ? "font-urdu text-[0.9rem] leading-[1.8] text-ink-soft group-hover:text-burgundy"
                          : "text-[0.6rem] uppercase tracking-[0.14em] text-ink-soft group-hover:text-burgundy"
                      }
                    >
                      {category.name[locale]}
                    </span>
                    <span className="text-[0.58rem] text-ink-faint">{count}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </section>

      <div className="bg-ivory pb-20 sm:pb-24 lg:pb-28">
        <div className="container-editorial">
          {courseCategories.map((category, categoryIndex) => {
            const categoryCourses = courses.filter(
              (course) => course.category === category.id,
            );

            return (
              <section
                key={category.id}
                id={category.id}
                className="reveal scroll-mt-32 border-t border-ink/15 pt-10 sm:pt-12"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div className="max-w-3xl">
                    <div className="flex items-center gap-4">
                      <span className="font-display text-[1.2rem] leading-none text-gold-deep">
                        {String(categoryIndex + 1).padStart(2, "0")}
                      </span>
                      <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
                      <p className="eyebrow">{copy.coursesPage.categoriesLabel}</p>
                    </div>
                    <h2 className="mt-3 font-display text-[2rem] leading-[1.06] text-ink sm:text-[2.5rem]">
                      {category.name[locale]}
                    </h2>
                    <p className="mt-2 max-w-2xl text-[0.98rem] leading-relaxed text-ink-soft">
                      {category.description[locale]}
                    </p>
                  </div>
                  <p className="micro-label shrink-0 text-ink-faint">
                    {categoryCourses.length} {copy.coursesPage.coursesLabel}
                  </p>
                </div>

                {categoryCourses.length > 0 ? (
                  <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {categoryCourses.map((course) => {
                      const globalIndex = courses.findIndex(
                        (item) => item.slug === course.slug,
                      );
                      return (
                        <CourseCard
                          key={course.slug}
                          course={course}
                          locale={locale}
                          number={String(globalIndex + 1).padStart(2, "0")}
                        />
                      );
                    })}
                  </div>
                ) : (
                  <p className="mt-8 border border-ink/15 bg-ivory-warm p-6 text-ink-soft">
                    {locale === "en"
                      ? "Courses for this department are being prepared."
                      : "اس شعبے کے کورسز تیاری کے مرحلے میں ہیں۔"}
                  </p>
                )}
              </section>
            );
          })}
        </div>
      </div>

      <section className="border-t border-ink/10 bg-forest py-16 text-ivory sm:py-20">
        <div className="container-editorial flex flex-col items-center gap-7 text-center">
          <SectionHeading
            label={copy.about.cta.label}
            title={
              locale === "en"
                ? "Not sure where to begin?"
                : "سمجھ نہیں آ رہا کہاں سے شروع کریں؟"
            }
            intro={
              locale === "en"
                ? "Write to us with what you would like to read, study or write. We will suggest a place to begin."
                : "ہمیں لکھیں کہ آپ کیا پڑھنا، سیکھنا یا لکھنا چاہتے ہیں۔ ہم آغاز کی جگہ تجویز کریں گے۔"
            }
            tone="light"
            align="center"
          />
          <ButtonLink href={paths.contact(locale)} variant="gold">
            {copy.common.contactAcademy}
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
