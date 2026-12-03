import Image from "next/image";
import Link from "next/link";
import type { Department, Locale } from "@/content/types";
import { getImageBlur } from "@/lib/images";
import { paths } from "@/lib/paths";
import { ArrowUpRight } from "@/components/ui/Icons";

interface DepartmentCardProps {
  department: Department;
  locale: Locale;
  tone?: "dark" | "light";
}

export function DepartmentCard({
  department,
  locale,
  tone = "light",
}: DepartmentCardProps) {
  const isDark = tone === "dark";

  return (
    <Link
      href={`${paths.departments(locale)}#${department.id}`}
      className="group flex h-full flex-col"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-parchment-deep">
        <Image
          src={department.image}
          alt={department.imageAlt[locale]}
          fill
          sizes="(min-width: 1280px) 19vw, (min-width: 768px) 42vw, 88vw"
          placeholder="blur"
          blurDataURL={getImageBlur(department.image)}
          className="object-cover transition-transform duration-[900ms] ease-literary group-hover:scale-[1.045]"
          style={{ objectPosition: department.imagePosition ?? "50% 50%" }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest/95 via-forest/25 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <div className="flex items-center gap-3">
            <span className="font-display text-[0.95rem] text-gold-light">
              {department.number}
            </span>
            <span aria-hidden="true" className="h-px w-6 bg-gold/60" />
          </div>
          <h3 className="mt-2 font-display text-[1.45rem] leading-[1.05] text-ivory">
            {department.name[locale]}
          </h3>
          <p
            lang={locale === "en" ? "ur" : "en"}
            dir={locale === "en" ? "rtl" : "ltr"}
            className={`mt-1.5 text-parchment/80 ${
              locale === "en"
                ? "font-urdu text-[1rem] leading-[1.9]"
                : "font-body text-[0.82rem] italic"
            }`}
          >
            {department.name[locale === "en" ? "ur" : "en"]}
          </p>
        </div>
        <span className="absolute end-4 top-4 flex h-9 w-9 items-center justify-center border border-ivory/25 text-ivory opacity-0 transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <p
          className={`text-[0.94rem] leading-relaxed ${
            isDark ? "text-parchment/70" : "text-ink-soft"
          }`}
        >
          {department.intro[locale]}
        </p>
        <span
          className={`mt-4 inline-flex items-center gap-2 transition-colors ${
            locale === "ur"
              ? "font-urdu text-[0.85rem] leading-[1.8]"
              : "text-[0.6rem] uppercase tracking-[0.18em]"
          } ${
            isDark
              ? "text-gold-light group-hover:text-ivory"
              : "text-burgundy group-hover:text-gold-deep"
          }`}
        >
          {locale === "en" ? "Enter the department" : "شعبے میں داخل ہوں"}
          <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
