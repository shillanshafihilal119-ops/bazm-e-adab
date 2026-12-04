import type { Locale } from "@/content/types";
import { ui } from "@/content/ui";
import { paths } from "@/lib/paths";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Ornament } from "@/components/brand/Ornament";

interface CreditsViewProps {
  locale: Locale;
}

export function CreditsView({ locale }: CreditsViewProps) {
  const copy = ui[locale];

  return (
    <>
      <PageHeader
        label={copy.credits.label}
        title={copy.credits.title}
        intro={copy.credits.intro}
        folio="06"
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="reveal container-editorial grid gap-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
          <div>
            <p className="eyebrow">{copy.credits.label}</p>
            <h2 className="mt-4 font-display text-[2rem] leading-tight text-ink sm:text-[2.5rem]">
              {locale === "en" ? "Works reproduced" : "استعمال شدہ فن پارے"}
            </h2>
            <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-ink-soft">
              {locale === "en"
                ? "The academy is grateful to the institutions and photographers whose work appears on this site."
                : "اکادمی ان اداروں اور فوٹوگرافروں کی شکر گزار ہے جن کا کام اس ویب سائٹ پر نظر آتا ہے۔"}
            </p>
            <Ornament tone="gold" className="mt-8 justify-start" />
          </div>

          <ol className="divide-y divide-ink/10 border-y border-ink/15">
            {copy.credits.images.map((credit, index) => (
              <li
                key={credit}
                className="grid grid-cols-[auto_1fr] gap-5 py-4"
              >
                <span className="font-display text-[0.95rem] leading-none text-gold-deep">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-[0.94rem] leading-relaxed text-ink-soft">
                  {credit}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-parchment-light/40 py-14 sm:py-16">
        <div className="reveal container-editorial grid gap-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20">
          <h2 className="font-display text-[1.9rem] leading-tight text-ink sm:text-[2.3rem]">
            {copy.credits.type.title}
          </h2>
          <div>
            <p className="text-[0.98rem] leading-relaxed text-ink-soft">
              {copy.credits.type.body}
            </p>

            <div className="mt-7 border-y border-ink/10">
              <p className="micro-label pt-4 text-ink-faint">
                {copy.credits.type.specimenLabel}
              </p>
              <div className="grid grid-cols-3 divide-x divide-ink/10">
                <div className="px-3 py-5 text-center first:ps-0">
                  <p
                    lang="en"
                    dir="ltr"
                    className="text-[2.4rem] leading-none text-ink"
                    style={{ fontFamily: "var(--font-display), Georgia, serif" }}
                  >
                    Aa
                  </p>
                  <p
                    lang="en"
                    className="micro-label mt-3 text-ink-faint"
                    style={{ fontFamily: "var(--font-body), Georgia, serif" }}
                  >
                    Cormorant
                  </p>
                </div>
                <div className="px-3 py-5 text-center">
                  <p
                    lang="en"
                    dir="ltr"
                    className="text-[2rem] leading-none text-ink"
                    style={{ fontFamily: "var(--font-body), Georgia, serif" }}
                  >
                    Aa
                  </p>
                  <p
                    lang="en"
                    className="micro-label mt-3 text-ink-faint"
                    style={{ fontFamily: "var(--font-body), Georgia, serif" }}
                  >
                    EB Garamond
                  </p>
                </div>
                <div className="px-3 py-5 text-center">
                  <p className="font-urdu text-[2rem] leading-[1.9] text-burgundy">
                    اب
                  </p>
                  <p
                    lang="en"
                    className="micro-label mt-3 text-ink-faint"
                    style={{ fontFamily: "var(--font-body), Georgia, serif" }}
                  >
                    Nastaliq
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-6 border border-ink/15 bg-ivory/70 p-5 text-[0.86rem] leading-relaxed text-burgundy">
              {copy.credits.note}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-14">
        <div className="container-editorial flex flex-wrap items-center justify-between gap-6">
          <p className="micro-label text-ink-faint">
            {locale === "en"
              ? "Credits are retained in good faith. Please report any omission."
              : "حوالے نیک نیتی سے درج ہیں۔ کسی کوتاہی کی اطلاع دیں۔"}
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={paths.contact(locale)} variant="outline">
              {copy.common.contactAcademy}
            </ButtonLink>
            <ButtonLink href={paths.home(locale)} variant="primary">
              {copy.common.backHome}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
