import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type CSSProperties } from "react";

import {
  SELECTED_WORK,
  SHOWCASE_NAMES,
  WORK_CATEGORIES,
  type WorkCategory,
} from "../data/dreamContent";
import { DATA_TRANSLATIONS, translateValue, useCopy, useI18n, type Language } from "../lib/i18n";
import { absoluteUrl } from "../lib/seo";

type WorkItem = (typeof SELECTED_WORK)[number];

const WORK_HOVER_TONES = [
  {
    background: "var(--ink-cyan)",
    foreground: "oklch(0.08 0 0)",
    muted: "rgb(0 0 0 / 0.62)",
  },
  {
    background: "var(--ink-magenta)",
    foreground: "oklch(1 0 0)",
    muted: "rgb(255 255 255 / 0.72)",
  },
  {
    background: "var(--ink-yellow)",
    foreground: "oklch(0.08 0 0)",
    muted: "rgb(0 0 0 / 0.64)",
  },
  {
    background: "var(--ink-vermilion)",
    foreground: "oklch(1 0 0)",
    muted: "rgb(255 255 255 / 0.76)",
  },
] as const;

type WorkHoverTone = (typeof WORK_HOVER_TONES)[number];

function getRandomWorkTone(current: WorkHoverTone) {
  const nextTones = WORK_HOVER_TONES.filter((tone) => tone.background !== current.background);
  return nextTones[Math.floor(Math.random() * nextTones.length)] ?? WORK_HOVER_TONES[0];
}

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Formats — Dream Colour Printing" },
      {
        name: "description",
        content:
          "Brief-ready Dream Colour Printing product formats across board books, novelty books, components, boxsets, picture books, slipcases, packaging and paper-led ideas.",
      },
      { property: "og:title", content: "Formats — Dream Colour Printing" },
      {
        property: "og:description",
        content:
          "Public product format references for shaping a Dream Colour Printing project brief.",
      },
      { property: "og:url", content: absoluteUrl("/portfolio") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/portfolio") }],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  const copy = useCopy();
  const { language } = useI18n();
  const [active, setActive] = useState<WorkCategory>("All");
  const filtered =
    active === "All" ? SELECTED_WORK : SELECTED_WORK.filter((work) => work.category === active);

  return (
    <>
      <section className="px-6 pt-36 pb-20 md:px-10 md:pt-52 md:pb-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="chapter-num">{copy.portfolio.eyebrow}</p>
            <h1 className="display mt-6 text-[clamp(2rem,4.2vw,4.25rem)] leading-none">
              {copy.portfolio.title}
            </h1>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-foreground/72 md:col-span-4 md:col-start-9 md:self-end">
            {copy.portfolio.intro}
          </p>
        </div>
      </section>

      <section className="sticky top-[68px] z-30 border-y border-border/40 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] flex-wrap gap-1 px-6 py-3 md:px-10">
          {WORK_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={`mono px-4 py-2 text-[10px] uppercase transition-colors ${
                active === category
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {translateValue(language, DATA_TRANSLATIONS.workCategories, category)}
            </button>
          ))}
        </div>
      </section>

      <section className="px-6 py-12 md:px-10 md:py-20">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid gap-6 md:grid-cols-3 xl:grid-cols-4">
            {filtered.map((work) => (
              <PortfolioWorkCard key={work.title} work={work} language={language} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="chapter-num">{copy.portfolio.formatIndex}</p>
            <h2 className="display mt-5 text-[clamp(2rem,4vw,3.9rem)] leading-none">
              {copy.portfolio.moreNames}
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <div className="grid gap-px bg-border/40 sm:grid-cols-2">
              {SHOWCASE_NAMES.map((name) => (
                <p key={name} className="bg-card px-5 py-4 text-sm text-foreground/76">
                  {translateValue(language, DATA_TRANSLATIONS.showcaseNames, name)}
                </p>
              ))}
            </div>
            <Link
              to="/contact"
              className="mono mt-8 inline-flex border-b border-foreground/40 pb-1 text-[10px] uppercase"
            >
              {copy.common.requestPrivateDeck}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function PortfolioWorkCard({ work, language }: { work: WorkItem; language: Language }) {
  const [hoverTone, setHoverTone] = useState<WorkHoverTone>(WORK_HOVER_TONES[0]);
  const title = translateValue(language, DATA_TRANSLATIONS.workTitles, work.title);
  const description =
    language === "zh"
      ? ((DATA_TRANSLATIONS.workDescriptions as Partial<Record<string, string>>)[work.title] ??
        work.description)
      : work.description;

  const style = {
    "--work-hover-bg": hoverTone.background,
    "--work-hover-fg": hoverTone.foreground,
    "--work-hover-muted": hoverTone.muted,
  } as CSSProperties;

  return (
    <a
      href={`/contact?format=${encodeURIComponent(work.title)}`}
      style={style}
      onMouseEnter={() => setHoverTone((current) => getRandomWorkTone(current))}
      className="group block overflow-hidden border border-border/50 bg-background transition-colors duration-300 hover:bg-[var(--work-hover-bg)]"
    >
      <div className="flex aspect-[5/4] items-center justify-center bg-card/70 p-7 transition-colors duration-300 group-hover:bg-[var(--work-hover-bg)] md:p-8">
        <img
          src={work.image}
          alt={title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <div className="p-4 transition-colors duration-300 group-hover:text-[var(--work-hover-fg)]">
        <p className="mono text-[10px] uppercase text-muted-foreground transition-colors duration-300 group-hover:text-[var(--work-hover-muted)]">
          {translateValue(language, DATA_TRANSLATIONS.workCategories, work.category)}
        </p>
        <h2 className="mt-2 text-xl leading-tight">{title}</h2>
        <p className="mt-4 text-sm leading-relaxed text-foreground/62 transition-colors duration-300 group-hover:text-[var(--work-hover-muted)]">
          {description}
        </p>
        <span className="mono mt-5 inline-flex border-b border-current pb-1 text-[10px] uppercase">
          {language === "zh" ? "用于简报" : "Use in brief"}
        </span>
      </div>
    </a>
  );
}
