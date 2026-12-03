import type { Locale } from "@/content/types";

export function localizedPath(locale: Locale, path: string): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return locale === "ur" ? `/ur${clean}` : clean || "/";
}

export const paths = {
  home: (locale: Locale) => localizedPath(locale, "/"),
  about: (locale: Locale) => localizedPath(locale, "/about"),
  courses: (locale: Locale) => localizedPath(locale, "/courses"),
  course: (locale: Locale, slug: string) =>
    localizedPath(locale, `/courses/${slug}`),
  departments: (locale: Locale) => localizedPath(locale, "/departments"),
  department: (locale: Locale, id: string) =>
    localizedPath(locale, `/departments#${id}`),
  journal: (locale: Locale) => localizedPath(locale, "/journal"),
  article: (locale: Locale, slug: string) =>
    localizedPath(locale, `/journal/${slug}`),
  contact: (locale: Locale) => localizedPath(locale, "/contact"),
  credits: (locale: Locale) => localizedPath(locale, "/credits"),
};

export function languagePath(pathname: string, target: Locale): string {
  const withoutLocale = pathname.replace(/^\/ur(?=\/|$)/, "") || "/";
  return localizedPath(target, withoutLocale);
}

export function stripLocale(pathname: string): string {
  return pathname.replace(/^\/ur(?=\/|$)/, "") || "/";
}

export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/" || href === "/ur") {
    return pathname === href;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}
