import { useState, type CSSProperties } from "react";

import { SELECTED_WORK } from "../data/dreamContent";
import { DATA_TRANSLATIONS, translateValue, type Language } from "../lib/i18n";

type SelectedWork = (typeof SELECTED_WORK)[number];
type WorkItem = { [Key in keyof SelectedWork]: SelectedWork[Key] };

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

export function ProductFormatCard({
  work,
  language,
  className = "",
  loading = "lazy",
  ariaHidden,
  tabIndex,
  href,
  showBriefAction = true,
}: {
  work: WorkItem;
  language: Language;
  className?: string;
  loading?: "eager" | "lazy";
  ariaHidden?: boolean;
  tabIndex?: number;
  href?: string;
  showBriefAction?: boolean;
}) {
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
      href={href ?? `/contact?format=${encodeURIComponent(work.title)}`}
      style={style}
      aria-hidden={ariaHidden || undefined}
      tabIndex={tabIndex}
      onMouseEnter={() => setHoverTone((current) => getRandomWorkTone(current))}
      className={`product-format-card group block overflow-hidden border border-border/50 bg-background transition-colors duration-300 hover:bg-[var(--work-hover-bg)] ${className}`}
    >
      <div className="flex aspect-[5/4] items-center justify-center bg-card/70 p-7 transition-colors duration-300 group-hover:bg-[var(--work-hover-bg)] md:p-8">
        <img
          src={work.image}
          alt={title}
          loading={loading}
          decoding="async"
          className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <div className="p-4 transition-colors duration-300 group-hover:text-[var(--work-hover-fg)]">
        <p className="mono text-[13px] uppercase text-muted-foreground transition-colors duration-300 group-hover:text-[var(--work-hover-muted)]">
          {translateValue(language, DATA_TRANSLATIONS.workCategories, work.category)}
        </p>
        <h2 className="mt-2 text-xl leading-tight">{title}</h2>
        {description && (
          <p className="mt-4 text-sm leading-relaxed text-foreground/62 transition-colors duration-300 group-hover:text-[var(--work-hover-muted)]">
            {description}
          </p>
        )}
        {showBriefAction && (
          <span className="mono mt-5 inline-flex border-b border-current pb-1 text-[13px] uppercase">
            {language === "zh" ? "用于简报" : "Use in brief"}
          </span>
        )}
      </div>
    </a>
  );
}
