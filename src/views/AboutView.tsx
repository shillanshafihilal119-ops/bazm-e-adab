import Image from "next/image";
import type { Locale } from "@/content/types";
import { ui } from "@/content/ui";
import { paths } from "@/lib/paths";
import { getImageBlur } from "@/lib/images";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Ornament } from "@/components/brand/Ornament";

interface AboutViewProps {
  locale: Locale;
}

const numerals = ["I", "II", "III", "IV"];

export function AboutView({ locale }: AboutViewProps) {
  const copy = ui[locale];

  const admontCaption =
    locale === "en"
      ? "The Admont Abbey Library, Austria. Photograph by Jorge Royan, CC BY-SA 3.0."
      : "ایڈمونٹ ایبی لائبریری، آسٹریا۔ تصویر: جارج روئین، CC BY-SA 3.0۔";

  const talbotCaption =
    locale === "en"
      ? "William Henry Fox Talbot, A Scene in a Library. The Metropolitan Museum of Art, public domain."
      : "ولیم ہنری فاکس ٹالبوٹ، لائبریری کا ایک منظر۔ میٹروپولیٹن میوزیم آف آرٹ، عوامی ملکیت۔";

  const pullQuote =
    locale === "en"
      ? "Criticism is an act of care rather than display."
      : "تنقید نمائش کے بجائے توجہ کا عمل ہے۔";

  return (
    <>
      <PageHeader
        label={copy.about.hero.label}
        title={copy.about.hero.title}
        urduTitle={locale === "en" ? copy.about.hero.urduTitle : undefined}
        intro={copy.about.hero.intro}
        folio="01"
      />

      <section className="bg-ivory py-20 sm:py-24 lg:py-28">
        <div className="container-editorial grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-20">
          <div className="reveal">
            <SectionHeading
              label={copy.about.vision.label}
              title={copy.about.vision.title}
              urduTitle={locale === "en" ? copy.about.vision.urduTitle : undefined}
            />

            <p className="mt-8 font-display text-[1.45rem] leading-[1.4] text-burgundy sm:text-[1.7rem]">
              {copy.about.vision.body1}
            </p>
            <p className="mt-6 text-[1rem] leading-relaxed text-ink-soft">
              {copy.about.vision.body2}
            </p>

            <blockquote className="mt-10 border-s-2 border-gold ps-6">
              <p className="font-display text-[1.5rem] italic leading-[1.35] text-ink sm:text-[1.8rem]">
                “{pullQuote}”
              </p>
              <footer className="micro-label mt-3 text-ink-faint">
                {locale === "en" ? "A principle of the academy" : "اکادمی کا ایک اصول"}
              </footer>
            </blockquote>
          </div>

          <div className="reveal relative mx-auto w-full max-w-xl lg:mx-0">
            <div
              aria-hidden="true"
              className="absolute -inset-3 border border-gold/35"
            />
            <div className="relative aspect-[4/5] overflow-hidden bg-parchment-deep">
              <Image
                src="/images/library-admont.webp"
                alt={
                  locale === "en"
                    ? "The Admont Abbey Library: a long baroque hall with white columns, gilded ornament and rows of books."
                    : "ایڈمونٹ ایبی لائبریری: سفید ستونوں، سنہری آرائش اور کتابوں کی قطاروں والا ایک طویل باروک ہال۔"
                }
                fill
                sizes="(min-width: 1024px) 38vw, 88vw"
                quality={84}
                placeholder="blur"
                blurDataURL={getImageBlur("/images/library-admont.webp")}
                className="object-cover object-[50%_28%]"
              />
            </div>
            <p className="mt-4 text-[0.7rem] leading-relaxed text-ink-faint">
              {admontCaption}
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-parchment-light/55 py-20 sm:py-24">
        <div className="container-editorial">
          <div className="reveal">
            <SectionHeading
              label={copy.about.principles.label}
              title={copy.about.principles.title}
              align="center"
            />
          </div>

          <div className="reveal mt-12 grid gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {copy.about.principles.items.map((item, index) => (
              <div key={item.title} className="border-t border-ink/15 pt-6">
                <span className="font-display text-[1.35rem] leading-none text-gold-deep">
                  {numerals[index]}
                </span>
                <h3 className="mt-4 font-display text-[1.5rem] leading-[1.12] text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-forest py-20 text-ivory sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 20%, #D8C6A5 0, transparent 32%), radial-gradient(circle at 85% 80%, #B69A65 0, transparent 30%)",
          }}
        />
        <div className="container-editorial relative grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-20">
          <div className="reveal">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 border border-gold/30"
              />
              <div className="relative aspect-[4/3] overflow-hidden bg-forest-deep">
                <Image
                  src="/images/journal-library.webp"
                  alt={
                    locale === "en"
                      ? "A nineteenth-century photograph of a library interior, with shelves of books and a ladder."
                      : "انیسویں صدی کی ایک تصویر جس میں لائبریری کا اندرونی منظر، کتابوں کی الماریاں اور سیڑھی ہے۔"
                  }
                  fill
                  sizes="(min-width: 1024px) 40vw, 88vw"
                  quality={82}
                  placeholder="blur"
                  blurDataURL={getImageBlur("/images/journal-library.webp")}
                  className="object-cover"
                />
              </div>
            </div>
            <p className="mt-4 text-[0.7rem] leading-relaxed text-parchment/45">
              {talbotCaption}
            </p>
          </div>

          <div className="reveal">
            <SectionHeading
              label={copy.about.approach.label}
              title={copy.about.approach.title}
              urduTitle={locale === "en" ? copy.about.approach.urduTitle : undefined}
              tone="light"
            />

            <div className="mt-8 divide-y divide-parchment/15 border-y border-parchment/15">
              {copy.about.approach.items.map((item, index) => (
                <div
                  key={item.title}
                  className="grid grid-cols-[auto_1fr] gap-5 py-5"
                >
                  <span className="font-display text-[1.1rem] leading-none text-gold-light">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.4rem] leading-[1.12] text-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-parchment/70">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-24">
        <div className="container-editorial grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="reveal">
            <SectionHeading
              label={copy.about.now.label}
              title={copy.about.now.title}
            />
          </div>

          <div className="reveal">
            <p className="text-[1.05rem] leading-relaxed text-ink-soft">
              {copy.about.now.body}
            </p>

            <ul className="mt-8 border-t border-ink/15">
              {copy.about.now.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-4 border-b border-ink/10 py-4"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 border border-gold-deep"
                  />
                  <span className="text-[0.98rem] leading-relaxed text-ink-soft">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-8 border border-burgundy/25 bg-burgundy/[0.035] p-5 text-[0.88rem] leading-relaxed text-burgundy">
              {copy.about.now.note}
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-burgundy py-20 text-ivory sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 50%, #D8C6A5 0, transparent 45%)",
          }}
        />
        <div className="reveal container-narrow relative text-center">
          <p className="eyebrow-light">{copy.about.cta.label}</p>
          <h2 className="display-section mt-4 text-ivory">
            {copy.about.cta.title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1rem] leading-relaxed text-parchment/80">
            {copy.about.cta.body}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
            <ButtonLink href={paths.contact(locale)} variant="gold">
              {copy.about.cta.cta}
            </ButtonLink>
            <ButtonLink href={paths.courses(locale)} variant="light">
              {copy.about.cta.secondary}
            </ButtonLink>
          </div>
          <Ornament tone="light" className="mt-10" />
        </div>
      </section>
    </>
  );
}
