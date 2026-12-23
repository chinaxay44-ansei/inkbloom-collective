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
  const [copyFailed, setCopyFailed] = useState(false);
  const labels = {
    productType: language === "zh" ? "产品型号" : "Product model",
    quantity: copy.contactPage.form.quantity,
    name: copy.contactPage.form.name,
    email: copy.contactPage.form.email,
  };
  const productType = translateValue(language, DATA_TRANSLATIONS.productTypes, form.productType);
  const subject = `${language === "zh" ? "项目询盘" : "Project Brief"}${productType ? ` – ${productType}` : ""}`;
  const body = (
    language === "zh"
      ? [
          "尊敬的 Dream Colour Printing 团队：",
          "",
          "以下是我的项目详情。",
          "",
          "项目详情",
          "",
          `产品型号: ${productType}`,
          `数量: ${form.quantity}`,
          "",
          "联系信息",
          "",
          `姓名: ${form.name}`,
          `邮箱: ${form.email}`,
          "",
          "此致",
          form.name,
        ]
      : [
          "Dear Dream Colour Printing Team,",
          "",
          "Please find my project details below.",
          "",
          "PROJECT DETAILS",
          "",
          `Product Model: ${productType}`,
          `Quantity: ${form.quantity}`,
          "",
          "CONTACT DETAILS",
          "",
          `Name: ${form.name}`,
          `Email: ${form.email}`,
          "",
          "Best regards,",
          form.name,
        ]
  ).join("\r\n");
  const mailto = `mailto:hello@dreamcolourprint.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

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
    setCopyFailed(false);
    setForm((current) => ({ ...current, [field]: value }));
  };

  const copyBody = () => {
    setCopyFailed(false);
    if (!navigator.clipboard?.writeText) {
      setCopyFailed(true);
      return;
    }
    void navigator.clipboard.writeText(body).catch(() => setCopyFailed(true));
  };

  return (
    <div className="contact-minimal-page">
      <div className="contact-minimal-image" aria-hidden="true">
        <img src={PAPER_MATERIAL_SAMPLE_IMAGE} alt="" />
      </div>

      <section className="contact-minimal-panel px-6 py-32 md:px-10 md:py-44">
        <form
          className="contact-minimal-table"
          aria-label={copy.contactPage.eyebrow}
          onSubmit={(event) => event.preventDefault()}
        >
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
          <div className="border-t border-white/35 p-5 text-white">
            <p className="text-sm leading-relaxed">
              {language === "zh"
                ? "填写以上信息后发送邮件，或直接通过以下邮箱联系我们。"
                : "Complete the details above to send an email, or contact us directly at:"}
            </p>
            <a
              className="mt-2 inline-block break-all text-base underline underline-offset-4"
              href="mailto:hello@dreamcolourprint.com"
            >
              hello@dreamcolourprint.com
            </a>
            <a
              className="mono mt-5 flex min-h-12 items-center justify-center bg-white px-5 py-3 text-center text-sm uppercase text-black transition-colors hover:bg-black hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              href={mailto}
              onClick={copyBody}
            >
              {language === "zh" ? "复制邮件并发送" : "Copy and send email"}
            </a>
            {copyFailed && (
              <p role="alert" className="mt-3 text-sm">
                {language === "zh"
                  ? "浏览器未允许复制，请检查剪贴板权限。"
                  : "Copying was blocked. Please check your browser clipboard permissions."}
              </p>
            )}
          </div>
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
