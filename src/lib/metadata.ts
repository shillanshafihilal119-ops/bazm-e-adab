import type { Metadata } from "next";
import { site } from "@/content/site";
import type { Locale } from "@/content/types";
import { localizedPath } from "@/lib/paths";

interface BuildMetadataArgs {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  noIndex?: boolean;
  image?: string;
}

export function buildMetadata({
  locale,
  path,
  title,
  description,
  noIndex = false,
  image = "/og.jpg",
}: BuildMetadataArgs): Metadata {
  const canonical = localizedPath(locale, path);
  const enPath = localizedPath("en", path);
  const urPath = localizedPath("ur", path);
  const ogLocale = locale === "ur" ? "ur_PK" : "en_GB";
  const alternateLocale = locale === "ur" ? "en_GB" : "ur_PK";

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: enPath,
        ur: urPath,
        "x-default": enPath,
      },
    },
    openGraph: {
      type: "website",
      title: `${title} · ${site.name}`,
      description,
      url: canonical,
      siteName: site.name,
      locale: ogLocale,
      alternateLocale: [alternateLocale],
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${site.name} — ${site.descriptor[locale]}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ${site.name}`,
      description,
      images: [image],
    },
    ...(noIndex
      ? { robots: { index: false, follow: true } }
      : { robots: { index: true, follow: true } }),
  };
}

export function rootMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name} — ${site.descriptor[locale]}`,
      template: `%s · ${site.name}`,
    },
    description: site.introduction[locale],
    applicationName: site.name,
    authors: [{ name: site.name }],
    creator: site.name,
    publisher: site.name,
    category: "Literature and education",
    alternates: {
      canonical: locale === "en" ? "/" : "/ur",
      languages: { en: "/", ur: "/ur", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: `${site.name} — ${site.descriptor[locale]}`,
      description: site.introduction[locale],
      locale: locale === "ur" ? "ur_PK" : "en_GB",
      images: [
        {
          url: "/og.jpg",
          width: 1200,
          height: 630,
          alt: `${site.name} — ${site.descriptor[locale]}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${site.name} — ${site.descriptor[locale]}`,
      description: site.introduction[locale],
      images: ["/og.jpg"],
    },
    robots: { index: true, follow: true },
  };
}
