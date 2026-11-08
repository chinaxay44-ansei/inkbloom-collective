import { PRODUCT_CATEGORIES, PRODUCT_PHOTOS } from "../data/productPhotos";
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
            {PRODUCT_CATEGORIES.map((category, index) => {
              const duplicated = groupIndex > 0;
              const photo = PRODUCT_PHOTOS.find((item) => item.category === category.name)!;
              const title =
                language === "zh" ? `产品参考 ${index + 1}` : `Product reference ${index + 1}`;

              return (
                <ProductFormatCard
                  key={`${groupIndex}-${photo.id}`}
                  work={{ ...photo, title, description: "" }}
                  href={`/contact?format=${encodeURIComponent(photo.category)}`}
                  showBriefAction={false}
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
