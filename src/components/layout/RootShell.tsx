import { Cormorant_Garamond, EB_Garamond, Noto_Nastaliq_Urdu } from "next/font/google";
import type { ReactNode } from "react";
import { PageTransition } from "@/components/layout/PageTransition";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
});

const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-urdu",
  display: "swap",
  preload: false,
});

interface RootShellProps {
  locale: Locale;
  children: ReactNode;
}

export function RootShell({ locale, children }: RootShellProps) {
  const copy = ui[locale];

  return (
    <html
      lang={locale}
      dir={locale === "ur" ? "rtl" : "ltr"}
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${ebGaramond.variable} ${nastaliq.variable}`}
    >
      <body id="top" className="min-h-screen bg-ivory font-body text-ink antialiased">
        <a href="#main-content" className="skip-link">
          {copy.common.skip}
        </a>
        <SiteHeader locale={locale} />
        <main id="main-content" tabIndex={-1}>
          <PageTransition>{children}</PageTransition>
        </main>
        <SiteFooter locale={locale} />
        <OrganizationJsonLd locale={locale} />
      </body>
    </html>
  );
}
