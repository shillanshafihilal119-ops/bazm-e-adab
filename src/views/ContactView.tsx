import type { Locale } from "@/content/types";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactFormSection } from "@/components/forms/ContactFormSection";
import { Ornament } from "@/components/brand/Ornament";
import {
  ArrowUpRight,
  InstagramIcon,
  MailIcon,
  YouTubeIcon,
} from "@/components/ui/Icons";

interface ContactViewProps {
  locale: Locale;
}

export function ContactView({ locale }: ContactViewProps) {
  const copy = ui[locale];

  return (
    <>
      <PageHeader
        label={copy.contactPage.hero.label}
        title={copy.contactPage.hero.title}
        urduTitle={locale === "en" ? copy.contactPage.hero.urduTitle : undefined}
        intro={copy.contactPage.hero.intro}
        folio="05"
      />

      <section className="bg-ivory py-16 sm:py-20 lg:py-24">
        <div className="container-editorial grid gap-12 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-start lg:gap-16">
          <div className="reveal">
            <div className="border-s-2 border-gold ps-5">
              <p className="eyebrow">{copy.contactPage.email.label}</p>
              <h2 className="mt-3 font-display text-[1.9rem] leading-[1.08] text-ink sm:text-[2.2rem]">
                {copy.contactPage.email.title}
              </h2>
              <p className="mt-3 max-w-md text-[0.96rem] leading-relaxed text-ink-soft">
                {copy.contactPage.email.body}
              </p>

              <div className="mt-6 flex items-start gap-3">
                <MailIcon className="mt-1 h-4 w-4 shrink-0 text-gold-deep" />
                {site.emailIsPlaceholder ? (
                  <span
                    dir="ltr"
                    className="break-all font-body text-[1rem] text-burgundy"
                  >
                    {site.email}
                  </span>
                ) : (
                  <a
                    href={`mailto:${site.email}`}
                    dir="ltr"
                    className="break-all font-body text-[1rem] text-burgundy underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold-deep"
                  >
                    {site.email}
                  </a>
                )}
              </div>

              {site.emailIsPlaceholder && (
                <p className="mt-4 border border-burgundy/25 bg-burgundy/[0.035] p-4 text-[0.8rem] leading-relaxed text-burgundy">
                  {copy.contactPage.email.placeholderNote}
                </p>
              )}
            </div>

            <div className="mt-10 border-t border-ink/15 pt-7">
              <p className="eyebrow">{copy.contactPage.details.label}</p>
              <dl className="mt-4 space-y-5">
                <div>
                  <dt className="micro-label text-ink-faint">
                    {copy.contactPage.details.addressLabel}
                  </dt>
                  <dd className="mt-1 text-[0.95rem] text-ink-soft">
                    {site.address[locale]}
                  </dd>
                </div>
                <div>
                  <dt className="micro-label text-ink-faint">
                    {copy.contactPage.details.socialLabel}
                  </dt>
                  <dd className="mt-2 space-y-2.5">
                    {site.socials.map((social) => {
                      const icon =
                        social.label === "YouTube" ? (
                          <YouTubeIcon className="h-4 w-4" />
                        ) : (
                          <InstagramIcon className="h-4 w-4" />
                        );

                      return social.href ? (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="group flex items-center gap-3 text-[0.95rem] text-ink-soft transition-colors hover:text-burgundy"
                        >
                          <span className="text-gold-deep">{icon}</span>
                          <span lang="en" className="font-body">
                            {social.label}
                          </span>
                          <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                      ) : (
                        <span
                          key={social.label}
                          className="flex flex-wrap items-center gap-2 text-[0.9rem] text-ink-faint"
                        >
                          <span className="text-gold/80">{icon}</span>
                          <span lang="en" className="font-body">
                            {social.label}
                          </span>
                          <span className="micro-label text-ink-faint/70">
                            {copy.common.socialSoon}
                          </span>
                        </span>
                      );
                    })}
                  </dd>
                  <p className="mt-3 max-w-xs text-[0.76rem] leading-relaxed text-ink-faint">
                    {copy.contactPage.details.socialNote}
                  </p>
                </div>
              </dl>

              <p className="mt-7 border-t border-ink/10 pt-4 text-[0.8rem] leading-relaxed text-ink-faint">
                {copy.contactPage.details.responseNote}
              </p>
            </div>

            <Ornament tone="gold" className="mt-10 justify-start" />
          </div>

          <div className="reveal">
            <ContactFormSection locale={locale} />
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-parchment-light/40 py-14">
        <div className="reveal container-editorial text-center">
          <p
            lang="ur"
            dir="rtl"
            className="font-urdu text-[1.2rem] leading-[2] text-burgundy sm:text-[1.35rem]"
          >
            {site.motto.ur}
          </p>
          <p className="mx-auto mt-2 max-w-xl text-[0.88rem] italic leading-relaxed text-ink-soft">
            {site.motto.en}
          </p>
        </div>
      </section>
    </>
  );
}
