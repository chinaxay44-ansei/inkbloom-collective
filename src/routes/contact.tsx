import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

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
          "Prepare a printing brief for Dream Colour Printing with format, quantity and contact details.",
      },
      { property: "og:title", content: "Project Brief — Dream Colour Printing" },
      {
        property: "og:description",
        content: "Share a product format, quantity and contact details with Dream Colour Printing.",
      },
      { property: "og:url", content: absoluteUrl("/contact") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/contact") }],
  }),
  component: ContactPage,
});

type ContactForm = {
  productType: string;
  quantity: string;
  name: string;
  email: string;
};

const initialForm: ContactForm = {
  productType: "",
  quantity: "",
  name: "",
  email: "",
};

const PRODUCT_TYPES = [
  "Board books",
  "Hardcover book",
  "Picture book",
  "Components",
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

function fieldId(field: keyof ContactForm) {
  return `contact-${field}`;
}

function inferProductType(format: string) {
  const normalized = format.toLowerCase();
  const categoryTypes: Record<string, (typeof PRODUCT_TYPES)[number]> = {
    "board book": "Board books",
    "box set": "Boxsets",
    "puzzle & game sets": "Puzzle and game sets",
  };
  if (categoryTypes[normalized]) return categoryTypes[normalized];
  return PRODUCT_TYPES.find((type) => normalized.includes(type.toLowerCase().split(" ")[0])) ?? "";
}

function ContactPage() {
  const copy = useCopy();
  const { language } = useI18n();
  const [form, setForm] = useState<ContactForm>(initialForm);
  const labels = {
    productType: language === "zh" ? "产品型号" : "Product model",
    quantity: copy.contactPage.form.quantity,
    name: copy.contactPage.form.name,
    email: copy.contactPage.form.email,
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    const format = new URLSearchParams(window.location.search).get("format")?.trim();
    if (!format) return;

    setForm((current) => ({
      ...current,
      productType: current.productType || inferProductType(format),
    }));
  }, []);

  const update = (field: keyof ContactForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  return (
    <div className="contact-minimal-page">
      <div className="contact-minimal-image" aria-hidden="true">
        <img src={PAPER_MATERIAL_SAMPLE_IMAGE} alt="" />
      </div>

      <section className="contact-minimal-panel px-6 py-32 md:px-10 md:py-44">
        <form className="contact-minimal-table" aria-label={copy.contactPage.eyebrow}>
          <MinimalRow label={labels.productType} field="productType">
            <select
              id={fieldId("productType")}
              name="productType"
              value={form.productType}
              onChange={(event) => update("productType", event.target.value)}
              className="contact-minimal-input contact-minimal-select text-xl md:text-2xl"
            >
              <option value="">{copy.contactPage.form.selectOne}</option>
              {PRODUCT_TYPES.map((type) => {
                return (
                  <option key={type} value={type}>
                    {translateValue(language, DATA_TRANSLATIONS.productTypes, type)}
                  </option>
                );
              })}
            </select>
          </MinimalRow>

          <MinimalRow label={labels.quantity} field="quantity">
            <input
              id={fieldId("quantity")}
              name="quantity"
              value={form.quantity}
              onChange={(event) => update("quantity", event.target.value)}
              className="contact-minimal-input text-xl md:text-2xl placeholder:text-foreground/90"
              placeholder={copy.contactPage.placeholders.quantity}
            />
          </MinimalRow>

          <MinimalRow label={labels.name} field="name">
            <input
              id={fieldId("name")}
              name="name"
              autoComplete="name"
              value={form.name}
              onChange={(event) => update("name", event.target.value)}
              className="contact-minimal-input text-xl md:text-2xl placeholder:text-foreground/90"
              placeholder={copy.contactPage.placeholders.name}
            />
          </MinimalRow>

          <MinimalRow label={labels.email} field="email">
            <input
              id={fieldId("email")}
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
              className="contact-minimal-input text-xl md:text-2xl placeholder:text-foreground/90"
              placeholder={copy.contactPage.placeholders.email}
            />
          </MinimalRow>
        </form>
      </section>
    </div>
  );
}

function MinimalRow({
  label,
  field,
  children,
}: {
  label: string;
  field: keyof ContactForm;
  children: ReactNode;
}) {
  return (
    <div className="contact-minimal-row">
      <label
        htmlFor={fieldId(field)}
        className="mono contact-minimal-label text-[13px] uppercase text-foreground/85"
      >
        {label}
      </label>
      <div className="contact-minimal-control">{children}</div>
    </div>
  );
}
