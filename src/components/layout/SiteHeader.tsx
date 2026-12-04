"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { ArrowRight, CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";
import {
  isActivePath,
  languagePath,
  paths,
} from "@/lib/paths";

interface SiteHeaderProps {
  locale: Locale;
}

export function SiteHeader({ locale }: SiteHeaderProps) {
  const pathname = usePathname();
  const copy = ui[locale];
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuPathname, setMenuPathname] = useState(pathname);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    if (open) setOpen(false);
  }

  const navItems = [
    { key: "home", href: paths.home(locale) },
    { key: "about", href: paths.about(locale) },
    { key: "courses", href: paths.courses(locale) },
    { key: "departments", href: paths.departments(locale) },
    { key: "journal", href: paths.journal(locale) },
    { key: "contact", href: paths.contact(locale) },
  ] as const;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const originalOverflow = document.body.style.overflow;
    const trigger = triggerRef.current;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !menuRef.current) return;

      const focusable = menuRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = originalOverflow;
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <div className="hidden border-b border-gold/20 bg-forest text-ivory md:block">
        <div className="container-editorial flex h-9 items-center justify-between gap-6">
          <p
            className={`flex items-center gap-2.5 text-parchment/65 ${
              locale === "ur"
                ? "font-urdu text-[0.88rem] leading-[1.8]"
                : "text-[0.56rem] uppercase tracking-[0.2em]"
            }`}
          >
            <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-gold" />
            {locale === "en" ? "An independent literary academy" : "ایک خودمختار ادبی اکادمی"}
          </p>
          <p
            lang="ur"
            dir="rtl"
            className="font-urdu text-[0.82rem] leading-none text-parchment/90"
          >
            {site.motto.ur}
          </p>
          <p
            className={
              locale === "ur"
                ? "font-urdu text-[0.88rem] leading-[1.8] text-parchment/65"
                : "text-[0.56rem] uppercase tracking-[0.2em] text-parchment/65"
            }
          >
            {site.tagline[locale]}
          </p>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 border-b bg-ivory/95 backdrop-blur-sm transition-shadow duration-300 ${
          scrolled
            ? "border-ink/15 shadow-[0_12px_35px_-25px_rgba(36,33,31,0.55)]"
            : "border-ink/10"
        }`}
      >
        <div className="container-editorial flex h-[4.6rem] items-center justify-between gap-5 lg:h-[5.35rem]">
          <Logo locale={locale} className="shrink-0" />

          <nav
            aria-label={locale === "en" ? "Primary navigation" : "بنیادی نیویگیشن"}
            className="hidden items-center gap-5 lg:flex xl:gap-8"
          >
            {navItems.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative whitespace-nowrap py-2 transition-colors duration-300 hover:text-burgundy ${
                    locale === "ur"
                      ? "font-urdu text-[0.92rem] leading-[1.8] xl:text-[0.98rem]"
                      : "text-[0.61rem] uppercase tracking-[0.17em] xl:text-[0.64rem] xl:tracking-[0.19em]"
                  } ${active ? "text-burgundy" : "text-ink-soft"}`}
                >
                  {copy.nav[item.key]}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 start-0 h-px bg-gold transition-all duration-300 group-hover:w-full ${
                      active ? "w-full" : "w-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            <div
              dir="ltr"
              role="group"
              className="hidden items-center gap-2 border-e border-ink/15 pe-4 sm:flex"
              aria-label={copy.common.language}
            >
              <Link
                href={languagePath(pathname, "en")}
                hrefLang="en"
                lang="en"
                className={`font-body text-[0.62rem] uppercase tracking-[0.18em] transition-colors ${
                  locale === "en"
                    ? "text-burgundy"
                    : "text-ink-faint hover:text-burgundy"
                }`}
              >
                EN
              </Link>
              <span aria-hidden="true" className="text-[0.55rem] text-gold">
                /
              </span>
              <Link
                href={languagePath(pathname, "ur")}
                hrefLang="ur"
                lang="ur"
                className={`font-urdu text-[0.95rem] leading-none transition-colors ${
                  locale === "ur"
                    ? "text-burgundy"
                    : "text-ink-faint hover:text-burgundy"
                }`}
              >
                اردو
              </Link>
            </div>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-haspopup="dialog"
              className="inline-flex h-11 w-11 items-center justify-center border border-ink/20 text-ink transition-colors hover:border-burgundy hover:text-burgundy lg:hidden"
            >
              <MenuIcon className="h-5 w-5" />
              <span className="sr-only">{copy.common.menu}</span>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label={copy.common.menu}
          className="menu-enter fixed inset-0 z-[80] overflow-y-auto overscroll-contain bg-ivory lg:hidden"
        >
          <div className="container-editorial flex h-[4.6rem] items-center justify-between border-b border-ink/10">
            <Logo locale={locale} />
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center border border-ink/20 text-ink transition-colors hover:border-burgundy hover:text-burgundy"
            >
              <CloseIcon className="h-5 w-5" />
              <span className="sr-only">{copy.common.close}</span>
            </button>
          </div>

          <div className="container-editorial py-8">
            <nav aria-label={locale === "en" ? "Mobile navigation" : "موبائل نیویگیشن"}>
              <ul className="border-t border-ink/10">
                {navItems.map((item, index) => {
                  const active = isActivePath(pathname, item.href);
                  return (
                    <li key={item.key} className="border-b border-ink/10">
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`group flex items-center justify-between gap-4 py-4 ${
                          active ? "text-burgundy" : "text-ink"
                        }`}
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="w-5 text-[0.6rem] tracking-[0.15em] text-gold-deep">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={
                              locale === "ur"
                                ? "font-urdu text-[1.65rem] leading-[1.9]"
                                : "font-display text-[1.75rem] leading-none"
                            }
                          >
                            {copy.nav[item.key]}
                          </span>
                        </span>
                        <ArrowRight className="h-4 w-4 text-gold-deep transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-b border-ink/10 pb-8">
              <div>
                <p className="eyebrow">{copy.common.language}</p>
                <div dir="ltr" className="mt-3 flex items-center gap-3">
                  <Link
                    href={languagePath(pathname, "en")}
                    hrefLang="en"
                    lang="en"
                    className={`font-body border px-4 py-2 text-[0.65rem] uppercase tracking-[0.18em] ${
                      locale === "en"
                        ? "border-burgundy bg-burgundy text-ivory"
                        : "border-ink/20 text-ink"
                    }`}
                  >
                    English
                  </Link>
                  <Link
                    href={languagePath(pathname, "ur")}
                    hrefLang="ur"
                    lang="ur"
                    className={`font-urdu border px-4 py-2 text-[0.95rem] leading-none ${
                      locale === "ur"
                        ? "border-burgundy bg-burgundy text-ivory"
                        : "border-ink/20 text-ink"
                    }`}
                  >
                    اردو
                  </Link>
                </div>
              </div>

              <div className="max-w-[16rem]">
                <p className="eyebrow">{copy.common.email}</p>
                {site.emailIsPlaceholder ? (
                  <div className="mt-2">
                    <span
                      dir="ltr"
                      className="block break-all font-body text-sm text-ink-soft"
                    >
                      {site.email}
                    </span>
                    <span className="micro-label mt-1 block text-ink-faint">
                      {copy.common.emailSoon}
                    </span>
                  </div>
                ) : (
                  <a
                    href={`mailto:${site.email}`}
                    dir="ltr"
                    className="mt-2 block break-all font-body text-sm text-ink-soft underline decoration-gold/60 underline-offset-4 hover:text-burgundy"
                  >
                    {site.email}
                  </a>
                )}
              </div>
            </div>

            <p
              lang="ur"
              dir="rtl"
              className="font-urdu mt-8 text-center text-lg leading-[2] text-burgundy"
            >
              {site.motto.ur}
            </p>
            <p
              className={`mt-2 text-center text-ink-faint ${
                locale === "ur"
                  ? "font-urdu text-[0.88rem] leading-[1.9]"
                  : "text-[0.6rem] uppercase tracking-[0.2em]"
              }`}
            >
              {site.tagline[locale]}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
