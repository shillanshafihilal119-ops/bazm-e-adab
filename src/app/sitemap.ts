import type { MetadataRoute } from "next";
import { courses } from "@/content/courses";
import { articles } from "@/content/journal";
import { site } from "@/content/site";
import { localizedPath } from "@/lib/paths";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "/",
    "/about",
    "/courses",
    "/departments",
    "/journal",
    "/contact",
    "/credits",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of ["en", "ur"] as const) {
    for (const path of staticPaths) {
      entries.push({
        url: `${site.url}${localizedPath(locale, path)}`,
        changeFrequency: "monthly",
        priority: path === "/" ? 1 : 0.7,
      });
    }

    for (const course of courses) {
      entries.push({
        url: `${site.url}${localizedPath(locale, `/courses/${course.slug}`)}`,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }

    for (const article of articles) {
      entries.push({
        url: `${site.url}${localizedPath(locale, `/journal/${article.slug}`)}`,
        changeFrequency: "yearly",
        priority: 0.5,
      });
    }
  }

  return entries;
}
