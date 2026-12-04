/* eslint-disable @next/next/no-html-link-for-pages -- This standalone document sits outside the locale layouts and uses full-page navigation. */
import { Cormorant_Garamond, EB_Garamond, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body",
  display: "swap",
});

const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "500"],
  variable: "--font-urdu",
  display: "swap",
  preload: false,
});

export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      dir="ltr"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${ebGaramond.variable} ${nastaliq.variable}`}
    >
      <head>
        <title>Page not found · Bazm-e-Adab</title>
        <meta
          name="description"
          content="The page you are looking for may have moved, or may not exist yet."
        />
      </head>
      <body className="min-h-screen bg-ivory font-body text-ink antialiased">
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <span className="font-display text-[32vw] leading-none text-burgundy/[0.045]">
              404
            </span>
          </div>

          <div className="relative max-w-2xl text-center">
            <div className="mb-10 flex flex-col items-center gap-1.5">
              <span className="font-display text-[1.35rem] uppercase leading-none tracking-[0.16em] text-ink">
                Bazm-e-Adab
              </span>
              <span className="font-urdu text-lg leading-[1.8] text-burgundy">
                بزمِ ادب
              </span>
            </div>
            <p className="eyebrow">404 · Page not found</p>
            <h1 className="display-section mt-4 text-ink">
              This page has wandered off the shelf.
            </h1>
            <p
              lang="ur"
              dir="rtl"
              className="font-urdu mt-3 text-[1.25rem] leading-[2] text-burgundy"
            >
              یہ صفحہ شیلف سے کھو گیا ہے۔
            </p>
            <p className="mt-5 text-[1rem] leading-relaxed text-ink-soft">
              The page you are looking for may have moved, or may not exist yet.
            </p>
            <p
              lang="ur"
              dir="rtl"
              className="font-urdu mt-2 text-[1rem] leading-[2] text-ink-soft"
            >
              آپ جس صفحے کی تلاش میں ہیں وہ منتقل ہو گیا ہے، یا ابھی موجود نہیں۔
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="/" className="btn btn-primary">
                Return to the academy
              </a>
              <a
                href="/ur"
                lang="ur"
                dir="rtl"
                className="btn btn-outline font-urdu"
              >
                اردو سرِ ورق
              </a>
            </div>

            <nav
              aria-label="Places to continue"
              className="mx-auto mt-10 max-w-lg border-t border-ink/10 pt-6"
            >
              <p className="micro-label text-ink-faint">
                You might be looking for
              </p>
              <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                {[
                  { label: "Courses", href: "/courses" },
                  { label: "The Literary Journal", href: "/journal" },
                  { label: "Contact", href: "/contact" },
                ].map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="group inline-flex items-center gap-1.5 text-[0.95rem] text-ink-soft transition-colors hover:text-burgundy"
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className="text-[0.72rem] text-gold-deep transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      >
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </main>
      </body>
    </html>
  );
}
