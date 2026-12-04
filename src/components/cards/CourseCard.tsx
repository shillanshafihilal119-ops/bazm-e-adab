import Link from "next/link";
import { getCategory } from "@/content/courses";
import type { Course, Locale } from "@/content/types";
import { paths } from "@/lib/paths";
import { ArrowUpRight } from "@/components/ui/Icons";
import { StatusBadge } from "@/components/ui/StatusBadge";

interface CourseCardProps {
  course: Course;
  locale: Locale;
  number?: string;
  className?: string;
}

export function CourseCard({
  course,
  locale,
  number,
  className = "",
}: CourseCardProps) {
  const category = getCategory(course.category);
  const otherLocale: Locale = locale === "en" ? "ur" : "en";

  return (
    <Link
      href={paths.course(locale, course.slug)}
      className={`group relative flex h-full flex-col border border-ink/12 bg-ivory p-6 transition-colors duration-500 ease-literary hover:border-gold/70 hover:bg-ivory-warm sm:p-7 ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 ease-literary group-hover:scale-x-100"
      />

      <div className="flex items-start justify-between gap-4">
        <span className="eyebrow pt-0.5">
          {category?.name[locale] ?? course.category}
        </span>
        {number && (
          <span
            aria-hidden="true"
            className="font-display text-2xl leading-none text-gold/50 transition-colors duration-500 group-hover:text-gold"
          >
            {number}
          </span>
        )}
      </div>

      <h3 className="mt-5 font-display text-[1.55rem] leading-[1.12] text-ink transition-colors duration-300 group-hover:text-burgundy sm:text-[1.7rem]">
        {course.title[locale]}
      </h3>

      <p
        lang={otherLocale}
        dir={otherLocale === "ur" ? "rtl" : "ltr"}
        className={`mt-2 text-burgundy/75 ${
          otherLocale === "ur"
            ? "font-urdu text-[1.02rem] leading-[1.9]"
            : "font-body text-[0.9rem] italic leading-relaxed"
        }`}
      >
        {course.title[otherLocale]}
      </p>

      <div className="mt-4 flex-1">
        <p className="text-[0.96rem] leading-relaxed text-ink-soft">
          {course.tagline[locale]}
        </p>
      </div>

      <div className="mt-7 flex items-end justify-between gap-4 border-t border-ink/10 pt-5">
        <StatusBadge status={course.status} locale={locale} />
        <span
          className={`inline-flex items-center gap-2 text-burgundy/70 transition-colors group-hover:text-burgundy ${
            locale === "ur"
              ? "font-urdu text-[0.85rem] leading-[1.8]"
              : "text-[0.6rem] uppercase tracking-[0.16em]"
          }`}
        >
          {locale === "en" ? "View course" : "کورس دیکھیں"}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
