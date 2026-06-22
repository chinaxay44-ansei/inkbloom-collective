import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Dream Colour" },
      {
        name: "description",
        content:
          "Start a project with Dream Colour. Tell us about your book, your timeline, and your market — we'll respond within one business day.",
      },
      { property: "og:title", content: "Contact — Dream Colour" },
      { property: "og:description", content: "Start a project. One form, one human, one business day." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Required").max(120),
  company: z.string().trim().min(1, "Required").max(160),
  email: z.string().trim().email("Enter a valid email").max(255),
  country: z.string().trim().min(1, "Required").max(80),
  projectType: z.string().min(1, "Required"),
  quantity: z.string().max(80).optional(),
  timeline: z.string().max(120).optional(),
  sustainability: z.string().max(280).optional(),
  message: z.string().trim().min(1, "Required").max(2000),
});

type FormState = z.infer<typeof schema>;

const PROJECT_TYPES = ["Children's", "Pop-up / Novelty", "Board book", "Coffee-table", "Luxury packaging", "Gift set", "Religious", "Other"];

function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: "", company: "", email: "", country: "",
    projectType: "", quantity: "", timeline: "", sustainability: "", message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function update<K extends keyof FormState>(k: K, v: FormState[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const errs: Partial<Record<keyof FormState, string>> = {};
      for (const issue of result.error.issues) {
        errs[issue.path[0] as keyof FormState] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    console.info("[Dream Colour] inquiry submitted", result.data);
    setStatus("sent");
  }

  return (
    <>
      {/* HERO */}
      <section className="px-6 pt-40 pb-16 md:px-12 md:pt-56 md:pb-24">
        <div className="mx-auto max-w-[1600px]">
          <p className="chapter-num">— Contact</p>
          <h1 className="display mt-8 max-w-[18ch] text-[clamp(3rem,8vw,8rem)] leading-[0.92]">
            One form. One human.<br /><span className="italic text-ink-yellow">One business day.</span>
          </h1>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="mx-auto max-w-[1600px] grid gap-16 px-6 py-24 md:grid-cols-12 md:px-12 md:py-32">
          {/* FORM */}
          <div className="md:col-span-7">
            {status === "sent" ? (
              <div className="border border-ink-yellow/40 bg-card p-12">
                <p className="chapter-num text-ink-yellow">— Received</p>
                <h2 className="display mt-4 text-4xl">Thank you.</h2>
                <p className="mt-6 text-foreground/80">
                  We've passed your brief to the regional director closest to you.
                  Expect a personal reply within one business day.
                </p>
                <button onClick={() => setStatus("idle")} className="mono mt-8 inline-flex items-center gap-2 border-b border-foreground/40 pb-1 text-xs uppercase tracking-[0.2em]">
                  Send another →
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-10">
                <Row>
                  <Field label="Your name" required error={errors.name}>
                    <input type="text" value={form.name} onChange={(e) => update("name", e.target.value)} className={inputCls} />
                  </Field>
                  <Field label="Company" required error={errors.company}>
                    <input type="text" value={form.company} onChange={(e) => update("company", e.target.value)} className={inputCls} />
                  </Field>
                </Row>

                <Row>
                  <Field label="Email" required error={errors.email}>
                    <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className={inputCls} />
                  </Field>
                  <Field label="Country / Region" required error={errors.country}>
                    <input type="text" value={form.country} onChange={(e) => update("country", e.target.value)} className={inputCls} />
                  </Field>
                </Row>

                <Field label="Project type" required error={errors.projectType}>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => update("projectType", t)}
                        className={`mono px-4 py-2 text-[10px] uppercase tracking-[0.2em] border transition-colors ${
                          form.projectType === t
                            ? "border-foreground bg-foreground text-background"
                            : "border-border text-foreground/70 hover:border-foreground/70"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </Field>

                <Row>
                  <Field label="Estimated quantity">
                    <input type="text" placeholder="e.g. 25,000" value={form.quantity} onChange={(e) => update("quantity", e.target.value)} className={inputCls} />
                  </Field>
                  <Field label="Timeline">
                    <input type="text" placeholder="e.g. Q2 2026 release" value={form.timeline} onChange={(e) => update("timeline", e.target.value)} className={inputCls} />
                  </Field>
                </Row>

                <Field label="Sustainability requirements">
                  <input type="text" placeholder="FSC, soy inks, plastic-free packaging…" value={form.sustainability} onChange={(e) => update("sustainability", e.target.value)} className={inputCls} />
                </Field>

                <Field label="Tell us about the project" required error={errors.message}>
                  <textarea rows={6} value={form.message} onChange={(e) => update("message", e.target.value)} className={`${inputCls} resize-none`} />
                </Field>

                <button type="submit" className="mono inline-flex items-center gap-3 bg-foreground px-8 py-5 text-[11px] uppercase tracking-[0.25em] text-background hover:bg-ink-yellow transition-colors">
                  Send inquiry →
                </button>
              </form>
            )}
          </div>

          {/* SIDEBAR */}
          <aside className="md:col-span-4 md:col-start-9">
            <div className="border border-border/40 bg-card p-8">
              <p className="chapter-num">— Direct</p>
              <a href="mailto:hello@dreamcolour.example" className="display mt-3 block text-2xl ink-link">
                hello@dreamcolour.example
              </a>
              <p className="mt-3 text-sm text-muted-foreground">
                Routed to the regional director closest to your country code.
              </p>
            </div>

            <div className="mt-8 border border-border/40 p-8">
              <p className="chapter-num">— Or pick a region</p>
              <ul className="mt-4 space-y-3 text-sm">
                {[
                  { r: "Americas", e: "americas@dreamcolour.example", c: "var(--ink-magenta)" },
                  { r: "Europe", e: "europe@dreamcolour.example", c: "var(--ink-cyan)" },
                  { r: "Australia", e: "australia@dreamcolour.example", c: "var(--ink-yellow)" },
                  { r: "Asia", e: "asia@dreamcolour.example", c: "var(--ink-vermilion)" },
                ].map((x) => (
                  <li key={x.r} className="flex items-center justify-between border-b border-border/40 pb-3">
                    <span className="flex items-center gap-3"><span className="h-2 w-2 rounded-full" style={{ background: x.c }} />{x.r}</span>
                    <a href={`mailto:${x.e}`} className="ink-link text-xs text-muted-foreground hover:text-foreground">{x.e}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 p-8">
              <p className="chapter-num">— Address</p>
              <address className="not-italic mt-3 text-sm text-foreground/80 leading-relaxed">
                Dream Colour Printing<br />
                Dongguan, Guangdong<br />
                China
              </address>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

const inputCls =
  "w-full border-0 border-b border-border/60 bg-transparent px-0 py-3 text-base focus:border-foreground focus:outline-none transition-colors placeholder:text-muted-foreground/60";

function Row({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-8 md:grid-cols-2">{children}</div>;
}

function Field({ label, required, error, children }: { label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mono block text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {label} {required && <span className="text-ink-magenta">*</span>}
      </span>
      <div className="mt-3">{children}</div>
      {error && <span className="mono mt-2 block text-[10px] uppercase tracking-[0.2em] text-destructive">{error}</span>}
    </label>
  );
}
