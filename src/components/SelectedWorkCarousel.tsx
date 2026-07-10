import { SELECTED_WORK } from "../data/dreamContent";
import { useCopy, useI18n } from "../lib/i18n";
import { ProductFormatCard } from "./ProductFormatCard";

export function SelectedWorkCarousel() {
  const copy = useCopy();
  const { language } = useI18n();

  return (
    <div
      className="selected-work-marquee mt-14 overflow-hidden"
      aria-label={copy.aria.selectedWork}
    >
      <div className="selected-work-track flex w-max">
        {[0, 1].map((groupIndex) => (
          <div key={groupIndex} className="selected-work-row flex gap-6 pr-6">
            {SELECTED_WORK.map((work, index) => {
              const duplicated = groupIndex > 0;

              return (
                <ProductFormatCard
                  key={`${groupIndex}-${work.title}`}
                  work={work}
                  language={language}
                  loading={groupIndex === 0 && index < 2 ? "eager" : "lazy"}
                  ariaHidden={duplicated}
                  tabIndex={duplicated ? -1 : undefined}
                  className="selected-work-card w-[78vw] shrink-0 sm:w-[20rem] md:w-[21rem] lg:w-[22rem] xl:w-[23rem]"
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
