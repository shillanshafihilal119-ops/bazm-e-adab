import { site } from "@/content/site";
import type { Locale } from "@/content/types";

interface JsonLdProps {
  locale: Locale;
}

export function OrganizationJsonLd({ locale }: JsonLdProps) {
  const sameAs = site.socials
    .map((social) => social.href)
    .filter((href): href is string => Boolean(href));

  const organization = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    alternateName: site.nameUr,
    url: site.url,
    description: site.introduction[locale],
    knowsLanguage: ["ur", "en"],
    ...(site.emailIsPlaceholder ? {} : { email: site.email }),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    alternateName: site.nameUr,
    inLanguage: ["en", "ur"],
    publisher: { "@id": `${site.url}/#organization` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
