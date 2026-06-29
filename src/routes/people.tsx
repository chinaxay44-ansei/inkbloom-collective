import { createFileRoute, Link } from "@tanstack/react-router";

import {
  CULTURE_MOMENTS,
  LEADERSHIP_STORIES,
  PEOPLE_GALLERY,
  PEOPLE_REGIONS,
} from "../data/dreamContent";
import { DATA_TRANSLATIONS, useCopy, useI18n } from "../lib/i18n";
import { absoluteUrl } from "../lib/seo";

export const Route = createFileRoute("/people")({
  head: () => ({
    meta: [
      { title: "People — Dream Colour Printing" },
      {
        name: "description",
        content:
          "Meet Dream Colour Printing's leadership, factory culture, team atmosphere and regional handoff model for publishing projects.",
      },
      { property: "og:title", content: "People — Dream Colour Printing" },
      {
        property: "og:description",
        content:
          "Leadership, daily culture, team atmosphere and practical regional handoff for publishing partners.",
      },
      { property: "og:url", content: absoluteUrl("/people") },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/people") }],
  }),
  component: PeoplePage,
});

function PeoplePage() {
  const copy = useCopy();
  const { language } = useI18n();

  return (
    <>
      <section className="px-6 pt-36 pb-20 md:px-10 md:pt-52 md:pb-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="chapter-num">{copy.people.eyebrow}</p>
            <h1 className="display mt-6 text-[clamp(2.75rem,6.4vw,6.25rem)] leading-none">
              {copy.people.title}
            </h1>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-foreground/72 md:col-span-4 md:col-start-9 md:self-end">
            {copy.people.intro}
          </p>
        </div>
      </section>

      <section className="border-t border-border/40 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <div className="max-w-3xl">
            <p className="chapter-num">{copy.about.leadershipEyebrow}</p>
            <h2 className="display fluid-reactive mt-5 text-[clamp(2.25rem,4.2vw,4.4rem)] leading-none">
              {copy.about.leadershipTitle}
            </h2>
          </div>
          <div className="mt-14 grid gap-px bg-border/40 md:grid-cols-2">
            {LEADERSHIP_STORIES.map((story) => {
              const translated =
                language === "zh" ? DATA_TRANSLATIONS.leadershipStories[story.id] : null;
              const role = translated?.role ?? story.role;
              const paragraphs = translated?.paragraphs ?? story.paragraphs;
              const details = translated?.details ?? story.details;

              return (
                <article key={story.id} className="bg-background">
                  <div className="relative aspect-[5/4] overflow-hidden">
                    <img
                      src={story.image}
                      alt={`${story.name}, ${role}`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-7 md:p-9">
                    <span className="block h-1 w-12" style={{ backgroundColor: story.accent }} />
                    <p className="mono mt-8 text-[10px] uppercase text-muted-foreground">{role}</p>
                    <h3 className="display mt-3 text-3xl leading-tight md:text-4xl">
                      {story.name}
                    </h3>
                    <div className="mt-7 space-y-4 text-sm leading-relaxed text-foreground/72">
                      {paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                    <div className="mt-8 grid gap-3">
                      {details.map((detail) => (
                        <p
                          key={detail}
                          className="border-l border-border/70 pl-4 text-sm text-foreground/68"
                        >
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 bg-card px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="chapter-num">{copy.about.cultureEyebrow}</p>
            <h2 className="display fluid-reactive mt-5 text-[clamp(2.25rem,4.2vw,4.4rem)] leading-none">
              {copy.about.cultureTitle}
            </h2>
            <p className="mt-8 text-sm leading-relaxed text-foreground/68">
              {copy.about.cultureIntro}
            </p>
          </div>
          <div className="grid gap-px bg-border/40 md:col-span-7 md:col-start-6 md:grid-cols-2">
            {CULTURE_MOMENTS.map((moment) => {
              const translated =
                language === "zh" ? DATA_TRANSLATIONS.cultureMoments[moment.id] : null;
              const title = translated?.title ?? moment.title;
              const body = translated?.body ?? moment.body;

              return (
                <article key={moment.id} className="bg-background">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={moment.image}
                      alt={title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-7">
                    <span className="block h-1 w-10" style={{ backgroundColor: moment.accent }} />
                    <h3 className="display mt-7 text-3xl leading-tight">{title}</h3>
                    <p className="mt-5 text-sm leading-relaxed text-foreground/68">{body}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-4">
            <p className="chapter-num">{copy.people.mapEyebrow}</p>
            <h2 className="display fluid-reactive mt-5 text-[clamp(2.25rem,4.2vw,4.4rem)] leading-none">
              {copy.people.mapTitle}
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <div
              className="relative aspect-[16/9] overflow-hidden border border-border/50 bg-card"
              aria-label={copy.people.mapTitle}
              style={{
                backgroundImage:
                  "radial-gradient(circle at 22% 44%, rgb(230 0 126 / 0.16), transparent 12%), radial-gradient(circle at 50% 36%, rgb(0 181 226 / 0.14), transparent 12%), radial-gradient(circle at 79% 70%, rgb(255 212 0 / 0.13), transparent 13%), linear-gradient(115deg, transparent 0 18%, rgb(255 255 255 / 0.04) 18.2% 18.4%, transparent 18.6% 42%, rgb(255 255 255 / 0.04) 42.2% 42.4%, transparent 42.6% 100%)",
              }}
            >
              <div className="absolute inset-x-[8%] top-1/2 h-px bg-border/45" />
              <div className="absolute inset-y-[12%] left-1/2 w-px bg-border/35" />
              {PEOPLE_REGIONS.map((region) => {
                const translated =
                  language === "zh" ? DATA_TRANSLATIONS.peopleRegions[region.id] : null;
                const name = translated?.name ?? region.name;

                return (
                  <div
                    key={region.id}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{
                      left: region.mapPosition.left,
                      top: region.mapPosition.top,
                    }}
                  >
                    <span
                      className="block size-3 rounded-full"
                      style={{ backgroundColor: region.accent }}
                    />
                    <span className="mono mt-3 block whitespace-nowrap text-[10px] uppercase text-foreground">
                      {name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 bg-card px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="chapter-num">{copy.people.galleryEyebrow}</p>
            <h2 className="display fluid-reactive mt-5 text-[clamp(2.25rem,4.2vw,4.4rem)] leading-none">
              {copy.people.galleryTitle}
            </h2>
            <p className="mt-8 text-sm leading-relaxed text-foreground/68">
              {copy.people.galleryBody}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-px bg-border/40 sm:grid-cols-3 md:col-span-7 md:col-start-6 lg:grid-cols-5">
            {PEOPLE_GALLERY.map((image, index) => (
              <div key={image} className="relative aspect-[4/5] overflow-hidden bg-background">
                <img
                  src={image}
                  alt={`${copy.people.galleryTitle} ${index + 1}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 bg-card">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-5">
            <p className="chapter-num">{copy.people.profileEyebrow}</p>
            <h2 className="display fluid-reactive mt-5 text-[clamp(2.25rem,4.2vw,4.4rem)] leading-none">
              {copy.people.profileTitle}
            </h2>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-muted-foreground">
              {copy.people.contactBody}
            </p>
          </div>
          <div className="md:col-span-7">
            <div className="grid gap-px bg-border/40">
              {PEOPLE_REGIONS.map((region) => {
                const translated =
                  language === "zh" ? DATA_TRANSLATIONS.peopleRegions[region.id] : null;
                const name = translated?.name ?? region.name;
                const routing = translated?.routing ?? region.routing;
                const focus = translated?.focus ?? region.focus;
                const handoff = translated?.handoff ?? region.handoff;
                const briefTips = translated?.briefTips ?? region.briefTips;

                return (
                  <article key={region.id} className="bg-background p-7">
                    <span className="block h-1 w-10" style={{ backgroundColor: region.accent }} />
                    <div className="mt-7 grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
                      <div>
                        <h3 className="display text-3xl leading-tight">{name}</h3>
                        <p className="mt-5 text-sm leading-relaxed text-foreground/68">{routing}</p>
                      </div>
                      <div className="grid gap-5">
                        <div className="border-t border-border/50 pt-4">
                          <p className="mono text-[10px] uppercase text-muted-foreground">
                            {copy.people.focusLabel}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-foreground/72">{focus}</p>
                        </div>
                        <div className="border-t border-border/50 pt-4">
                          <p className="mono text-[10px] uppercase text-muted-foreground">
                            {copy.people.handoffLabel}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-foreground/72">
                            {handoff}
                          </p>
                        </div>
                        <div className="border-t border-border/50 pt-4">
                          <p className="mono text-[10px] uppercase text-muted-foreground">
                            {copy.people.briefTipsLabel}
                          </p>
                          <ul className="mt-3 grid gap-2">
                            {briefTips.map((tip) => (
                              <li
                                key={tip}
                                className="border-l border-border/70 pl-4 text-sm text-foreground/68"
                              >
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            <Link
              to="/contact"
              className="mono contact-hover-link mt-8 inline-flex w-fit border-b border-foreground/40 pb-1 text-[10px] uppercase"
            >
              {copy.people.sendDetails}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
