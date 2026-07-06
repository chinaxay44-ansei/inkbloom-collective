import { createFileRoute, Link } from "@tanstack/react-router";

import { PartnerLogoCarousel } from "../components/PartnerLogoCarousel";
import {
  CERTIFICATIONS,
  COMPANY_FACTS,
  CRAFT_FEATURES,
  CULTURE_MOMENTS,
  FUTURE_FORMATS,
  PROCESS_IMAGES,
  SMART_IDEAS,
} from "../data/dreamContent";
import { DATA_TRANSLATIONS, translateValue, useCopy, useI18n } from "../lib/i18n";
import { absoluteUrl } from "../lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Journey — Dream Colour Printing" },
      {
        name: "description",
        content:
          "Dream Colour Printing's journey, factory culture, certified production, material thinking and future paper-led book formats.",
      },
      { property: "og:title", content: "Journey — Dream Colour Printing" },
      {
        property: "og:description",
        content:
          "A human factory story across leadership, culture, children's book manufacturing, sustainability and future formats.",
      },
      { property: "og:url", content: absoluteUrl("/about") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/about") }],
  }),
  component: AboutPage,
});

function AboutPage() {
  const copy = useCopy();
  const { language } = useI18n();

  return (
    <>
      <section className="px-6 pt-36 pb-20 md:px-10 md:pt-52 md:pb-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="chapter-num">{copy.about.eyebrow}</p>
            <h1 className="display mt-6 text-[clamp(2.75rem,6.4vw,6.25rem)] leading-none">
              {copy.about.title}
            </h1>
          </div>
          <div className="md:col-span-4 md:col-start-9 md:self-end">
            <p className="text-lg leading-relaxed text-foreground/72">{copy.about.intro}</p>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[520px] overflow-hidden">
            <img
              src={PROCESS_IMAGES.office}
              alt={copy.aria.office}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex items-center px-6 py-20 md:px-10 md:py-28">
            <div className="max-w-xl">
              <p className="chapter-num">{copy.about.focusEyebrow}</p>
              <h2 className="display mt-5 text-[clamp(2rem,4vw,3.9rem)] leading-none">
                {copy.about.focusTitle}
              </h2>
              <p className="mt-8 leading-relaxed text-foreground/70">{copy.about.focusBody}</p>
              <Link
                to="/capabilities"
                className="mono mt-8 inline-flex border-b border-foreground/40 pb-1 text-[10px] uppercase"
              >
                {copy.about.productionScope}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <div className="grid gap-px bg-border/40 md:grid-cols-4">
            {COMPANY_FACTS.map((fact) => (
              <article key={fact.label} className="bg-background p-7">
                <p className="display text-4xl md:text-5xl">{fact.value}</p>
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

      <section className="border-t border-border/40 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="chapter-num">{copy.about.wellbeingEyebrow}</p>
            <h2 className="display cmyk-title mt-5 text-[clamp(2.25rem,4.2vw,4.4rem)] leading-none">
              {copy.about.wellbeingTitle}
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="text-base leading-relaxed text-foreground/74">
              {copy.about.wellbeingBody}
            </p>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {CRAFT_FEATURES.map((feature) => {
                const translated =
                  language === "zh" ? DATA_TRANSLATIONS.craftFeatures[feature.id] : null;

                return (
                  <article key={feature.id} className="border border-border/55 bg-card p-5">
                    <h3 className="display text-2xl leading-tight">
                      {translated?.title ?? feature.title}
                    </h3>
                    <p className="mt-5 text-sm leading-relaxed text-foreground/68">
                      {translated?.body ?? feature.body}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-[1600px] gap-6 md:grid-cols-2">
          {CULTURE_MOMENTS.map((moment) => {
            const translated =
              language === "zh" ? DATA_TRANSLATIONS.cultureMoments[moment.id] : null;
            const title = translated?.title ?? moment.title;
            const body = translated?.body ?? moment.body;

            return (
              <article key={moment.id} className="overflow-hidden border border-border/55 bg-card">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={moment.image}
                    alt={title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="block h-1 w-10" style={{ backgroundColor: moment.accent }} />
                  <h3 className="display mt-7 text-3xl leading-tight">{title}</h3>
                  <p className="mt-5 text-sm leading-relaxed text-foreground/68">{body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-t border-border/40 bg-card px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="chapter-num">{copy.malaysia.eyebrow}</p>
            <h2 className="display cmyk-title mt-5 text-[clamp(2.25rem,4.2vw,4.4rem)] leading-none">
              {copy.malaysia.title}
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="text-sm leading-relaxed text-foreground/72">{copy.malaysia.body}</p>
            <div className="mt-8 grid gap-3">
              {copy.malaysia.points.map((point) => (
                <p
                  key={point}
                  className="border-l border-border/70 pl-4 text-sm text-foreground/70"
                >
                  {point}
                </p>
              ))}
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <div className="border border-dashed border-border/70 p-5">
                <p className="chapter-num">{copy.malaysia.mediaLabel}</p>
                <div
                  className="mt-10 aspect-[4/3] border border-border/45"
                  aria-hidden="true"
                  style={{
                    background:
                      "linear-gradient(135deg, rgb(0 181 226 / 0.12), transparent 40%), rgb(255 255 255 / 0.03)",
                  }}
                />
              </div>
              <div className="border border-dashed border-border/70 p-5">
                <p className="chapter-num">{copy.common.compliance}</p>
                <div
                  className="mt-10 aspect-[4/3] border border-border/45"
                  aria-hidden="true"
                  style={{
                    background:
                      "linear-gradient(135deg, rgb(255 212 0 / 0.14), transparent 40%), rgb(255 255 255 / 0.03)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 bg-card">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-4">
            <p className="chapter-num">{copy.common.partners}</p>
            <h2 className="display mt-5 text-[clamp(2rem,4vw,3.9rem)] leading-none">
              {copy.about.partnersTitle}
            </h2>
          </div>
          <PartnerLogoCarousel className="md:col-span-7 md:col-start-6" />
        </div>
      </section>

      <section
        id="sustainability"
        className="border-t border-border/40 px-6 py-24 md:px-10 md:py-32"
      >
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="chapter-num">{copy.sustainability.eyebrow}</p>
            <h2 className="display cmyk-title mt-5 text-[clamp(2.25rem,4.2vw,4.4rem)] leading-none">
              {copy.sustainability.title}
            </h2>
            <p className="mt-8 text-sm leading-relaxed text-foreground/68">
              {copy.sustainability.intro}
            </p>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <p className="chapter-num">{copy.common.certifications}</p>
            <div className="mt-8 grid gap-px bg-border/40 sm:grid-cols-2 lg:grid-cols-3">
              {CERTIFICATIONS.map((cert) => (
                <p key={cert} className="bg-background p-5 text-base text-foreground/86">
                  {cert}
                </p>
              ))}
            </div>
            <div className="mt-10 grid gap-px bg-border/40 md:grid-cols-2">
              <p className="bg-background p-7 text-sm leading-relaxed text-foreground/72">
                {copy.sustainability.proofOne}
              </p>
              <p className="bg-background p-7 text-sm leading-relaxed text-foreground/72">
                {copy.sustainability.proofTwo}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="future-markets" className="border-t border-border/40 bg-card">
        <div className="grid md:grid-cols-2">
          <div className="px-6 py-24 md:px-10 md:py-32">
            <p className="chapter-num">{copy.future.eyebrow}</p>
            <h2 className="display cmyk-title mt-5 text-[clamp(2.25rem,4.2vw,4.4rem)] leading-none">
              {copy.future.title}
            </h2>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-foreground/68">
              {copy.future.intro}
            </p>
            <div className="mt-10 space-y-4">
              {SMART_IDEAS.map((idea) => (
                <p
                  key={idea}
                  className="border-l border-border/70 pl-4 text-sm leading-relaxed text-foreground/72"
                >
                  {translateValue(language, DATA_TRANSLATIONS.smartIdeas, idea)}
                </p>
              ))}
            </div>
          </div>
          <div className="relative min-h-[520px] overflow-hidden border-t border-border/40 md:border-l md:border-t-0">
            <img
              src={PROCESS_IMAGES.samples}
              alt={copy.aria.samples}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
        <div className="mx-auto max-w-[1600px] px-6 pb-24 md:px-10 md:pb-32">
          <p className="chapter-num">{copy.future.directions}</p>
          <div className="mt-10 grid gap-px bg-border/40 md:grid-cols-4">
            {FUTURE_FORMATS.map((format) => (
              <article key={format.title} className="bg-background p-7">
                <h3 className="display text-3xl leading-tight">
                  {language === "zh"
                    ? (DATA_TRANSLATIONS.futureFormats[format.title]?.title ?? format.title)
                    : format.title}
                </h3>
                <p className="mt-6 text-sm leading-relaxed text-foreground/68">
                  {language === "zh"
                    ? (DATA_TRANSLATIONS.futureFormats[format.title]?.body ?? format.body)
                    : format.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-8 md:grid-cols-12">
          <h2 className="display md:col-span-7 text-[clamp(2rem,4vw,3.9rem)] leading-none">
            {copy.about.briefTitle}
          </h2>
          <div className="md:col-span-4 md:col-start-9">
            <p className="text-sm leading-relaxed text-foreground/68">{copy.about.briefBody}</p>
            <Link
              to="/contact"
              className="mono contact-hover-link mt-8 inline-flex border-b border-foreground/40 pb-1 text-[10px] uppercase"
            >
              {copy.common.startProject}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
