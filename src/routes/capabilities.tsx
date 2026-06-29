import { createFileRoute, Link } from "@tanstack/react-router";

import {
  CAPABILITY_GROUPS,
  CAPACITY_ROWS,
  FACTORY_VISUALS,
  INVESTMENT_LINES,
  NPD_POINTS,
  PROCESS_IMAGES,
} from "../data/dreamContent";
import { DATA_TRANSLATIONS, translateValue, useCopy, useI18n } from "../lib/i18n";
import { absoluteUrl } from "../lib/seo";

export const Route = createFileRoute("/capabilities")({
  head: () => ({
    meta: [
      { title: "Capabilities — Dream Colour Printing" },
      {
        name: "description",
        content:
          "Board books, novelty formats, samples, printing, binding, paper engineering, finishing and packaging at Dream Colour Printing.",
      },
      { property: "og:title", content: "Capabilities — Dream Colour Printing" },
      {
        property: "og:description",
        content:
          "Production scope, monthly capacity, NPD speed, adapted equipment and special finishing capability.",
      },
      { property: "og:url", content: absoluteUrl("/capabilities") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/capabilities") }],
  }),
  component: CapabilitiesPage,
});

function CapabilitiesPage() {
  const copy = useCopy();
  const { language } = useI18n();

  return (
    <>
      <section className="px-6 pt-36 pb-20 md:px-10 md:pt-52 md:pb-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="chapter-num">{copy.capabilities.eyebrow}</p>
            <h1 className="display mt-6 text-[clamp(2.75rem,6.4vw,6.25rem)] leading-none">
              {copy.capabilities.title}
            </h1>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-foreground/72 md:col-span-3 md:col-start-10 md:self-end">
            {copy.capabilities.intro}
          </p>
        </div>
      </section>

      <section className="border-t border-border/40 bg-card px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="chapter-num">{copy.capabilities.factoryEyebrow}</p>
            <h2 className="display fluid-reactive mt-5 text-[clamp(2.25rem,4.2vw,4.4rem)] leading-none">
              {copy.capabilities.factoryTitle}
            </h2>
            <p className="mt-8 text-sm leading-relaxed text-foreground/68">
              {copy.capabilities.factoryBody}
            </p>
          </div>
          <div className="grid gap-px bg-border/40 md:col-span-7 md:col-start-6 md:grid-cols-2">
            {FACTORY_VISUALS.map((item) => {
              const translated =
                language === "zh" ? DATA_TRANSLATIONS.factoryVisuals[item.id] : null;
              const title = translated?.title ?? item.title;
              const body = translated?.body ?? item.body;

              return (
                <article key={item.id} className="bg-background">
                  <div className="relative aspect-[16/11] overflow-hidden">
                    {item.videoSrc ? (
                      <video
                        className="absolute inset-0 h-full w-full object-cover"
                        poster={item.poster}
                        muted
                        loop
                        playsInline
                        autoPlay
                      >
                        <source src={item.videoSrc} />
                      </video>
                    ) : (
                      <img
                        src={item.image}
                        alt={title}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="p-7">
                    <h3 className="display text-3xl leading-tight">{title}</h3>
                    <p className="mt-5 text-sm leading-relaxed text-foreground/68">{body}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <p className="chapter-num">{copy.capabilities.capacity}</p>
          <div className="mt-10 grid gap-px bg-border/40 md:grid-cols-4">
            {CAPACITY_ROWS.map((row) => (
              <div key={row.product} className="bg-background p-6">
                <p className="display text-4xl text-ink-yellow">{row.capacity}</p>
                <p className="mt-5 text-lg text-foreground">
                  {translateValue(language, DATA_TRANSLATIONS.capacityProducts, row.product)}
                </p>
                <p className="mono mt-2 text-[10px] uppercase text-muted-foreground">
                  {translateValue(language, DATA_TRANSLATIONS.units, row.unit)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 bg-card">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <div className="grid gap-px bg-border/40 md:grid-cols-3">
            {CAPABILITY_GROUPS.map((item) => (
              <article key={item.title} className="group overflow-hidden bg-background">
                <img
                  src={item.image}
                  alt={
                    language === "zh"
                      ? (DATA_TRANSLATIONS.capabilityGroups[item.title]?.title ?? item.title)
                      : item.title
                  }
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="p-7">
                  <h2 className="display text-3xl">
                    {language === "zh"
                      ? (DATA_TRANSLATIONS.capabilityGroups[item.title]?.title ?? item.title)
                      : item.title}
                  </h2>
                  <p className="mt-5 text-sm leading-relaxed text-foreground/68">
                    {language === "zh"
                      ? (DATA_TRANSLATIONS.capabilityGroups[item.title]?.body ?? item.body)
                      : item.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[520px] overflow-hidden">
            <img
              src={PROCESS_IMAGES.printing}
              alt={copy.aria.printing}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="px-6 py-24 md:px-10 md:py-32">
            <p className="chapter-num">{copy.capabilities.npd}</p>
            <h2 className="display mt-5 text-[clamp(2rem,4vw,3.9rem)] leading-none">
              {copy.capabilities.npdTitle}
            </h2>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {NPD_POINTS.map((point) => (
                <p
                  key={point}
                  className="border-l border-border/70 pl-4 text-sm text-foreground/72"
                >
                  {translateValue(language, DATA_TRANSLATIONS.npdPoints, point)}
                </p>
              ))}
            </div>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {copy.capabilities.npdBody}
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="chapter-num">{copy.capabilities.investment}</p>
            <h2 className="display mt-5 text-[clamp(2rem,4vw,3.9rem)] leading-none">
              {copy.capabilities.investmentTitle}
            </h2>
          </div>
          <div className="space-y-5 md:col-span-7 md:col-start-6">
            {INVESTMENT_LINES.map((line) => (
              <p
                key={line}
                className="border-t border-border/50 pt-5 text-lg leading-relaxed text-foreground/78"
              >
                {translateValue(language, DATA_TRANSLATIONS.investmentLines, line)}
              </p>
            ))}
            <Link
              to="/contact"
              className="mono inline-flex border-b border-foreground/40 pb-1 text-[10px] uppercase"
            >
              {copy.capabilities.availability}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
