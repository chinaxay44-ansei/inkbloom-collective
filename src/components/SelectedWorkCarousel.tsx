import { Link } from "@tanstack/react-router";

import { SELECTED_WORK } from "../data/dreamContent";
import { DATA_TRANSLATIONS, translateValue, useCopy, useI18n } from "../lib/i18n";

export function SelectedWorkCarousel() {
  const copy = useCopy();
  const { language } = useI18n();
  const loopedWork = [...SELECTED_WORK, ...SELECTED_WORK];

  return (
    <div
      className="fluid-reactive selected-work-marquee mt-14 overflow-hidden"
      aria-label={copy.aria.selectedWork}
    >
      <div className="selected-work-track flex w-max">
        {loopedWork.map((work, index) => {
          const duplicated = index >= SELECTED_WORK.length;
          const title = translateValue(language, DATA_TRANSLATIONS.workTitles, work.title);
          const description =
            language === "zh"
              ? ((DATA_TRANSLATIONS.workDescriptions as Partial<Record<string, string>>)[
                  work.title
                ] ?? work.description)
              : work.description;

          return (
            <Link
              key={`${index}-${work.title}`}
              to="/portfolio"
              aria-hidden={duplicated || undefined}
              tabIndex={duplicated ? -1 : undefined}
              className="fluid-reactive selected-work-card group block w-[78vw] max-w-[420px] shrink-0 overflow-hidden border-r border-border/40 bg-background sm:w-[46vw] md:w-[30vw] lg:w-[24vw] xl:w-[20vw]"
            >
              <img
                src={work.image}
                alt={title}
                loading={index < 2 ? "eager" : "lazy"}
                decoding="async"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="border-t border-border/40 p-5">
                <p className="mono text-[10px] uppercase text-muted-foreground">
                  {translateValue(language, DATA_TRANSLATIONS.workCategories, work.category)}
                </p>
                <p className="mt-2 text-lg text-foreground">{title}</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/58">{description}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
