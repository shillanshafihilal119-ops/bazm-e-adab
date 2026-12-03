"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { Course, Locale } from "@/content/types";
import { courses, courseCategories } from "@/content/courses";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { ArrowRight, CheckIcon, ChevronDown, CopyIcon, MailIcon } from "@/components/ui/Icons";

type FormMode = "course" | "general";
type FieldName = "name" | "email" | "course" | "message";
type CopyState = "idle" | "copied" | "failed";

interface PreparedMessage {
  subject: string;
  body: string;
  mailto: string;
}

interface EnquiryFormProps {
  locale: Locale;
  mode?: FormMode;
  course?: Course;
  title?: string;
  intro?: string;
  className?: string;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EnquiryForm({
  locale,
  mode = "general",
  course,
  title,
  intro,
  className = "",
}: EnquiryFormProps) {
  const copy = ui[locale];
  const formCopy = copy.contactPage.form;
  const uid = useId().replace(/:/g, "");
  const ids = {
    name: `${uid}-name`,
    email: `${uid}-email`,
    course: `${uid}-course`,
    message: `${uid}-message`,
    summary: `${uid}-summary`,
    prepared: `${uid}-prepared`,
  };

  const [values, setValues] = useState({
    name: "",
    email: "",
    course: course?.slug ?? "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [attempted, setAttempted] = useState(false);
  const [submitCount, setSubmitCount] = useState(0);
  const [prepared, setPrepared] = useState<PreparedMessage | null>(null);
  const [copyState, setCopyState] = useState<CopyState>("idle");

  const summaryRef = useRef<HTMLDivElement>(null);
  const preparedRef = useRef<HTMLDivElement>(null);

  const isCourseForm = mode === "course";
  const fixedCourse = course;
  const selectedCourse = useMemo(
    () => fixedCourse ?? courses.find((item) => item.slug === values.course),
    [fixedCourse, values.course],
  );

  useEffect(() => {
    if (submitCount > 0) {
      summaryRef.current?.focus();
    }
  }, [submitCount]);

  useEffect(() => {
    if (prepared) {
      preparedRef.current?.focus();
    }
  }, [prepared]);

  const labelClass =
    locale === "ur"
      ? "block font-urdu text-[0.98rem] leading-[1.9] text-ink-soft"
      : "block text-[0.68rem] font-medium uppercase tracking-[0.16em] text-ink-soft";

  const inputClass =
    "w-full scroll-mt-28 border border-ink/20 bg-ivory px-4 py-3 text-[1rem] leading-relaxed text-ink placeholder:text-ink-faint/55 transition-colors duration-200 focus:border-burgundy focus:outline-none aria-[invalid=true]:border-burgundy aria-[invalid=true]:bg-burgundy/[0.025]";

  function updateField(field: FieldName, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setCopyState("idle");
    if (prepared) setPrepared(null);
    if (errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
  }

  function validate(): Partial<Record<FieldName, string>> {
    const next: Partial<Record<FieldName, string>> = {};
    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();

    if (!name) {
      next.name = formCopy.errors.name;
    } else if (name.length < 2) {
      next.name = formCopy.errors.nameShort;
    }

    if (!email) {
      next.email = formCopy.errors.email;
    } else if (!emailPattern.test(email)) {
      next.email = formCopy.errors.emailInvalid;
    }

    if (isCourseForm && !selectedCourse) {
      next.course = formCopy.errors.course;
    }

    if (!message) {
      next.message = formCopy.errors.message;
    } else if (message.length < 20) {
      next.message = formCopy.errors.messageShort;
    }

    return next;
  }

  function buildMessage(): PreparedMessage {
    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();
    const courseName = selectedCourse?.title[locale];

    const subject = isCourseForm
      ? locale === "ur"
        ? `کورس کا استفسار: ${courseName ?? ""}`
        : `Course enquiry: ${courseName ?? ""}`
      : locale === "ur"
        ? "عام استفسار — بزمِ ادب"
        : "General enquiry — Bazm-e-Adab";

    const lines = [
      `${formCopy.name}: ${name}`,
      `${formCopy.email}: ${email}`,
      ...(isCourseForm && courseName ? [`${formCopy.course}: ${courseName}`] : []),
      "",
      message,
      "",
      "—",
      locale === "ur"
        ? "بزمِ ادب کی ویب سائٹ کے رابطہ فارم سے تیار کردہ پیغام۔"
        : "Prepared with the contact form on the Bazm-e-Adab website.",
    ];

    const body = lines.join("\n");
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    return { subject, body, mailto };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setAttempted(true);
    setSubmitCount((count) => count + 1);

    if (Object.keys(nextErrors).length > 0) {
      setPrepared(null);
      return;
    }

    setPrepared(buildMessage());
    setCopyState("idle");
  }

  async function copyMessage() {
    if (!prepared) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(prepared.body);
        setCopyState("copied");
        return;
      }
      throw new Error("Clipboard unavailable");
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = prepared.body;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(textarea);
        setCopyState(ok ? "copied" : "failed");
      } catch {
        setCopyState("failed");
      }
    }
  }

  function editMessage() {
    setPrepared(null);
    setCopyState("idle");
    requestAnimationFrame(() => {
      document.getElementById(ids.message)?.focus();
    });
  }

  const errorList = Object.entries(errors) as [FieldName, string][];

  const fieldLabel = (field: FieldName) =>
    ({
      name: formCopy.name,
      email: formCopy.email,
      course: formCopy.course,
      message: formCopy.message,
    })[field];

  return (
    <div className={className}>
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-8 bg-gold" />
        <p className="eyebrow">{copy.common.contactAcademy}</p>
      </div>

      <h3 className="mt-4 font-display text-[1.9rem] leading-[1.05] text-ink sm:text-[2.25rem]">
        {title ??
          (isCourseForm
            ? copy.coursesPage.detail.enrolHeading
            : copy.contactPage.forms.generalTitle)}
      </h3>
      <p className="mt-3 max-w-xl text-[0.98rem] leading-relaxed text-ink-soft">
        {intro ??
          (isCourseForm
            ? copy.coursesPage.detail.enrolBody
            : copy.contactPage.forms.generalIntro)}
      </p>

      <form className="mt-7" onSubmit={handleSubmit} noValidate>
        {attempted && errorList.length > 0 && (
          <div
            ref={summaryRef}
            id={ids.summary}
            tabIndex={-1}
            role="alert"
            className="mb-6 scroll-mt-28 border border-burgundy/40 bg-burgundy/[0.045] p-4 focus:outline-none sm:p-5"
          >
            <p className="font-medium text-burgundy">{formCopy.errorSummary}</p>
            <ul className="mt-2 space-y-1.5">
              {errorList.map(([field, message]) => (
                <li key={field}>
                  <a
                    href={`#${ids[field]}`}
                    onClick={(event) => {
                      event.preventDefault();
                      document.getElementById(ids[field])?.focus();
                    }}
                    className="text-[0.88rem] text-burgundy underline decoration-burgundy/40 underline-offset-4 hover:decoration-burgundy"
                  >
                    {fieldLabel(field)}: {message}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={ids.name} className={labelClass}>
              {formCopy.name}
              <span aria-hidden="true" className="text-burgundy"> *</span>
            </label>
            <input
              id={ids.name}
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(event) => updateField("name", event.target.value)}
              placeholder={formCopy.namePlaceholder}
              dir={locale === "ur" ? "rtl" : "ltr"}
              aria-required="true"
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? `${ids.name}-error` : undefined}
              className={`${inputClass} mt-2`}
            />
            {errors.name && (
              <p id={`${ids.name}-error`} className="mt-2 text-[0.8rem] text-burgundy">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={ids.email} className={labelClass}>
              {formCopy.email}
              <span aria-hidden="true" className="text-burgundy"> *</span>
            </label>
            <input
              id={ids.email}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={values.email}
              onChange={(event) => updateField("email", event.target.value)}
              placeholder={formCopy.emailPlaceholder}
              dir="ltr"
              aria-required="true"
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? `${ids.email}-error` : undefined}
              className={`${inputClass} mt-2`}
            />
            {errors.email && (
              <p id={`${ids.email}-error`} className="mt-2 text-[0.8rem] text-burgundy">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {isCourseForm && !fixedCourse && (
          <div className="mt-5">
            <label htmlFor={ids.course} className={labelClass}>
              {formCopy.course}
              <span aria-hidden="true" className="text-burgundy"> *</span>
            </label>
            <div className="relative mt-2">
              <select
                id={ids.course}
                name="course"
                value={values.course}
                onChange={(event) => updateField("course", event.target.value)}
                dir={locale === "ur" ? "rtl" : "ltr"}
                aria-required="true"
                aria-invalid={errors.course ? true : undefined}
                aria-describedby={errors.course ? `${ids.course}-error` : undefined}
                className={`${inputClass} appearance-none pe-11 ${
                  values.course ? "text-ink" : "text-ink-faint/70"
                }`}
              >
                <option value="" disabled>
                  {formCopy.coursePlaceholder}
                </option>
                {courseCategories.map((category) => {
                  const categoryCourses = courses.filter(
                    (item) => item.category === category.id,
                  );
                  if (categoryCourses.length === 0) return null;
                  return (
                    <optgroup key={category.id} label={category.name[locale]}>
                      {categoryCourses.map((item) => (
                        <option key={item.slug} value={item.slug}>
                          {item.title[locale]}
                        </option>
                      ))}
                    </optgroup>
                  );
                })}
              </select>
              <ChevronDown className="pointer-events-none absolute end-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
            </div>
            {errors.course && (
              <p id={`${ids.course}-error`} className="mt-2 text-[0.8rem] text-burgundy">
                {errors.course}
              </p>
            )}
          </div>
        )}

        {isCourseForm && fixedCourse && (
          <div className="mt-5 border border-ink/15 bg-ivory px-4 py-3.5">
            <p
              className={
                locale === "ur"
                  ? "font-urdu text-[0.9rem] leading-[1.8] text-ink-faint"
                  : "text-[0.6rem] uppercase tracking-[0.16em] text-ink-faint"
              }
            >
              {formCopy.course}
            </p>
            <p className="mt-1 text-[1rem] text-ink">{fixedCourse.title[locale]}</p>
            <p
              lang={locale === "en" ? "ur" : "en"}
              dir={locale === "en" ? "rtl" : "ltr"}
              className={`mt-0.5 text-burgundy/70 ${
                locale === "en"
                  ? "font-urdu text-[0.95rem] leading-[1.8]"
                  : "font-body text-[0.82rem] italic"
              }`}
            >
              {fixedCourse.title[locale === "en" ? "ur" : "en"]}
            </p>
          </div>
        )}

        <div className="mt-5">
          <label htmlFor={ids.message} className={labelClass}>
            {formCopy.message}
            <span aria-hidden="true" className="text-burgundy"> *</span>
          </label>
          <textarea
            id={ids.message}
            name="message"
            rows={5}
            value={values.message}
            onChange={(event) => updateField("message", event.target.value)}
            placeholder={formCopy.messagePlaceholder}
            dir={locale === "ur" ? "rtl" : "ltr"}
            aria-required="true"
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={`${ids.message}-hint${
              errors.message ? ` ${ids.message}-error` : ""
            }`}
            className={`${inputClass} mt-2 min-h-[9rem] resize-y`}
          />
          <p id={`${ids.message}-hint`} className="mt-2 text-[0.76rem] leading-relaxed text-ink-faint">
            {formCopy.messageHint}
          </p>
          {errors.message && (
            <p id={`${ids.message}-error`} className="mt-1 text-[0.8rem] text-burgundy">
              {errors.message}
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button type="submit" className="btn btn-primary group">
            <span>{formCopy.submit}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <p
            className={
              locale === "ur"
                ? "font-urdu text-[0.85rem] leading-[1.9] text-ink-faint"
                : "text-[0.72rem] uppercase tracking-[0.14em] text-ink-faint"
            }
          >
            <span className="text-burgundy">*</span> {formCopy.required}
          </p>
        </div>

        <p className="mt-5 border-t border-ink/10 pt-4 text-[0.78rem] leading-relaxed text-ink-faint">
          {formCopy.note}
        </p>
      </form>

      {prepared && (
        <div
          ref={preparedRef}
          id={ids.prepared}
          tabIndex={-1}
          aria-live="polite"
          className="mt-7 border border-gold/60 bg-parchment-light/45 p-5 focus:outline-none sm:p-6"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-forest/30 text-forest">
              <CheckIcon className="h-4 w-4" />
            </span>
            <div>
              <h4 className="font-display text-[1.65rem] leading-tight text-ink">
                {formCopy.preparedTitle}
              </h4>
              <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ink-soft">
                {formCopy.preparedBody}
              </p>
            </div>
          </div>

          <div className="mt-5 border border-ink/15 bg-ivory p-4">
            <p className="micro-label text-ink-faint">
              {formCopy.previewLabel}
            </p>
            <pre
              className={`mt-2 max-h-64 overflow-auto whitespace-pre-wrap break-words text-ink-soft ${
                locale === "ur"
                  ? "font-urdu text-[0.92rem] leading-[2]"
                  : "font-body text-[0.92rem] leading-relaxed"
              }`}
            >
              {prepared.body}
            </pre>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {!site.emailIsPlaceholder && (
              <a href={prepared.mailto} className="btn btn-primary group">
                <MailIcon className="h-4 w-4" />
                <span>{formCopy.openEmail}</span>
              </a>
            )}
            <button type="button" onClick={copyMessage} className="btn btn-outline group">
              <CopyIcon className="h-4 w-4" />
              <span>{formCopy.copyMessage}</span>
            </button>
            <button
              type="button"
              onClick={editMessage}
              className={`text-ink-faint underline decoration-ink/25 underline-offset-4 transition-colors hover:text-burgundy ${
                locale === "ur"
                  ? "font-urdu text-[0.88rem] leading-[1.9]"
                  : "text-[0.68rem] uppercase tracking-[0.16em]"
              }`}
            >
              {formCopy.edit}
            </button>
          </div>

          <p aria-live="polite" className="mt-4 text-[0.8rem] text-forest">
            {copyState === "copied" && formCopy.copied}
            {copyState === "failed" && formCopy.copyFailed}
          </p>

          {site.emailIsPlaceholder && (
            <p className="mt-3 border-t border-ink/10 pt-3 text-[0.78rem] leading-relaxed text-burgundy">
              {formCopy.emailUnavailable}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
