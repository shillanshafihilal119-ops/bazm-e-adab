"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { Locale } from "@/content/types";
import { ui } from "@/content/ui";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

interface ContactFormSectionProps {
  locale: Locale;
}

type Mode = "course" | "general";

export function ContactFormSection({ locale }: ContactFormSectionProps) {
  const copy = ui[locale];
  const [mode, setMode] = useState<Mode>("course");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const tabs: { id: Mode; label: string }[] = [
    { id: "course", label: copy.contactPage.forms.courseTitle },
    { id: "general", label: copy.contactPage.forms.generalTitle },
  ];

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const isRtl = locale === "ur";
    let next: number | null = null;

    if (event.key === "ArrowRight") next = isRtl ? index - 1 : index + 1;
    if (event.key === "ArrowLeft") next = isRtl ? index + 1 : index - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    if (next === null) return;

    event.preventDefault();
    const wrapped = (next + tabs.length) % tabs.length;
    setMode(tabs[wrapped].id);
    tabRefs.current[wrapped]?.focus();
  }

  return (
    <div className="border border-ink/15 bg-ivory-warm p-6 sm:p-8 lg:p-10">
      <div
        role="tablist"
        aria-label={locale === "en" ? "Choose a message type" : "پیغام کی قسم منتخب کریں"}
        className="flex flex-wrap gap-2 border-b border-ink/10 pb-4"
      >
        {tabs.map((tab, index) => {
          const active = mode === tab.id;
          return (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`contact-tab-${tab.id}`}
              aria-selected={active}
              aria-controls={`contact-panel-${tab.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setMode(tab.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`border px-4 py-2.5 transition-colors duration-300 ${
                locale === "ur"
                  ? "font-urdu text-[0.9rem] leading-[1.8]"
                  : "text-[0.62rem] uppercase tracking-[0.16em]"
              } ${
                active
                  ? "border-burgundy bg-burgundy text-ivory"
                  : "border-ink/20 bg-transparent text-ink-soft hover:border-burgundy/50 hover:text-burgundy"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map((tab) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`contact-panel-${tab.id}`}
          aria-labelledby={`contact-tab-${tab.id}`}
          hidden={mode !== tab.id}
          className="pt-7"
        >
          <EnquiryForm
            locale={locale}
            mode={tab.id}
            title={
              tab.id === "course"
                ? copy.contactPage.forms.courseTitle
                : copy.contactPage.forms.generalTitle
            }
            intro={
              tab.id === "course"
                ? copy.contactPage.forms.courseIntro
                : copy.contactPage.forms.generalIntro
            }
          />
        </div>
      ))}
    </div>
  );
}
