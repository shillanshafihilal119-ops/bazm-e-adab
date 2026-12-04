import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Ornament } from "@/components/brand/Ornament";
import {
  ArrowUpRight,
  InstagramIcon,
  MailIcon,
  YouTubeIcon,
} from "@/components/ui/Icons";
import { departments } from "@/content/departments";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import { paths } from "@/lib/paths";

interface SiteFooterProps {
  locale: Locale;
}

export function SiteFooter({ locale }: SiteFooterProps) {
  const copy = ui[locale];
  const year = site.copyrightYear;
  const headingClass =
    locale === "ur"
      ? "font-urdu text-[0.98rem] leading-[1.9] text-gold-light"
      : "text-[0.62rem] uppercase tracking-[0.22em] text-gold-light";
  const microClass =
    locale === "ur"
      ? "font-urdu text-[0.82rem] leading-[1.8] text-parchment/40"
      : "text-[0.55rem] uppercase tracking-[0.12em] text-parchment/35";

  const navItems = [
    { label: copy.nav.home, href: paths.home(locale) },
    { label: copy.nav.about, href: paths.about(locale) },
    { label: copy.nav.courses, href: paths.courses(locale) },
    { label: copy.nav.departments, href: paths.departments(locale) },
    { label: copy.nav.journal, href: paths.journal(locale) },
    { label: copy.nav.contact, href: paths.contact(locale) },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-gold/25 bg-forest text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #D8C6A5 0, transparent 35%), radial-gradient(circle at 80% 80%, #B69A65 0, transparent 30%)",
        }}
      />

      <div className="container-editorial relative py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.7fr)_minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-10">
          <div>
            <Logo locale={locale} tone="light" size="footer" />
            <p
              className={
                locale === "ur"
                  ? "font-urdu mt-7 max-w-sm text-[1.35rem] leading-[2] text-parchment sm:text-[1.5rem]"
                  : "mt-7 max-w-sm font-display text-[1.55rem] leading-[1.2] text-parchment sm:text-[1.8rem]"
              }
            >
              {site.tagline[locale]}
            </p>
            <p
              lang="ur"
              dir="rtl"
              className="font-urdu mt-4 max-w-md text-[1.02rem] leading-[2.15] text-parchment/70"
            >
              {site.motto.ur}
            </p>
            <Ornament tone="light" className="mt-8 justify-start" />
            <p
              className={
                locale === "ur"
                  ? "font-urdu mt-6 max-w-xs text-[0.8rem] leading-[1.9] text-parchment/35"
                  : "mt-6 max-w-xs text-[0.66rem] leading-relaxed text-parchment/35"
              }
            >
              {copy.footer.colophon}
            </p>
          </div>

          <div>
            <h2 className={headingClass}>
              {copy.footer.explore}
            </h2>
            <ul className="mt-5 space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-parchment/80 transition-colors hover:text-ivory ${
                      locale === "ur"
                        ? "font-urdu text-[0.98rem] leading-[1.9]"
                        : "text-[0.95rem]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={headingClass}>
              {copy.footer.departments}
            </h2>
            <ul className="mt-5 space-y-3">
              {departments.map((department) => (
                <li key={department.id}>
                  <Link
                    href={`${paths.departments(locale)}#${department.id}`}
                    className="group flex items-baseline gap-2 text-[0.95rem] text-parchment/80 transition-colors hover:text-ivory"
                  >
                    <span className="text-[0.55rem] tracking-[0.12em] text-gold/60">
                      {department.number}
                    </span>
                    <span
                      className={
                        locale === "ur"
                          ? "font-urdu text-[0.98rem] leading-[1.9]"
                          : undefined
                      }
                    >
                      {department.name[locale]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={headingClass}>
              {copy.footer.contact}
            </h2>
            <div className="mt-5 space-y-4">
              {site.emailIsPlaceholder ? (
                <div className="flex items-start gap-3 text-[0.95rem] text-parchment/60">
                  <MailIcon className="mt-1 h-4 w-4 shrink-0 text-gold/50" />
                  <span>
                    <span dir="ltr" className="block break-all font-body">
                      {site.email}
                    </span>
                    <span className={`mt-1 block ${microClass}`}>
                      {copy.common.emailSoon}
                    </span>
                  </span>
                </div>
              ) : (
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-start gap-3 text-[0.95rem] text-parchment/80 transition-colors hover:text-ivory"
                >
                  <MailIcon className="mt-1 h-4 w-4 shrink-0 text-gold/70" />
                  <span className="break-all">{site.email}</span>
                </a>
              )}
              <p
                className={
                  locale === "ur"
                    ? "font-urdu text-[0.9rem] leading-[1.9] text-parchment/55"
                    : "text-[0.9rem] leading-relaxed text-parchment/55"
                }
              >
                {copy.common.address}: {site.address[locale]}
              </p>
            </div>

            <h2 className={`mt-8 ${headingClass}`}>
              {copy.footer.social}
            </h2>
            <ul className="mt-4 space-y-3">
              {site.socials.map((social) => {
                const icon =
                  social.label === "YouTube" ? (
                    <YouTubeIcon className="h-4 w-4" />
                  ) : (
                    <InstagramIcon className="h-4 w-4" />
                  );

                return (
                  <li key={social.label}>
                    {social.href ? (
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group inline-flex items-center gap-3 text-[0.92rem] text-parchment/80 transition-colors hover:text-ivory"
                      >
                        <span className="text-gold/70">{icon}</span>
                        <span lang="en" className="font-body">
                          {social.label}
                        </span>
                        <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-3 text-[0.92rem] text-parchment/45">
                        <span className="text-gold/50">{icon}</span>
                        <span lang="en" className="font-body">
                          {social.label}
                        </span>
                        <span className={microClass}>
                          {copy.common.socialSoon}
                        </span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
            <p
              className={
                locale === "ur"
                  ? "font-urdu mt-3 max-w-[16rem] text-[0.85rem] leading-[1.9] text-parchment/35"
                  : "mt-3 max-w-[15rem] text-[0.72rem] leading-relaxed text-parchment/35"
              }
            >
              {copy.footer.socialNote}
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-parchment/15 pt-6">
          <div
            className={`flex flex-col gap-4 text-parchment/50 sm:flex-row sm:items-center sm:justify-between ${
              locale === "ur"
                ? "font-urdu text-[0.82rem] leading-[1.9]"
                : "text-[0.68rem]"
            }`}
          >
            <p>
              © {year}{" "}
              <span lang="en" className="font-body">
                {site.name}
              </span>{" "}
              — <span className="font-urdu">{site.nameUr}</span>.{" "}
              {copy.footer.copyright}
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span>{copy.footer.independent}</span>
              <Link
                href={paths.credits(locale)}
                className="transition-colors hover:text-parchment"
              >
                {copy.footer.credits}
              </Link>
              <a
                href="#top"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-parchment"
              >
                {copy.common.backToTop}
                <ArrowUpRight className="h-3 w-3 rotate-[-45deg]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
