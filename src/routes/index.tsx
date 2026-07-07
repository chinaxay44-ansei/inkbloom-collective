import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef } from "react";

import { PartnerLogoCarousel } from "../components/PartnerLogoCarousel";
import { MapRevealWindow } from "../components/MapRevealWindow";
import { SelectedWorkCarousel } from "../components/SelectedWorkCarousel";
import { ScrollBookHero } from "../components/ScrollBookHero";
import { bookFlipFrameUrl } from "../lib/bookFlipFrames";
import { absoluteUrl } from "../lib/seo";
import {
  COMPANY_FACTS,
  FACTORY_VISUALS,
  HOMEPAGE_FLAGSHIP_METRICS,
  HOMEPAGE_SHOWCASE_FRAMES,
  PAPER_MATERIAL_SAMPLE_IMAGE,
  SMART_IDEAS,
} from "../data/dreamContent";
import { DATA_TRANSLATIONS, translateValue, useCopy, useI18n } from "../lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dream Colour Printing — Children's book manufacturing in Guangdong" },
      {
        name: "description",
        content:
          "Dream Colour Printing manufactures children's books, novelty formats, paper engineering, special finishing and packaging for international publishing teams.",
      },
      { property: "og:title", content: "Dream Colour Printing" },
      {
        property: "og:description",
        content:
          "Children's book manufacturing, paper engineering, special binding and finishing in Guangdong.",
      },
      { property: "og:url", content: absoluteUrl("/") },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/") },
      { rel: "preload", as: "image", href: bookFlipFrameUrl(0) },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const copy = useCopy();
  const { language } = useI18n();

  return (
    <>
      <ScrollBookHero />

      <section className="border-t border-border/40">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-6 py-28 md:grid-cols-12 md:px-10 md:py-40">
          <p className="chapter-num md:col-span-2">{copy.home.manifesto.eyebrow}</p>
          <div className="md:col-span-8 md:col-start-4">
            <p className="cmyk-title display max-w-4xl text-[clamp(2rem,4.2vw,4.25rem)] leading-none">
              {copy.home.manifesto.title}
            </p>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/70">
              {copy.home.manifesto.body}
            </p>
          </div>
        </div>
      </section>

      <HomeScrollStorySection />

      <section className="border-t border-border/40">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <div className="grid gap-px bg-border/40 md:grid-cols-4">
            {COMPANY_FACTS.map((fact, index) => (
              <article key={fact.label} className="bg-background p-7">
                <span
                  className="block h-1 w-10"
                  style={{
                    background: [
                      "var(--ink-cyan)",
                      "var(--ink-magenta)",
                      "var(--ink-yellow)",
                      "var(--ink-vermilion)",
                    ][index],
                  }}
                />
                <p className="display mt-8 text-4xl md:text-5xl">{fact.value}</p>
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

      <section className="border-t border-border/40">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <div className="mb-12 max-w-4xl">
            <p className="chapter-num">{copy.home.showcase.eyebrow}</p>
            <h2 className="cmyk-title display mt-5 text-[clamp(2rem,4.2vw,4.25rem)] leading-none">
              {copy.home.showcase.title}
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {HOMEPAGE_SHOWCASE_FRAMES.map((frame) => {
              const translated =
                language === "zh" ? DATA_TRANSLATIONS.homepageShowcaseFrames[frame.id] : null;

              return (
                <article key={frame.id} className="overflow-hidden border border-border/55 bg-card">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={frame.image}
                      alt={translated?.title ?? frame.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="display text-3xl leading-tight">
                      {translated?.title ?? frame.title}
                    </h3>
                    <p className="mt-5 text-sm leading-relaxed text-foreground/68">
                      {translated?.body ?? frame.body}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 bg-card">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="chapter-num">{copy.home.work.eyebrow}</p>
              <h2 className="cmyk-title display mt-5 text-[clamp(2rem,4.2vw,4.25rem)] leading-none">
                {copy.home.work.title}
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="mono hidden border-b border-foreground/40 pb-1 text-[10px] uppercase md:inline-flex"
            >
              {copy.common.allWork}
            </Link>
          </div>

          <SelectedWorkCarousel />
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-5">
            <p className="chapter-num">{copy.common.partners}</p>
            <h2 className="cmyk-title display mt-5 text-[clamp(2rem,3.8vw,3.75rem)] leading-none">
              {copy.home.partners.title}
            </h2>
          </div>
          <PartnerLogoCarousel className="md:col-span-6 md:col-start-7" />
        </div>
      </section>

      <MapRevealWindow />

      <section className="border-t border-border/40 bg-card">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-7">
            <p className="chapter-num">{copy.common.contact}</p>
            <h2 className="cmyk-title display mt-5 text-[clamp(2rem,4.2vw,4.25rem)] leading-none">
              {copy.home.contact.title}
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {copy.home.contact.location}
            </p>
            <Link
              to="/contact"
              className="contact-hover-link mono mt-8 inline-flex border-b border-foreground/40 pb-1 text-[10px] uppercase transition-colors hover:border-ink-yellow hover:text-ink-yellow"
            >
              {copy.common.startProject}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

type HomeScrollStoryKind = "factory" | "manufacturing" | "materials";

type HomeScrollStoryChapter = {
  id: string;
  eyebrow: string;
  body: string;
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  kind: HomeScrollStoryKind;
  cta?: {
    to: "/capabilities";
    label: string;
  };
};

function HomeScrollStorySection() {
  const copy = useCopy();
  const { language } = useI18n();
  const sectionRef = useRef<HTMLElement | null>(null);
  const factoryVisual =
    FACTORY_VISUALS.find((visual) => visual.id === "custom-machinery") ?? FACTORY_VISUALS[0];
  const manufacturingVisual =
    FACTORY_VISUALS.find((visual) => visual.id === "automation") ?? factoryVisual;
  const materialVisual =
    FACTORY_VISUALS.find((visual) => visual.id === "material-detail") ?? manufacturingVisual;
  const translatedFactoryVisual =
    language === "zh" ? DATA_TRANSLATIONS.factoryVisuals[factoryVisual.id] : null;
  const translatedManufacturingVisual =
    language === "zh" ? DATA_TRANSLATIONS.factoryVisuals[manufacturingVisual.id] : null;
  const translatedMaterialVisual =
    language === "zh" ? DATA_TRANSLATIONS.factoryVisuals[materialVisual.id] : null;

  const chapters = useMemo<HomeScrollStoryChapter[]>(
    () => [
      {
        id: "factory",
        eyebrow: copy.home.narrative.eyebrow,
        body: copy.home.narrative.body,
        image: factoryVisual.image,
        imageAlt: translatedFactoryVisual?.title ?? factoryVisual.title,
        kind: "factory",
      },
      {
        id: "manufacturing",
        eyebrow: copy.home.capabilities.eyebrow,
        body: copy.home.capabilities.body,
        image: manufacturingVisual.image,
        imageAlt: translatedManufacturingVisual?.title ?? manufacturingVisual.title,
        kind: "manufacturing",
        cta: {
          to: "/capabilities",
          label: copy.common.viewCapabilities,
        },
      },
      {
        id: "materials",
        eyebrow: copy.home.materials.eyebrow,
        body: "",
        image: PAPER_MATERIAL_SAMPLE_IMAGE,
        imageAlt: copy.aria.paperMaterials,
        secondaryImage: materialVisual.image,
        secondaryImageAlt: translatedMaterialVisual?.title ?? materialVisual.title,
        kind: "materials",
      },
    ],
    [
      copy.aria.paperMaterials,
      copy.common.viewCapabilities,
      copy.home.capabilities.body,
      copy.home.capabilities.eyebrow,
      copy.home.materials.eyebrow,
      copy.home.narrative.body,
      copy.home.narrative.eyebrow,
      factoryVisual.image,
      factoryVisual.title,
      manufacturingVisual.image,
      manufacturingVisual.title,
      materialVisual.image,
      materialVisual.title,
      translatedFactoryVisual?.title,
      translatedMaterialVisual?.title,
      translatedManufacturingVisual?.title,
    ],
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let frame = 0;
    let stopped = false;
    let renderedPosition = 0;
    let lastIndex = -1;

    const sync = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const rawProgress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const targetPosition = rawProgress * (chapters.length - 1);

      renderedPosition += (targetPosition - renderedPosition) * 0.16;
      if (Math.abs(targetPosition - renderedPosition) < 0.001) {
        renderedPosition = targetPosition;
      }

      const activeIndex = Math.min(chapters.length - 1, Math.max(0, Math.round(renderedPosition)));
      const translate = -(renderedPosition * 100) / chapters.length;

      section.style.setProperty("--story-translate", `${translate}%`);

      if (activeIndex !== lastIndex) {
        lastIndex = activeIndex;
        section.dataset.activeIndex = String(activeIndex);
        section
          .querySelector("[data-story-count-current]")
          ?.replaceChildren(String(activeIndex + 1).padStart(2, "0"));
      }
    };

    const tick = () => {
      sync();
      if (!stopped) frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);

    return () => {
      stopped = true;
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [chapters.length]);

  return (
    <section
      ref={sectionRef}
      className="home-scroll-story border-t border-border/40 bg-background"
      data-active-index="0"
    >
      <div className="hidden lg:block lg:h-[360vh]">
        <div className="sticky top-0 h-screen overflow-hidden">
          <div className="home-story-stage mx-auto grid h-screen w-full max-w-[1680px] grid-cols-[minmax(320px,0.36fr)_minmax(0,0.64fr)] gap-0 px-0">
            <div className="relative flex h-screen items-center border-r border-border/35">
              {chapters.map((chapter) => (
                <div
                  key={chapter.id}
                  data-story-copy={chapter.id}
                  className="home-story-copy absolute inset-0 flex flex-col justify-center px-[clamp(2.5rem,4.2vw,4.75rem)]"
                >
                  <h2 className="mx-auto max-w-[380px] text-center text-[clamp(2.15rem,3.15vw,3.35rem)] font-normal leading-[1.06] tracking-normal text-foreground">
                    {chapter.eyebrow}
                  </h2>
                  {chapter.body ? (
                    <p className="mx-auto mt-[clamp(4rem,12vh,7.5rem)] max-w-[360px] text-left text-[16px] leading-[1.48] text-foreground/56">
                      {chapter.body}
                    </p>
                  ) : null}
                  <StoryTextDetails chapter={chapter} language={language} />
                  {chapter.cta ? (
                    <Link
                      to={chapter.cta.to}
                      className="contact-hover-link mono mt-10 inline-flex w-fit border-b border-foreground/40 pb-1 text-[10px] uppercase"
                    >
                      {chapter.cta.label}
                    </Link>
                  ) : null}
                </div>
              ))}

              <div className="absolute bottom-10 left-[clamp(2.5rem,4.2vw,4.75rem)] flex items-center gap-3">
                {chapters.map((chapter) => (
                  <span key={chapter.id} data-story-progress={chapter.id} className="h-px w-12" />
                ))}
                <span className="mono text-[10px] uppercase text-muted-foreground">
                  <span data-story-count-current>01</span> /{" "}
                  {String(chapters.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            <div className="relative flex h-screen items-center overflow-hidden py-8 pl-8 pr-10">
              <div
                className="home-story-media-track w-full"
                style={{ height: `${chapters.length * 100}%` }}
              >
                {chapters.map((chapter) => (
                  <div
                    key={chapter.id}
                    data-story-media={chapter.id}
                    className="home-story-media-item flex items-center"
                    style={{ height: `${100 / chapters.length}%` }}
                  >
                    <div className="h-[84vh] min-h-[640px] w-full">
                      <StoryMediaPanel chapter={chapter} language={language} variant="desktop" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-8 px-6 py-20 lg:hidden">
        {chapters.map((chapter) => (
          <article key={chapter.id} className="border border-border/45 bg-card">
            <div className="p-6">
              <h2 className="text-[clamp(2.2rem,9vw,3.4rem)] font-normal leading-[1.05] tracking-normal text-foreground">
                {chapter.eyebrow}
              </h2>
              {chapter.body ? (
                <p className="mt-8 text-sm leading-relaxed text-foreground/72">{chapter.body}</p>
              ) : null}
              <StoryTextDetails chapter={chapter} language={language} />
              {chapter.cta ? (
                <Link
                  to={chapter.cta.to}
                  className="contact-hover-link mono mt-8 inline-flex border-b border-foreground/40 pb-1 text-[10px] uppercase"
                >
                  {chapter.cta.label}
                </Link>
              ) : null}
            </div>
            <StoryMediaPanel chapter={chapter} language={language} variant="mobile" />
          </article>
        ))}
      </div>
    </section>
  );
}

function StoryTextDetails({
  chapter,
  language,
}: {
  chapter: HomeScrollStoryChapter;
  language: "en" | "zh";
}) {
  if (chapter.kind === "materials") {
    return (
      <div className="mx-auto mt-[clamp(3rem,9vh,5.5rem)] max-w-[360px] space-y-4">
        {SMART_IDEAS.slice(0, 4).map((idea) => (
          <p
            key={idea}
            className="border-l border-border/55 pl-4 text-[15px] leading-[1.45] text-foreground/58"
          >
            {translateValue(language, DATA_TRANSLATIONS.smartIdeas, idea)}
          </p>
        ))}
      </div>
    );
  }

  return null;
}

function StoryMediaPanel({
  chapter,
  language,
  variant,
}: {
  chapter: HomeScrollStoryChapter;
  language: "en" | "zh";
  variant: "desktop" | "mobile";
}) {
  const compact = variant === "mobile";
  const materialPrimaryClass = compact ? "h-[300px]" : "";
  const materialSecondaryClass = compact ? "h-[260px]" : "";

  if (chapter.kind === "factory") {
    return (
      <article className="flex h-full flex-col overflow-hidden border border-border/45 bg-card">
        <div className={`relative overflow-hidden ${compact ? "h-[360px]" : "flex-1"}`}>
          <img
            src={chapter.image}
            alt={chapter.imageAlt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        </div>
        <div className="grid border-t border-border/55 sm:grid-cols-3">
          {HOMEPAGE_FLAGSHIP_METRICS.map((metric) => {
            const translated =
              language === "zh" ? DATA_TRANSLATIONS.homepageFlagshipMetrics[metric.value] : null;

            return (
              <article
                key={metric.value}
                className="border-b border-border/55 p-5 sm:border-b-0 sm:border-r sm:last:border-r-0"
              >
                <p className="display text-4xl text-ink-yellow md:text-5xl">{metric.value}</p>
                <p className="mono mt-3 text-[10px] uppercase text-muted-foreground">
                  {translated?.label ?? metric.label}
                </p>
              </article>
            );
          })}
        </div>
      </article>
    );
  }

  if (chapter.kind === "manufacturing") {
    return (
      <article className="flex h-full flex-col overflow-hidden border border-border/45 bg-card">
        <div className={`relative overflow-hidden ${compact ? "h-[360px]" : "flex-1"}`}>
          <img
            src={chapter.image}
            alt={chapter.imageAlt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/24 to-transparent" />
        </div>
      </article>
    );
  }

  return (
    <article
      className={`grid h-full overflow-hidden ${
        compact ? "gap-3" : "grid-rows-[1.05fr_0.8fr] gap-4"
      }`}
    >
      <div className={`relative overflow-hidden border border-border/45 ${materialPrimaryClass}`}>
        <img
          src={chapter.image}
          alt={chapter.imageAlt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
      </div>
      <div className={`relative overflow-hidden border border-border/45 ${materialSecondaryClass}`}>
        <img
          src={chapter.secondaryImage ?? chapter.image}
          alt={chapter.secondaryImageAlt ?? chapter.imageAlt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/78 via-transparent to-transparent" />
      </div>
    </article>
  );
}
