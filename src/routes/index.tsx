import { createFileRoute, Link } from "@tanstack/react-router";

import { PartnerLogoCarousel } from "../components/PartnerLogoCarousel";
import { MapRevealWindow } from "../components/MapRevealWindow";
import { SelectedWorkCarousel } from "../components/SelectedWorkCarousel";
import { ScrollBookHero } from "../components/ScrollBookHero";
import { bookFlipFrameUrl } from "../lib/bookFlipFrames";
import { absoluteUrl } from "../lib/seo";
import {
  CAPACITY_ROWS,
  CERTIFICATIONS,
  COMPANY_FACTS,
  HOMEPAGE_FLAGSHIP_METRICS,
  HOMEPAGE_SHOWCASE_FRAMES,
  NPD_POINTS,
  PAPER_MATERIAL_SAMPLE_IMAGE,
  PRESS_FLEET_TOTAL,
  SMART_IDEAS,
} from "../data/dreamContent";
import { DATA_TRANSLATIONS, translateValue, useCopy, useI18n } from "../lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dream Colour Printing — Children's book manufacturing in Guangdong" },
      {
        name: "description",
        content:
          "Dream Colour Printing manufactures children's books, novelty formats, paper engineering, special finishing and packaging for international publishing teams.",
      },
      { property: "og:title", content: "Dream Colour Printing" },
      {
        property: "og:description",
        content:
          "Children's book manufacturing, paper engineering, special binding and finishing in Guangdong.",
      },
      { property: "og:url", content: absoluteUrl("/") },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/") },
      { rel: "preload", as: "image", href: bookFlipFrameUrl(0) },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const copy = useCopy();
  const { language } = useI18n();

  return (
    <>
      <ScrollBookHero />

      <section className="border-t border-border/40">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-6 py-28 md:grid-cols-12 md:px-10 md:py-40">
          <p className="chapter-num md:col-span-2">{copy.home.manifesto.eyebrow}</p>
          <div className="md:col-span-8 md:col-start-4">
            <p className="cmyk-title display max-w-4xl text-[clamp(1.95rem,4vw,4.5rem)] leading-none">
              {copy.home.manifesto.title}
            </p>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/70">
              {copy.home.manifesto.body}
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 bg-card">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-5">
            <p className="chapter-num">{copy.home.narrative.eyebrow}</p>
            <h2 className="cmyk-title display mt-5 text-[clamp(2rem,4.2vw,4.25rem)] leading-none">
              {copy.home.narrative.title}
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="text-base leading-relaxed text-foreground/74">
              {copy.home.narrative.body}
            </p>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {HOMEPAGE_FLAGSHIP_METRICS.map((metric) => {
                const translated =
                  language === "zh"
                    ? DATA_TRANSLATIONS.homepageFlagshipMetrics[metric.value]
                    : null;

                return (
                  <article key={metric.value} className="border border-border/55 bg-background p-5">
                    <p className="display text-4xl text-ink-yellow">{metric.value}</p>
                    <p className="mono mt-3 text-[10px] uppercase text-muted-foreground">
                      {translated?.label ?? metric.label}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-foreground/64">
                      {translated?.note ?? metric.note}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <div className="grid gap-px bg-border/40 md:grid-cols-4">
            {COMPANY_FACTS.map((fact, index) => (
              <article key={fact.label} className="bg-background p-7">
                <span
                  className="block h-1 w-10"
                  style={{
                    background: [
                      "var(--ink-cyan)",
                      "var(--ink-magenta)",
                      "var(--ink-yellow)",
                      "var(--ink-vermilion)",
                    ][index],
                  }}
                />
                <p className="display mt-8 text-4xl md:text-5xl">{fact.value}</p>
                <p className="mono mt-3 text-[10px] uppercase text-muted-foreground">
                  {language === "zh"
                    ? (DATA_TRANSLATIONS.companyFacts[fact.label]?.label ?? fact.label)
                    : fact.label}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-foreground/65">
                  {language === "zh"
                    ? (DATA_TRANSLATIONS.companyFacts[fact.label]?.note ?? fact.note)
                    : fact.note}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-28 md:grid-cols-12 md:px-10 md:py-36">
          <div className="md:col-span-4">
            <p className="chapter-num">{copy.home.capabilities.eyebrow}</p>
            <h2 className="cmyk-title display mt-5 max-w-md text-[clamp(2.1rem,4.2vw,4.25rem)] leading-none">
              {copy.home.capabilities.title}
            </h2>
            <p className="mt-7 max-w-sm text-foreground/70">{copy.home.capabilities.body}</p>
            <Link
              to="/capabilities"
              className="mono mt-8 inline-flex border-b border-foreground/40 pb-1 text-[10px] uppercase"
            >
              {copy.common.viewCapabilities}
            </Link>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <div className="mb-8 border border-border/50 bg-card p-6">
              <p className="chapter-num">{copy.capabilities.pressFleet}</p>
              <div className="mt-5 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="display text-5xl text-ink-yellow">{PRESS_FLEET_TOTAL.value}</p>
                  <p className="mono mt-2 text-[10px] uppercase text-muted-foreground">
                    {language === "zh"
                      ? DATA_TRANSLATIONS.pressFleetTotal.label
                      : PRESS_FLEET_TOTAL.label}
                  </p>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-foreground/68">
                  {language === "zh"
                    ? DATA_TRANSLATIONS.pressFleetTotal.note
                    : PRESS_FLEET_TOTAL.note}
                </p>
              </div>
            </div>
            <div className="grid gap-px bg-border/40 sm:grid-cols-2">
              {CAPACITY_ROWS.slice(0, 6).map((row) => (
                <div key={row.product} className="flex items-end justify-between gap-6 bg-card p-6">
                  <div>
                    <p className="text-sm text-foreground/80">
                      {translateValue(language, DATA_TRANSLATIONS.capacityProducts, row.product)}
                    </p>
                    <p className="mono mt-2 text-[10px] uppercase text-muted-foreground">
                      {translateValue(language, DATA_TRANSLATIONS.units, row.unit)}
                    </p>
                  </div>
                  <p className="display text-4xl text-ink-yellow">{row.capacity}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {NPD_POINTS.map((point) => (
                <p
                  key={point}
                  className="border-l border-border/70 pl-4 text-sm text-foreground/70"
                >
                  {translateValue(language, DATA_TRANSLATIONS.npdPoints, point)}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <div className="mb-12 max-w-4xl">
            <p className="chapter-num">{copy.home.showcase.eyebrow}</p>
            <h2 className="cmyk-title display mt-5 text-[clamp(2rem,4.2vw,4.25rem)] leading-none">
              {copy.home.showcase.title}
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {HOMEPAGE_SHOWCASE_FRAMES.map((frame) => {
              const translated =
                language === "zh" ? DATA_TRANSLATIONS.homepageShowcaseFrames[frame.id] : null;

              return (
                <article key={frame.id} className="overflow-hidden border border-border/55 bg-card">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={frame.image}
                      alt={translated?.title ?? frame.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="display text-3xl leading-tight">
                      {translated?.title ?? frame.title}
                    </h3>
                    <p className="mt-5 text-sm leading-relaxed text-foreground/68">
                      {translated?.body ?? frame.body}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 bg-card">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="chapter-num">{copy.home.work.eyebrow}</p>
              <h2 className="cmyk-title display mt-5 text-[clamp(2.1rem,4.2vw,4.25rem)] leading-none">
                {copy.home.work.title}
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="mono hidden border-b border-foreground/40 pb-1 text-[10px] uppercase md:inline-flex"
            >
              {copy.common.allWork}
            </Link>
          </div>

          <SelectedWorkCarousel />
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="grid md:grid-cols-2">
          <div className="px-6 py-24 md:px-10 md:py-32">
            <p className="chapter-num">{copy.home.materials.eyebrow}</p>
            <h2 className="cmyk-title display mt-5 max-w-lg text-[clamp(2rem,3.8vw,3.75rem)] leading-none">
              {copy.home.materials.title}
            </h2>
            <div className="mt-10 space-y-4">
              {SMART_IDEAS.slice(0, 4).map((idea) => (
                <p
                  key={idea}
                  className="max-w-xl border-l border-border/70 pl-4 text-sm leading-relaxed text-foreground/70"
                >
                  {translateValue(language, DATA_TRANSLATIONS.smartIdeas, idea)}
                </p>
              ))}
            </div>
          </div>

          <div className="relative min-h-[520px] overflow-hidden border-t border-border/40 md:border-l md:border-t-0">
            <img
              src={PAPER_MATERIAL_SAMPLE_IMAGE}
              alt={copy.aria.paperMaterials}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
              <p className="chapter-num">{copy.common.certifications}</p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-foreground/80">
                {CERTIFICATIONS.slice(0, 7).join(" / ")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-5">
            <p className="chapter-num">{copy.common.partners}</p>
            <h2 className="cmyk-title display mt-5 text-[clamp(2rem,3.8vw,3.75rem)] leading-none">
              {copy.home.partners.title}
            </h2>
          </div>
          <PartnerLogoCarousel className="md:col-span-6 md:col-start-7" />
        </div>
      </section>

      <MapRevealWindow />

      <section className="border-t border-border/40 bg-card">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-7">
            <p className="chapter-num">{copy.common.contact}</p>
            <h2 className="cmyk-title display mt-5 text-[clamp(2.1rem,4.2vw,4.25rem)] leading-none">
              {copy.home.contact.title}
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {copy.home.contact.location}
            </p>
            <Link
              to="/contact"
              className="contact-hover-link mono mt-8 inline-flex border-b border-foreground/40 pb-1 text-[10px] uppercase transition-colors hover:border-ink-yellow hover:text-ink-yellow"
            >
              {copy.common.startProject}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
