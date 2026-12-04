import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/content/types";
import { departments } from "@/content/departments";
import { getCourse } from "@/content/courses";
import { ui } from "@/content/ui";
import { paths } from "@/lib/paths";
import { getImageBlur } from "@/lib/images";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArrowUpRight } from "@/components/ui/Icons";

interface DepartmentsViewProps {
  locale: Locale;
}

export function DepartmentsView({ locale }: DepartmentsViewProps) {
  const copy = ui[locale];

  return (
    <>
      <PageHeader
        label={copy.departmentsPage.hero.label}
        title={copy.departmentsPage.hero.title}
        urduTitle={locale === "en" ? copy.departmentsPage.hero.urduTitle : undefined}
        intro={copy.departmentsPage.hero.intro}
        folio="03"
      />

      <div className="relative">
        <div className="sticky top-[4.6rem] z-30 border-y border-ink/10 bg-ivory/95 shadow-[0_14px_30px_-28px_rgba(36,33,31,0.6)] backdrop-blur-sm lg:top-[5.35rem]">
          <div className="container-editorial">
            <nav
              aria-label={copy.departmentsPage.hero.label}
              className="hide-scrollbar flex gap-2 overflow-x-auto py-3"
            >
              {departments.map((department) => (
                <a
                  key={department.id}
                  href={`#${department.id}`}
                  className="group inline-flex shrink-0 items-center gap-2.5 border border-ink/15 bg-ivory px-4 py-2.5 transition-colors hover:border-burgundy/50 hover:bg-ivory-warm"
                >
                  <span className="font-display text-[0.85rem] text-gold-deep">
                    {department.number}
                  </span>
                  <span
                    className={
                      locale === "ur"
                        ? "font-urdu text-[0.9rem] leading-[1.8] text-ink-soft group-hover:text-burgundy"
                        : "text-[0.6rem] uppercase tracking-[0.14em] text-ink-soft group-hover:text-burgundy"
                    }
                  >
                    {department.shortName[locale]}
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </div>

        {departments.map((department, index) => {
        const isEven = index % 2 === 0;
        const relatedCourses = department.courseSlugs
          .map((slug) => getCourse(slug))
          .filter((course) => course !== undefined);

        return (
          <section
            key={department.id}
            id={department.id}
            className={`scroll-mt-40 border-b border-ink/10 py-16 sm:py-20 ${
              isEven ? "bg-ivory" : "bg-parchment-light/35"
            }`}
          >
            <div className="container-editorial">
              <div className="reveal grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-16">
                <div className={`relative ${isEven ? "" : "lg:order-2"}`}>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-7 end-2 font-display text-[5.5rem] leading-none text-gold/20 sm:text-[7rem]"
                  >
                    {department.number}
                  </span>
                  <div className="relative aspect-[4/5] overflow-hidden bg-parchment-deep">
                    <Image
                      src={department.image}
                      alt={department.imageAlt[locale]}
                      fill
                      sizes="(min-width: 1024px) 40vw, 88vw"
                      quality={82}
                      placeholder="blur"
                      blurDataURL={getImageBlur(department.image)}
                      className="object-cover"
                      style={{ objectPosition: department.imagePosition ?? "50% 50%" }}
                    />
                  </div>
                  <p className="mt-3 text-[0.68rem] leading-relaxed text-ink-faint">
                    {department.imageAlt[locale]}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="font-display text-[1.5rem] leading-none text-gold-deep">
                      {department.number}
                    </span>
                    <span aria-hidden="true" className="h-px w-9 bg-gold/60" />
                    <p className="eyebrow">{copy.departmentsPage.inThisDepartment}</p>
                  </div>

                  <h2 className="display-section mt-4 text-ink">
                    {department.name[locale]}
                  </h2>
                  <p
                    lang={locale === "en" ? "ur" : "en"}
                    dir={locale === "en" ? "rtl" : "ltr"}
                    className={`mt-2 text-burgundy/80 ${
                      locale === "en"
                        ? "font-urdu text-[1.15rem] leading-[1.9]"
                        : "font-body text-[0.95rem] italic"
                    }`}
                  >
                    {department.name[locale === "en" ? "ur" : "en"]}
                  </p>

                  <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-ink-soft">
                    {department.longIntro[locale]}
                  </p>

                  <div className="mt-8 grid gap-8 sm:grid-cols-2">
                    <div>
                      <h3 className="micro-label text-ink-faint">
                        {copy.departmentsPage.areas}
                      </h3>
                      <ul className="mt-3">
                        {department.areas[locale].map((area, areaIndex) => (
                          <li
                            key={area}
                            className="flex items-baseline gap-3 border-t border-ink/10 py-2.5 text-[0.92rem] leading-relaxed text-ink-soft"
                          >
                            <span className="text-[0.6rem] tracking-[0.1em] text-gold-deep">
                              {String(areaIndex + 1).padStart(2, "0")}
                            </span>
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="micro-label text-ink-faint">
                        {copy.departmentsPage.topics}
                      </h3>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {department.topics[locale].map((topic) => (
                          <li
                            key={topic}
                            className="border border-ink/15 bg-ivory/70 px-3 py-1.5 text-[0.84rem] leading-relaxed text-ink-soft"
                          >
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {relatedCourses.length > 0 && (
                    <div className="mt-8 border-t border-ink/15 pt-5">
                      <h3 className="micro-label text-ink-faint">
                        {copy.departmentsPage.related}
                      </h3>
                      <ul className="mt-3">
                        {relatedCourses.map((course) => (
                          <li key={course.slug}>
                            <Link
                              href={paths.course(locale, course.slug)}
                              className="group flex items-center justify-between gap-4 border-b border-ink/10 py-3 text-[0.94rem] text-ink-soft transition-colors hover:text-burgundy"
                            >
                              <span className="flex items-center gap-3">
                                <span className="h-1 w-1 rotate-45 bg-gold" />
                                {course.title[locale]}
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-gold-deep transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        );
      })}
      </div>

      <section className="bg-forest py-16 text-ivory sm:py-20">
        <div className="container-editorial flex flex-col items-center gap-7 text-center">
          <SectionHeading
            label={copy.coursesPage.hero.label}
            title={
              locale === "en"
                ? "Find the course that meets you where you are."
                : "وہ کورس تلاش کریں جو آپ کے مقام سے شروع ہو۔"
            }
            intro={
              locale === "en"
                ? "Every department has its own way in. Browse the catalogue, or write to us and we will help you choose."
                : "ہر شعبے کا اپنا راستہ ہے۔ فہرست دیکھیں، یا ہمیں لکھیں اور ہم انتخاب میں مدد کریں گے۔"
            }
            tone="light"
            align="center"
          />
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            <ButtonLink href={paths.courses(locale)} variant="gold">
              {copy.common.exploreCourses}
            </ButtonLink>
            <ButtonLink href={paths.contact(locale)} variant="light">
              {copy.common.contactAcademy}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
