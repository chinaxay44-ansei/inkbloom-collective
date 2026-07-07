import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";

import { PAPER_MATERIAL_SAMPLE_IMAGE } from "../data/dreamContent";
import { DATA_TRANSLATIONS, translateValue, useCopy, useI18n } from "../lib/i18n";
import { absoluteUrl } from "../lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Project Brief — Dream Colour Printing" },
      {
        name: "description",
        content:
          "Prepare a printing brief for Dream Colour Printing with format, quantity, market, timeline, binding, finishing, packing and delivery details.",
      },
      { property: "og:title", content: "Project Brief — Dream Colour Printing" },
      {
        property: "og:description",
        content:
          "Prepare a structured children's book manufacturing brief for Dream Colour Printing.",
      },
      { property: "og:url", content: absoluteUrl("/contact") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/contact") }],
  }),
  component: ContactPage,
});

type Inquiry = {
  name: string;
  company: string;
  email: string;
  market: string;
  productType: string;
  quantity: string;
  timeline: string;
  message: string;
};

type InquiryField = keyof Inquiry;

const initialForm: Inquiry = {
  name: "",
  company: "",
  email: "",
  market: "",
  productType: "",
  quantity: "",
  timeline: "",
  message: "",
};

const PRODUCT_TYPES = [
  "Board books",
  "Novelty books",
  "Pop-up books",
  "Touch & feel",
  "Sound module books",
  "Boxsets",
  "Luxury slipcases",
  "Custom packaging",
  "Advent calendars",
  "Puzzle and game sets",
  "Coffee table art books",
  "Religious editions",
  "Packaging",
  "Other",
] as const;

const FIELD_ORDER = [
  "name",
  "company",
  "email",
  "market",
  "productType",
  "quantity",
  "timeline",
  "message",
] as const satisfies readonly InquiryField[];

const FIELD_AUTOCOMPLETE: Partial<Record<InquiryField, string>> = {
  name: "name",
  company: "organization",
  email: "email",
};

function fieldId(field: InquiryField) {
  return `contact-${field}`;
}

function errorId(field: InquiryField) {
  return `${fieldId(field)}-error`;
}

function inferProductType(format: string) {
  const normalized = format.toLowerCase();
  return PRODUCT_TYPES.find((type) => normalized.includes(type.toLowerCase().split(" ")[0])) ?? "";
}

function ContactPage() {
  const copy = useCopy();
  const { language } = useI18n();
  const [form, setForm] = useState<Inquiry>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [draft, setDraft] = useState<Inquiry | null>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "success" | "error">("idle");
  const inquirySchema = z.object({
    name: z.string().min(2, copy.contactPage.errors.name),
    company: z.string().min(2, copy.contactPage.errors.company),
    email: z.string().email(copy.contactPage.errors.email),
    market: z.string().min(2, copy.contactPage.errors.market),
    productType: z.string().min(2, copy.contactPage.errors.productType),
    quantity: z.string().min(1, copy.contactPage.errors.quantity),
    timeline: z.string().min(2, copy.contactPage.errors.timeline),
    message: z.string().min(12, copy.contactPage.errors.message),
  });

  useEffect(() => {
    setErrors({});
  }, [language]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const format = new URLSearchParams(window.location.search).get("format")?.trim();
    if (!format) return;

    setForm((current) => {
      if (current.message || current.productType) return current;

      return {
        ...current,
        productType: inferProductType(format),
        message: copy.contactPage.referenceMessage.replace("{format}", format),
      };
    });
  }, [copy.contactPage.referenceMessage]);

  const update = (key: keyof Inquiry, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
    setCopyStatus("idle");
  };

  const draftText = useMemo(() => {
    if (!draft) return "";

    return FIELD_ORDER.map((field) => {
      const label = copy.contactPage.form[field];
      const value =
        field === "productType"
          ? translateValue(language, DATA_TRANSLATIONS.productTypes, draft[field])
          : draft[field];

      return `${label}: ${value}`;
    }).join("\n");
  }, [copy.contactPage.form, draft, language]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = inquirySchema.safeParse(form);

    if (!result.success) {
      setErrors(
        Object.fromEntries(result.error.issues.map((issue) => [issue.path[0], issue.message])),
      );
      return;
    }

    setDraft(result.data);
    setCopyStatus("idle");
    setErrors({});
  };

  const copyDraft = async () => {
    if (!draftText) return;

    try {
      await navigator.clipboard.writeText(draftText);
      setCopyStatus("success");
    } catch {
      setCopyStatus("error");
    }
  };

  const editDraft = () => {
    if (draft) setForm(draft);
    setDraft(null);
    setCopyStatus("idle");
  };

  const startAnother = () => {
    setForm(initialForm);
    setDraft(null);
    setErrors({});
    setCopyStatus("idle");
  };

  const inputClass =
    "w-full border-b border-foreground/28 bg-transparent px-0 py-5 text-xl text-foreground outline-none transition-colors placeholder:text-foreground/90 focus:border-foreground md:text-2xl";

  return (
    <div>
      <section className="px-6 pt-36 pb-20 md:px-10 md:pt-52 md:pb-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="chapter-num">{copy.contactPage.eyebrow}</p>
            <h1 className="display mt-6 text-[clamp(2rem,4.2vw,4.25rem)] leading-none">
              {copy.contactPage.title}
            </h1>
          </div>
          <div className="md:col-span-4 md:col-start-9 md:self-end">
            <p className="text-base leading-relaxed text-foreground/72">
              {copy.contactPage.location}
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="grid md:grid-cols-2">
          <div className="relative hidden min-h-[780px] overflow-hidden md:block">
            <img
              src={PAPER_MATERIAL_SAMPLE_IMAGE}
              alt={copy.aria.paperMaterials}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <div className="px-6 py-20 md:px-10 md:py-28">
            {draft ? (
              <div className="max-w-xl">
                <p className="chapter-num">{copy.contactPage.draftLabel}</p>
                <h2 className="display mt-5 text-[clamp(2rem,4vw,3.9rem)] leading-none">
                  {copy.contactPage.draftReady}
                </h2>
                <p className="mt-8 text-foreground/72">{copy.contactPage.draftIntro}</p>
                <div className="mt-8 border border-border/60 bg-background/60 p-5">
                  <p className="chapter-num">{copy.contactPage.summaryTitle}</p>
                  <dl className="mt-5 grid gap-4">
                    {FIELD_ORDER.map((field) => {
                      const value =
                        field === "productType"
                          ? translateValue(language, DATA_TRANSLATIONS.productTypes, draft[field])
                          : draft[field];

                      return (
                        <div key={field} className="border-t border-border/50 pt-4">
                          <dt className="mono text-[10px] uppercase text-muted-foreground">
                            {copy.contactPage.form[field]}
                          </dt>
                          <dd className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-foreground/82">
                            {value}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  {copy.contactPage.summaryNote}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={copyDraft}
                    className="mono border border-foreground/35 px-5 py-3 text-[10px] uppercase transition-colors hover:bg-foreground hover:text-background"
                  >
                    {copy.contactPage.copyBrief}
                  </button>
                  <button
                    type="button"
                    onClick={editDraft}
                    className="mono border border-foreground/25 px-5 py-3 text-[10px] uppercase text-foreground/78 transition-colors hover:border-foreground hover:text-foreground"
                  >
                    {copy.contactPage.editBrief}
                  </button>
                  <button
                    type="button"
                    onClick={startAnother}
                    className="mono border border-foreground/25 px-5 py-3 text-[10px] uppercase text-foreground/78 transition-colors hover:border-foreground hover:text-foreground"
                  >
                    {copy.contactPage.startAnother}
                  </button>
                </div>
                {copyStatus !== "idle" && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`mt-4 text-sm ${
                      copyStatus === "success" ? "text-ink-yellow" : "text-ink-vermilion"
                    }`}
                  >
                    {copyStatus === "success"
                      ? copy.contactPage.copySuccess
                      : copy.contactPage.copyError}
                  </p>
                )}
              </div>
            ) : (
              <form onSubmit={submit} className="max-w-2xl">
                <p className="chapter-num">{copy.contactPage.projectDetails}</p>
                <div className="mt-10 grid gap-8 md:grid-cols-2">
                  <Field field="name" label={copy.contactPage.form.name} error={errors.name}>
                    <input
                      id={fieldId("name")}
                      name="name"
                      autoComplete={FIELD_AUTOCOMPLETE.name}
                      value={form.name}
                      onChange={(event) => update("name", event.target.value)}
                      className={inputClass}
                      placeholder={copy.contactPage.placeholders.name}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? errorId("name") : undefined}
                    />
                  </Field>
                  <Field
                    field="company"
                    label={copy.contactPage.form.company}
                    error={errors.company}
                  >
                    <input
                      id={fieldId("company")}
                      name="company"
                      autoComplete={FIELD_AUTOCOMPLETE.company}
                      value={form.company}
                      onChange={(event) => update("company", event.target.value)}
                      className={inputClass}
                      placeholder={copy.contactPage.placeholders.company}
                      aria-invalid={!!errors.company}
                      aria-describedby={errors.company ? errorId("company") : undefined}
                    />
                  </Field>
                  <Field field="email" label={copy.contactPage.form.email} error={errors.email}>
                    <input
                      id={fieldId("email")}
                      name="email"
                      type="email"
                      autoComplete={FIELD_AUTOCOMPLETE.email}
                      value={form.email}
                      onChange={(event) => update("email", event.target.value)}
                      className={inputClass}
                      placeholder={copy.contactPage.placeholders.email}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? errorId("email") : undefined}
                    />
                  </Field>
                  <Field field="market" label={copy.contactPage.form.market} error={errors.market}>
                    <input
                      id={fieldId("market")}
                      name="market"
                      value={form.market}
                      onChange={(event) => update("market", event.target.value)}
                      className={inputClass}
                      placeholder={copy.contactPage.placeholders.market}
                      aria-invalid={!!errors.market}
                      aria-describedby={errors.market ? errorId("market") : undefined}
                    />
                  </Field>
                  <Field
                    field="productType"
                    label={copy.contactPage.form.productType}
                    error={errors.productType}
                  >
                    <select
                      id={fieldId("productType")}
                      name="productType"
                      value={form.productType}
                      onChange={(event) => update("productType", event.target.value)}
                      className={inputClass}
                      aria-invalid={!!errors.productType}
                      aria-describedby={errors.productType ? errorId("productType") : undefined}
                    >
                      <option value="" className="bg-background">
                        {copy.contactPage.form.selectOne}
                      </option>
                      {PRODUCT_TYPES.map((type) => (
                        <option key={type} value={type} className="bg-background text-foreground">
                          {translateValue(language, DATA_TRANSLATIONS.productTypes, type)}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field
                    field="quantity"
                    label={copy.contactPage.form.quantity}
                    error={errors.quantity}
                  >
                    <input
                      id={fieldId("quantity")}
                      name="quantity"
                      value={form.quantity}
                      onChange={(event) => update("quantity", event.target.value)}
                      className={inputClass}
                      placeholder={copy.contactPage.placeholders.quantity}
                      aria-invalid={!!errors.quantity}
                      aria-describedby={errors.quantity ? errorId("quantity") : undefined}
                    />
                  </Field>
                  <Field
                    field="timeline"
                    label={copy.contactPage.form.timeline}
                    error={errors.timeline}
                  >
                    <input
                      id={fieldId("timeline")}
                      name="timeline"
                      value={form.timeline}
                      onChange={(event) => update("timeline", event.target.value)}
                      className={inputClass}
                      placeholder={copy.contactPage.placeholders.timeline}
                      aria-invalid={!!errors.timeline}
                      aria-describedby={errors.timeline ? errorId("timeline") : undefined}
                    />
                  </Field>
                </div>

                <Field
                  field="message"
                  label={copy.contactPage.form.message}
                  error={errors.message}
                  className="mt-8"
                >
                  <textarea
                    id={fieldId("message")}
                    name="message"
                    value={form.message}
                    onChange={(event) => update("message", event.target.value)}
                    className={`${inputClass} min-h-36 resize-y`}
                    placeholder={copy.contactPage.placeholders.message}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? errorId("message") : undefined}
                  />
                </Field>

                <button
                  type="submit"
                  className="mono mt-10 border border-foreground/35 px-6 py-4 text-[10px] uppercase transition-colors hover:bg-foreground hover:text-background"
                >
                  {copy.contactPage.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({
  field,
  label,
  error,
  children,
  className = "",
}: {
  field: InquiryField;
  label: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`block ${className}`}>
      <label
        htmlFor={fieldId(field)}
        className="mono text-xs uppercase text-foreground/85 md:text-sm"
      >
        {label}
      </label>
      {children}
      {error && (
        <span id={errorId(field)} className="mt-2 block text-xs text-ink-vermilion">
          {error}
        </span>
      )}
    </div>
  );
}
