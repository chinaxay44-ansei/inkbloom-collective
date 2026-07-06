import { createFileRoute, Link } from "@tanstack/react-router";

import {
  ADVANCED_EQUIPMENT_FEATURES,
  AUTOMATED_ASSEMBLY_LINES,
  CAPABILITY_GROUPS,
  CAPACITY_ROWS,
  EDGE_PRINTING_FEATURES,
  HEIDELBERG_PRESS_FLEET,
  INVESTMENT_LINES,
  NPD_POINTS,
  PRESS_FLEET_TOTAL,
  PROTOTYPING_STATS,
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
          "Board books, novelty formats, Heidelberg press capacity, custom assembly lines, samples, binding, finishing and packaging at Dream Colour Printing.",
      },
      { property: "og:title", content: "Capabilities — Dream Colour Printing" },
      {
        property: "og:description",
        content:
          "Heidelberg press fleet, monthly capacity, five custom assembly lines, NPD speed, edge printing and special finishing capability.",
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
  const pressTotalLabel =
    language === "zh" ? DATA_TRANSLATIONS.pressFleetTotal.label : PRESS_FLEET_TOTAL.label;
  const pressTotalNote =
    language === "zh" ? DATA_TRANSLATIONS.pressFleetTotal.note : PRESS_FLEET_TOTAL.note;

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
            <p className="chapter-num">{copy.capabilities.scaleEyebrow}</p>
            <h2 className="display cmyk-title mt-5 text-[clamp(2.25rem,4.2vw,4.4rem)] leading-none">
              {copy.capabilities.scaleTitle}
            </h2>
            <p className="mt-8 text-sm leading-relaxed text-foreground/68">
              {copy.capabilities.scaleBody}
            </p>
            <div className="mt-10 border border-border/55 bg-background p-6">
              <p className="display text-6xl text-ink-yellow">{PRESS_FLEET_TOTAL.value}</p>
              <p className="mono mt-3 text-[10px] uppercase text-muted-foreground">
                {pressTotalLabel}
              </p>
              <p className="mt-5 text-sm leading-relaxed text-foreground/68">{pressTotalNote}</p>
            </div>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <div className="mb-6 flex items-end justify-between gap-4">
              <p className="chapter-num">{copy.capabilities.pressFleet}</p>
              <p className="mono text-[10px] uppercase text-muted-foreground">
                {copy.capabilities.sourceMachineList}
              </p>
            </div>
            <div className="grid gap-5">
              {HEIDELBERG_PRESS_FLEET.map((press) => {
                const translated =
                  language === "zh" ? DATA_TRANSLATIONS.heidelbergPressFleet[press.id] : null;

                return (
                  <article key={press.id} className="border border-border/55 bg-background p-6">
                    <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr]">
                      <div>
                        <p className="mono text-[10px] uppercase text-muted-foreground">
                          {press.name}
                        </p>
                        <h3 className="display mt-3 text-4xl leading-none">{press.model}</h3>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Metric label="Speed" value={press.speed} />
                        <Metric label="Monthly" value={press.monthlyCapacity} />
                        <Metric label="Max sheet" value={press.maxSize} />
                        <Metric label="Min sheet" value={press.minSize} />
                      </div>
                    </div>
                    <p className="mt-6 max-w-3xl text-sm leading-relaxed text-foreground/70">
                      {translated?.role ?? press.role}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="chapter-num">{copy.capabilities.assemblyEyebrow}</p>
            <h2 className="display cmyk-title mt-5 text-[clamp(2.25rem,4.2vw,4.4rem)] leading-none">
              {copy.capabilities.assemblyTitle}
            </h2>
            <p className="mt-8 text-sm leading-relaxed text-foreground/68">
              {copy.capabilities.assemblyBody}
            </p>
            <div className="mt-8 border-l border-border/70 pl-5">
              <p className="chapter-num">{copy.capabilities.speedEyebrow}</p>
              <h3 className="display mt-4 text-3xl leading-tight">
                {copy.capabilities.speedTitle}
              </h3>
              <p className="mt-5 text-sm leading-relaxed text-foreground/68">
                {copy.capabilities.speedBody}
              </p>
            </div>
            <div className="mt-10 border border-dashed border-border/70 p-6">
              <p className="chapter-num">{copy.capabilities.mediaFrame}</p>
              <div className="mt-12 grid grid-cols-5 gap-2" aria-hidden="true">
                {AUTOMATED_ASSEMBLY_LINES.map((line) => (
                  <span
                    key={line.id}
                    className="h-24 border border-border/50"
                    style={{
                      background:
                        "linear-gradient(180deg, rgb(255 255 255 / 0.12), rgb(255 255 255 / 0.02))",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-5 md:col-span-7 md:col-start-6">
            {AUTOMATED_ASSEMBLY_LINES.map((line) => {
              const translated =
                language === "zh" ? DATA_TRANSLATIONS.automatedAssemblyLines[line.id] : null;

              return (
                <article key={line.id} className="border border-border/55 bg-card p-6">
                  <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="mono text-[10px] uppercase text-muted-foreground">
                        {line.line}
                      </p>
                      <h3 className="display mt-3 text-3xl leading-tight">{line.model}</h3>
                      <p className="mt-3 text-sm text-foreground/78">
                        {translated?.process ?? line.process}
                      </p>
                    </div>
                    <div className="grid min-w-[220px] gap-3 text-right sm:grid-cols-2 md:text-left">
                      <Metric label="Speed" value={line.speed} />
                      <Metric label="Monthly" value={line.monthlyCapacity} />
                    </div>
                  </div>
                  <div className="mt-6 grid gap-4 border-t border-border/50 pt-5 sm:grid-cols-2">
                    <p className="text-sm text-foreground/64">
                      <span className="mono text-[10px] uppercase text-muted-foreground">Max</span>
                      <br />
                      {line.maxSize}
                    </p>
                    <p className="text-sm text-foreground/64">
                      <span className="mono text-[10px] uppercase text-muted-foreground">Min</span>
                      <br />
                      {line.minSize}
                    </p>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-foreground/70">
                    {translated?.role ?? line.role}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 bg-card px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="chapter-num">{copy.capabilities.edgeEyebrow}</p>
            <h2 className="display cmyk-title mt-5 text-[clamp(2.25rem,4.2vw,4.4rem)] leading-none">
              {copy.capabilities.edgeTitle}
            </h2>
            <p className="mt-8 text-sm leading-relaxed text-foreground/68">
              {copy.capabilities.edgeBody}
            </p>
            <div className="mt-10 grid gap-3">
              {EDGE_PRINTING_FEATURES.map((feature) => {
                const translated =
                  language === "zh" ? DATA_TRANSLATIONS.edgePrintingFeatures[feature.id] : null;

                return (
                  <p
                    key={feature.id}
                    className="border-l border-border/70 pl-4 text-sm leading-relaxed text-foreground/70"
                  >
                    <span className="text-foreground">{translated?.title ?? feature.title}</span>
                    <br />
                    {translated?.body ?? feature.body}
                  </p>
                );
              })}
            </div>
          </div>
          <div className="grid gap-5 md:col-span-7 md:col-start-6">
            {ADVANCED_EQUIPMENT_FEATURES.map((feature) => {
              const translated =
                language === "zh" ? DATA_TRANSLATIONS.advancedEquipmentFeatures[feature.id] : null;

              return (
                <article key={feature.id} className="border border-border/55 bg-background p-6">
                  <div className="grid gap-6 md:grid-cols-[0.75fr_1.25fr]">
                    <div>
                      <p className="display text-5xl text-ink-yellow">{feature.stat}</p>
                      <p className="mono mt-3 text-[10px] uppercase text-muted-foreground">
                        {translated?.statLabel ?? feature.statLabel}
                      </p>
                    </div>
                    <div>
                      <p className="chapter-num">{translated?.eyebrow ?? feature.eyebrow}</p>
                      <h3 className="display mt-4 text-3xl leading-tight">
                        {translated?.title ?? feature.title}
                      </h3>
                      <p className="mt-5 text-sm leading-relaxed text-foreground/68">
                        {translated?.body ?? feature.body}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="chapter-num">{copy.capabilities.capacity}</p>
              <h2 className="display mt-5 text-[clamp(2rem,4vw,3.9rem)] leading-none">
                {language === "zh" ? "产品月产能。" : "Product monthly capacity."}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              {copy.capabilities.productCapacityNote}
            </p>
          </div>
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
          <div className="grid gap-5 md:grid-cols-3">
            {CAPABILITY_GROUPS.map((item) => (
              <article key={item.title} className="border border-border/55 bg-background p-7">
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
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="chapter-num">{copy.capabilities.npd}</p>
            <h2 className="display cmyk-title mt-5 text-[clamp(2rem,4vw,3.9rem)] leading-none">
              {copy.capabilities.npdTitle}
            </h2>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {copy.capabilities.npdBody}
            </p>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <div className="grid gap-5 md:grid-cols-3">
              {PROTOTYPING_STATS.map((stat) => {
                const translated =
                  language === "zh" ? DATA_TRANSLATIONS.prototypingStats[stat.value] : null;

                return (
                  <article key={stat.value} className="border border-border/55 bg-card p-6">
                    <p className="display text-5xl text-ink-yellow">{stat.value}</p>
                    <p className="mono mt-3 text-[10px] uppercase text-muted-foreground">
                      {translated?.label ?? stat.label}
                    </p>
                    <p className="mt-5 text-sm leading-relaxed text-foreground/68">
                      {translated?.note ?? stat.note}
                    </p>
                  </article>
                );
              })}
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {NPD_POINTS.map((point) => (
                <p
                  key={point}
                  className="border-l border-border/70 pl-4 text-sm text-foreground/72"
                >
                  {translateValue(language, DATA_TRANSLATIONS.npdPoints, point)}
                </p>
              ))}
            </div>
          </div>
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
            <div className="mt-10 border border-dashed border-border/70 p-6">
              <p className="chapter-num">{copy.malaysia.mediaLabel}</p>
              <div
                className="mt-12 aspect-[16/8] border border-border/45"
                aria-hidden="true"
                style={{
                  background:
                    "linear-gradient(135deg, rgb(0 181 226 / 0.12), transparent 36%), linear-gradient(315deg, rgb(255 212 0 / 0.14), transparent 42%), rgb(255 255 255 / 0.03)",
                }}
              />
            </div>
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

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <p className="text-sm text-foreground/78">
      <span className="mono text-[10px] uppercase text-muted-foreground">{label}</span>
      <br />
      {value}
    </p>
  );
}
