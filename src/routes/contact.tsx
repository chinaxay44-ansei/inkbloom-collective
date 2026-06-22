import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";

import { CONTACT, PROCESS_IMAGES } from "../data/dreamContent";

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

const inquirySchema = z.object({
  name: z.string().min(2, "Please add your name."),
  company: z.string().min(2, "Please add your company."),
  email: z.string().email("Please add a valid email."),
  market: z.string().min(2, "Please add your market."),
  productType: z.string().min(2, "Please choose a product type."),
  quantity: z.string().min(1, "Please add a quantity range."),
  timeline: z.string().min(2, "Please add a timeline."),
  message: z.string().min(12, "Please add a little more detail."),
});

type Inquiry = z.infer<typeof inquirySchema>;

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
  const [form, setForm] = useState<Inquiry>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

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
    "w-full border-b border-border/70 bg-transparent px-0 py-4 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-foreground";

  return (
    <>
      <section className="px-6 pt-36 pb-20 md:px-10 md:pt-52 md:pb-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="chapter-num">Contact</p>
            <h1 className="display mt-6 text-[clamp(3rem,8vw,8rem)] leading-none">
              Send the brief.
            </h1>
          </div>
          <div className="md:col-span-4 md:col-start-9 md:self-end">
            <a href={`mailto:${CONTACT.mailto}`} className="ink-link text-2xl text-foreground">
              {CONTACT.email}
            </a>
            <a href={`tel:${CONTACT.tel}`} className="mt-4 block text-lg text-foreground/72">
              {CONTACT.phone}
            </a>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{CONTACT.location}</p>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="grid md:grid-cols-2">
          <div className="relative hidden min-h-[780px] overflow-hidden md:block">
            <img
              src={PROCESS_IMAGES.packaging}
              alt="Dream Colour packaging production"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          <div className="px-6 py-20 md:px-10 md:py-28">
            {submitted ? (
              <div className="max-w-xl">
                <p className="chapter-num">Received</p>
                <h2 className="display mt-5 text-[clamp(2.25rem,5vw,4.75rem)] leading-none">
                  Thank you.
                </h2>
                <p className="mt-8 text-foreground/72">
                  This local form has recorded the inquiry in the browser console. For production
                  use, route the same details to {CONTACT.email}.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mono mt-8 border border-foreground/35 px-5 py-3 text-[10px] uppercase transition-colors hover:bg-foreground hover:text-background"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="max-w-2xl">
                <p className="chapter-num">Project details</p>
                <div className="mt-10 grid gap-8 md:grid-cols-2">
                  <Field label="Name" error={errors.name}>
                    <input
                      value={form.name}
                      onChange={(event) => update("name", event.target.value)}
                      className={inputClass}
                      placeholder="Your name"
                    />
                  </Field>
                  <Field label="Company" error={errors.company}>
                    <input
                      value={form.company}
                      onChange={(event) => update("company", event.target.value)}
                      className={inputClass}
                      placeholder="Publisher / studio"
                    />
                  </Field>
                  <Field label="Email" error={errors.email}>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(event) => update("email", event.target.value)}
                      className={inputClass}
                      placeholder="name@company.com"
                    />
                  </Field>
                  <Field label="Market" error={errors.market}>
                    <input
                      value={form.market}
                      onChange={(event) => update("market", event.target.value)}
                      className={inputClass}
                      placeholder="US, UK, EU, AU..."
                    />
                  </Field>
                  <Field label="Product type" error={errors.productType}>
                    <select
                      value={form.productType}
                      onChange={(event) => update("productType", event.target.value)}
                      className={inputClass}
                    >
                      <option value="" className="bg-background">
                        Select one
                      </option>
                      {PRODUCT_TYPES.map((type) => (
                        <option key={type} value={type} className="bg-background">
                          {type}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Quantity" error={errors.quantity}>
                    <input
                      value={form.quantity}
                      onChange={(event) => update("quantity", event.target.value)}
                      className={inputClass}
                      placeholder="Multiple quantities accepted"
                    />
                  </Field>
                  <Field label="Timeline" error={errors.timeline}>
                    <input
                      value={form.timeline}
                      onChange={(event) => update("timeline", event.target.value)}
                      className={inputClass}
                      placeholder="Sample date / ship date"
                    />
                  </Field>
                </div>

                <Field label="Message" error={errors.message} className="mt-8">
                  <textarea
                    value={form.message}
                    onChange={(event) => update("message", event.target.value)}
                    className={`${inputClass} min-h-36 resize-y`}
                    placeholder="Format, trim size, page count, binding, finishing, packing and delivery location."
                  />
                </Field>

                <button
                  type="submit"
                  className="mono mt-10 border border-foreground/35 px-6 py-4 text-[10px] uppercase transition-colors hover:bg-foreground hover:text-background"
                >
                  Submit inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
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
      <span className="mono text-[10px] uppercase text-muted-foreground">{label}</span>
      {children}
      {error && <span className="mt-2 block text-xs text-ink-vermilion">{error}</span>}
    </label>
  );
}
