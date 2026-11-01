import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { BackgroundPaths } from "../components/BackgroundPaths";
import { ProductFormatCard } from "../components/ProductFormatCard";
import { ProductVideoCarousel } from "../components/ProductVideoCarousel";
import { SHOWCASE_NAMES, WORK_CATEGORIES, type WorkCategory } from "../data/dreamContent";
import { DATA_TRANSLATIONS, translateValue, useCopy, useI18n } from "../lib/i18n";
import { absoluteUrl } from "../lib/seo";

const PRODUCT_PHOTOS = Array.from({ length: 51 }, (_, index) => ({
  number: index + 1,
  image: `/product-photos/product-${String(index + 1).padStart(2, "0")}.webp`,
  category: WORK_CATEGORIES[1 + ((index * 5) % (WORK_CATEGORIES.length - 1))] as Exclude<
    WorkCategory,
    "All"
  >,
}));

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
    active === "All" ? PRODUCT_PHOTOS : PRODUCT_PHOTOS.filter((work) => work.category === active);

  return (
    <>
      <section className="inner-page-path-hero">
        <BackgroundPaths />
        <div className="inner-page-path-content">
          <h1 className="display inner-page-path-title">{copy.portfolio.title}</h1>
          <p className="inner-page-path-intro">{copy.portfolio.intro}</p>
        </div>
      </section>

      <ProductVideoCarousel />

      <section className="sticky top-[68px] z-30 border-y border-border/40 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] flex-wrap gap-1 px-6 py-3 md:px-10">
          {WORK_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={`mono px-4 py-2 text-[13px] uppercase transition-colors ${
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
            {filtered.map((work) => {
              const title =
                language === "zh" ? `产品参考 ${work.number}` : `Product reference ${work.number}`;

              return (
                <ProductFormatCard
                  key={work.number}
                  href={`/contact?format=${encodeURIComponent(work.category)}`}
                  work={{ ...work, title, description: "", source: "" }}
                  language={language}
                  showBriefAction={false}
                />
              );
            })}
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
            <div className="grid gap-px bg-border/40 sm:grid-cols-2 lg:grid-cols-3">
              {SHOWCASE_NAMES.map((name) => (
                <p key={name} className="bg-card px-5 py-4 text-sm text-foreground/76">
                  {translateValue(language, DATA_TRANSLATIONS.showcaseNames, name)}
                </p>
              ))}
            </div>
            <Link
              to="/contact"
              className="mono mt-8 inline-flex border-b border-foreground/40 pb-1 text-[13px] uppercase"
            >
              {copy.common.requestPrivateDeck}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
