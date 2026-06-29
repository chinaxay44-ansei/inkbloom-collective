import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";

import { PROCESS_IMAGES } from "../data/dreamContent";
import { DATA_TRANSLATIONS, translateValue, useCopy, useI18n } from "../lib/i18n";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Dream Colour Printing" },
      {
        name: "description",
        content:
          "Send Dream Colour Printing your project details, quantity, timeline and format requirements.",
      },
      { property: "og:title", content: "Contact — Dream Colour Printing" },
      {
        property: "og:description",
        content: "Start a printing, sample or quote conversation with Dream Colour Printing.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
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
  "Packaging",
  "Other",
] as const;

function ContactPage() {
  const copy = useCopy();
  const { language } = useI18n();
  const [form, setForm] = useState<Inquiry>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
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

  const update = (key: keyof Inquiry, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = inquirySchema.safeParse(form);

    if (!result.success) {
      setErrors(
        Object.fromEntries(result.error.issues.map((issue) => [issue.path[0], issue.message])),
      );
      return;
    }

    console.info("[Dream Colour] inquiry submitted", result.data);
    setSubmitted(true);
    setForm(initialForm);
    setErrors({});
  };

  const inputClass =
    "w-full border-b border-foreground/28 bg-transparent px-0 py-5 text-xl text-foreground outline-none transition-colors placeholder:text-foreground/90 focus:border-foreground md:text-2xl";

  return (
    <div data-fluid-exclude>
      <section className="px-6 pt-36 pb-20 md:px-10 md:pt-52 md:pb-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="chapter-num">{copy.contactPage.eyebrow}</p>
            <h1 className="display mt-6 text-[clamp(2.75rem,6.4vw,6.25rem)] leading-none">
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
              src={PROCESS_IMAGES.packaging}
              alt={copy.aria.packaging}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <div className="px-6 py-20 md:px-10 md:py-28">
            {submitted ? (
              <div className="max-w-xl">
                <p className="chapter-num">{copy.contactPage.received}</p>
                <h2 className="display mt-5 text-[clamp(2rem,4vw,3.9rem)] leading-none">
                  {copy.contactPage.thanks}
                </h2>
                <p className="mt-8 text-foreground/72">{copy.contactPage.receivedBody}</p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mono mt-8 border border-foreground/35 px-5 py-3 text-[10px] uppercase transition-colors hover:bg-foreground hover:text-background"
                >
                  {copy.contactPage.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="max-w-2xl">
                <p className="chapter-num">{copy.contactPage.projectDetails}</p>
                <div className="mt-10 grid gap-8 md:grid-cols-2">
                  <Field label={copy.contactPage.form.name} error={errors.name}>
                    <input
                      value={form.name}
                      onChange={(event) => update("name", event.target.value)}
                      className={inputClass}
                      placeholder={copy.contactPage.placeholders.name}
                    />
                  </Field>
                  <Field label={copy.contactPage.form.company} error={errors.company}>
                    <input
                      value={form.company}
                      onChange={(event) => update("company", event.target.value)}
                      className={inputClass}
                      placeholder={copy.contactPage.placeholders.company}
                    />
                  </Field>
                  <Field label={copy.contactPage.form.email} error={errors.email}>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(event) => update("email", event.target.value)}
                      className={inputClass}
                      placeholder={copy.contactPage.placeholders.email}
                    />
                  </Field>
                  <Field label={copy.contactPage.form.market} error={errors.market}>
                    <input
                      value={form.market}
                      onChange={(event) => update("market", event.target.value)}
                      className={inputClass}
                      placeholder={copy.contactPage.placeholders.market}
                    />
                  </Field>
                  <Field label={copy.contactPage.form.productType} error={errors.productType}>
                    <select
                      value={form.productType}
                      onChange={(event) => update("productType", event.target.value)}
                      className={inputClass}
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
                  <Field label={copy.contactPage.form.quantity} error={errors.quantity}>
                    <input
                      value={form.quantity}
                      onChange={(event) => update("quantity", event.target.value)}
                      className={inputClass}
                      placeholder={copy.contactPage.placeholders.quantity}
                    />
                  </Field>
                  <Field label={copy.contactPage.form.timeline} error={errors.timeline}>
                    <input
                      value={form.timeline}
                      onChange={(event) => update("timeline", event.target.value)}
                      className={inputClass}
                      placeholder={copy.contactPage.placeholders.timeline}
                    />
                  </Field>
                </div>

                <Field
                  label={copy.contactPage.form.message}
                  error={errors.message}
                  className="mt-8"
                >
                  <textarea
                    value={form.message}
                    onChange={(event) => update("message", event.target.value)}
                    className={`${inputClass} min-h-36 resize-y`}
                    placeholder={copy.contactPage.placeholders.message}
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
  label,
  error,
  children,
  className = "",
}: {
  label: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mono text-xs uppercase text-foreground/85 md:text-sm">{label}</span>
      {children}
      {error && <span className="mt-2 block text-xs text-ink-vermilion">{error}</span>}
    </label>
  );
}
