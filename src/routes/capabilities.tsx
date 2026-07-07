import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import {
  ADVANCED_EQUIPMENT_FEATURES,
  AUTOMATED_ASSEMBLY_LINES,
  CAPABILITY_GROUPS,
  CAPACITY_ROWS,
  CERTIFICATIONS,
  EDGE_PRINTING_FEATURES,
  EQUIPMENT_FLEET_FILTERS,
  EQUIPMENT_FLEET_GROUPS,
  FUTURE_FORMATS,
  HEIDELBERG_PRESS_FLEET,
  INVESTMENT_LINES,
  NPD_POINTS,
  PROCESS_IMAGES,
  PRESS_FLEET_TOTAL,
  PROTOTYPING_STATS,
  SMART_IDEAS,
  type EquipmentFleetFilter,
} from "../data/dreamContent";
import { DATA_TRANSLATIONS, translateValue, useCopy, useI18n } from "../lib/i18n";
import { absoluteUrl } from "../lib/seo";

export const Route = createFileRoute("/capabilities")({
  head: () => ({
    meta: [
      { title: "Manufacturing — Dream Colour Printing" },
      {
        name: "description",
        content:
          "Dream Colour Printing manufacturing covers Heidelberg press capacity, custom assembly lines, edge printing, binding, finishing, packaging, NPD, sustainability and Malaysia partner options.",
      },
      { property: "og:title", content: "Manufacturing — Dream Colour Printing" },
      {
        property: "og:description",
        content:
          "Heidelberg press fleet, five custom assembly lines, monthly capacity, white dummies, finishing, packaging, sustainability proof and regional manufacturing options.",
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
            <h1 className="display mt-6 text-[clamp(2rem,4.2vw,4.25rem)] leading-none">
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
            <h2 className="display cmyk-title mt-5 text-[clamp(2rem,4.2vw,4.25rem)] leading-none">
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

      <EquipmentFleetSection />

      <section className="border-t border-border/40 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="chapter-num">{copy.capabilities.assemblyEyebrow}</p>
            <h2 className="display cmyk-title mt-5 text-[clamp(2rem,4.2vw,4.25rem)] leading-none">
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
            <h2 className="display cmyk-title mt-5 text-[clamp(2rem,4.2vw,4.25rem)] leading-none">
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
            <h2 className="display cmyk-title mt-5 text-[clamp(2rem,4.2vw,4.25rem)] leading-none">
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

      <section
        id="sustainability"
        className="border-t border-border/40 px-6 py-24 md:px-10 md:py-32"
      >
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="chapter-num">{copy.sustainability.eyebrow}</p>
            <h2 className="display cmyk-title mt-5 text-[clamp(2rem,4.2vw,4.25rem)] leading-none">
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
                <p key={cert} className="bg-card p-5 text-base text-foreground/86">
                  {cert}
                </p>
              ))}
            </div>
            <div className="mt-10 grid gap-px bg-border/40 md:grid-cols-2">
              <p className="bg-card p-7 text-sm leading-relaxed text-foreground/72">
                {copy.sustainability.proofOne}
              </p>
              <p className="bg-card p-7 text-sm leading-relaxed text-foreground/72">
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
            <h2 className="display cmyk-title mt-5 text-[clamp(2rem,4.2vw,4.25rem)] leading-none">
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

function EquipmentFleetSection() {
  const copy = useCopy();
  const { language } = useI18n();
  const [activeFilter, setActiveFilter] = useState<EquipmentFleetFilter>("All");
  const [activeMachineId, setActiveMachineId] = useState<string>(
    EQUIPMENT_FLEET_GROUPS[0].machines[0].id,
  );

  const visibleGroups =
    activeFilter === "All"
      ? EQUIPMENT_FLEET_GROUPS
      : EQUIPMENT_FLEET_GROUPS.filter((group) => group.filter === activeFilter);
  const visibleMachines = visibleGroups.flatMap((group) =>
    group.machines.map((machine) => ({ group, machine })),
  );
  const activeItem =
    visibleMachines.find(({ machine }) => machine.id === activeMachineId) ?? visibleMachines[0];
  const activeGroupTranslation =
    language === "zh" ? DATA_TRANSLATIONS.equipmentFleetGroups[activeItem.group.id] : null;
  const activeGroupTitle = activeGroupTranslation?.title ?? activeItem.group.title;
  const activeGroupBody = activeGroupTranslation?.body ?? activeItem.group.body;
  const activeCategory = activeGroupTranslation?.category ?? activeItem.group.category;
  const activeRole = language === "zh" ? activeGroupBody : activeItem.machine.role;
  const activeSource =
    language === "zh"
      ? `${copy.capabilities.equipmentFleet.sourcePrefix} ${activeItem.machine.pdfPage}`
      : activeItem.machine.sourceLabel;

  return (
    <section className="border-t border-border/40 bg-background px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="chapter-num">{copy.capabilities.equipmentFleet.eyebrow}</p>
            <h2 className="display cmyk-title mt-5 text-[clamp(2rem,4.2vw,4.25rem)] leading-none">
              {copy.capabilities.equipmentFleet.title}
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-foreground/68 md:col-span-4 md:col-start-9">
            {copy.capabilities.equipmentFleet.body}
          </p>
        </div>

        <div
          className="-mx-6 mt-12 flex gap-2 overflow-x-auto px-6 pb-3 md:mx-0 md:flex-wrap md:px-0"
          aria-label={copy.capabilities.equipmentFleet.eyebrow}
          role="tablist"
        >
          {EQUIPMENT_FLEET_FILTERS.map((filter) => {
            const active = activeFilter === filter;

            return (
              <button
                key={filter}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(filter)}
                className={`mono shrink-0 border px-4 py-3 text-[10px] uppercase transition-colors ${
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border/70 text-muted-foreground hover:border-foreground/70 hover:text-foreground"
                }`}
              >
                {copy.capabilities.equipmentFleet.filters[filter]}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-8 lg:h-[780px] lg:grid-cols-[minmax(0,1.34fr)_minmax(300px,0.66fr)] lg:items-stretch xl:h-[820px]">
          <div className="flex min-h-0 flex-col border border-border/55 bg-card">
            <div className="relative aspect-[4/3] overflow-hidden bg-background md:aspect-[16/11] lg:min-h-0 lg:flex-1 lg:aspect-auto">
              <img
                src={activeItem.machine.image}
                alt={`${activeGroupTitle} ${copy.capabilities.equipmentFleet.selectedLabel}`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/74 to-transparent p-5">
                <p className="chapter-num">{activeSource}</p>
                <h3 className="display mt-3 text-3xl leading-none md:text-5xl">
                  {activeItem.machine.model}
                </h3>
              </div>
            </div>
            <div className="grid shrink-0 gap-6 p-6 md:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="mono text-[10px] uppercase text-ink-yellow">{activeCategory}</p>
                <h3 className="display mt-4 text-3xl leading-tight">{activeItem.machine.name}</h3>
                <p className="mt-5 text-sm leading-relaxed text-foreground/68">{activeRole}</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Metric label="Speed" value={activeItem.machine.speed} />
                <Metric label="Monthly" value={activeItem.machine.monthlyCapacity} />
                <Metric label="Max" value={activeItem.machine.maxSize} />
                <Metric label="Min" value={activeItem.machine.minSize} />
              </div>
            </div>
          </div>

          <div className="flex min-h-0 flex-col border border-border/55 bg-card p-5 md:p-6">
            <div className="mb-5 flex shrink-0 items-center justify-between gap-4">
              <p className="chapter-num">{copy.capabilities.equipmentFleet.machinesLabel}</p>
              <p className="mono text-[10px] uppercase text-muted-foreground">
                {visibleMachines.length}
              </p>
            </div>
            <div className="grid gap-3 overflow-y-auto pr-1 [scrollbar-color:rgba(245,239,229,0.32)_transparent] [scrollbar-width:thin] lg:min-h-0 lg:flex-1 lg:pr-2">
              {visibleMachines.map(({ group, machine }) => {
                const translatedGroup =
                  language === "zh" ? DATA_TRANSLATIONS.equipmentFleetGroups[group.id] : null;
                const active = machine.id === activeItem.machine.id;
                const category = translatedGroup?.category ?? group.category;

                return (
                  <button
                    key={machine.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveMachineId(machine.id)}
                    className={`grid gap-3 border p-3 text-left transition-colors md:grid-cols-[1.2fr_0.8fr] ${
                      active
                        ? "border-foreground bg-background text-foreground"
                        : "border-border/60 bg-background/45 text-foreground/78 hover:border-foreground/60 hover:text-foreground"
                    }`}
                  >
                    <span>
                      <span className="mono block text-[10px] uppercase text-muted-foreground">
                        {category}
                      </span>
                      <span className="mt-2 block text-sm leading-tight">{machine.name}</span>
                      <span className="mono mt-2 block text-[10px] uppercase text-foreground/54">
                        {machine.model}
                      </span>
                    </span>
                    <span className="grid gap-2 sm:grid-cols-2 md:block">
                      <span className="block text-xs text-foreground/70">{machine.speed}</span>
                      <span className="block text-xs text-foreground/54">
                        {machine.monthlyCapacity}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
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
