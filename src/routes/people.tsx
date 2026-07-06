import { createFileRoute, Link } from "@tanstack/react-router";

import {
  CRAFT_FEATURES,
  CULTURE_MOMENTS,
  LEADERSHIP_STORIES,
  PEOPLE_GALLERY,
  PEOPLE_REGIONS,
  PROTOTYPING_STATS,
  TERRITORY_DESKS,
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
          "Meet Dream Colour Printing's leadership, global territory desks, CSR support teams, factory culture and skilled dummy makers.",
      },
      { property: "og:title", content: "People — Dream Colour Printing" },
      {
        property: "og:description",
        content:
          "Leadership, regional publishing support, CSR desks, factory culture and practical paper craft at Dream Colour.",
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
          <div className="max-w-4xl">
            <p className="chapter-num">{copy.about.leadershipEyebrow}</p>
            <h2 className="display cmyk-title mt-5 text-[clamp(2.25rem,4.2vw,4.4rem)] leading-none">
              {copy.about.leadershipTitle}
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {LEADERSHIP_STORIES.map((story) => {
              const translated =
                language === "zh" ? DATA_TRANSLATIONS.leadershipStories[story.id] : null;
              const role = translated?.role ?? story.role;
              const paragraphs = translated?.paragraphs ?? story.paragraphs;
              const details = translated?.details ?? story.details;

              return (
                <article key={story.id} className="overflow-hidden border border-border/55 bg-card">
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
            <p className="chapter-num">{copy.people.territoryEyebrow}</p>
            <h2 className="display cmyk-title mt-5 text-[clamp(2.25rem,4.2vw,4.4rem)] leading-none">
              {copy.people.territoryTitle}
            </h2>
            <p className="mt-8 text-sm leading-relaxed text-foreground/68">
              {copy.people.territoryBody}
            </p>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <div
              className="relative aspect-[16/9] overflow-hidden border border-border/50 bg-background"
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

        <div className="mx-auto mt-12 grid max-w-[1600px] gap-6 md:grid-cols-2 xl:grid-cols-4">
          {TERRITORY_DESKS.map((desk) => {
            const translated = language === "zh" ? DATA_TRANSLATIONS.territoryDesks[desk.id] : null;
            const region = translated?.region ?? desk.region;
            const leadRole = translated?.leadRole ?? desk.leadRole;
            const csrTeam = translated?.csrTeam ?? desk.csrTeam;
            const summary = translated?.summary ?? desk.summary;
            const support = translated?.support ?? desk.support;
            const personal = translated?.personal ?? desk.personal;

            return (
              <article
                key={desk.id}
                className="overflow-hidden border border-border/55 bg-background"
              >
                <div className="grid grid-cols-2 gap-px bg-border/40">
                  <div className="relative aspect-[4/5] overflow-hidden bg-card">
                    <img
                      src={desk.image}
                      alt={`${desk.leadName}, ${region}`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="relative aspect-[4/5] overflow-hidden bg-card">
                    <img
                      src={desk.teamImage}
                      alt={`${csrTeam}, ${region}`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="p-6">
                  <span className="block h-1 w-10" style={{ backgroundColor: desk.accent }} />
                  <p className="mono mt-7 text-[10px] uppercase text-muted-foreground">{region}</p>
                  <h3 className="display mt-2 text-3xl leading-tight">{desk.leadName}</h3>
                  <p className="mono mt-4 text-[10px] uppercase text-foreground/74">
                    {copy.people.leadLabel}: {leadRole}
                  </p>
                  <p className="mono mt-2 text-[10px] uppercase text-foreground/58">
                    {copy.people.csrLabel}: {csrTeam}
                  </p>
                  <p className="mt-6 text-sm leading-relaxed text-foreground/70">{summary}</p>
                  <div className="mt-6 border-t border-border/50 pt-5">
                    <p className="mono text-[10px] uppercase text-muted-foreground">
                      {copy.people.supportLabel}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/70">{support}</p>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-foreground/58">{personal}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-t border-border/40 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="chapter-num">{copy.people.craftEyebrow}</p>
            <h2 className="display cmyk-title mt-5 text-[clamp(2.25rem,4.2vw,4.4rem)] leading-none">
              {copy.people.craftTitle}
            </h2>
            <p className="mt-8 text-sm leading-relaxed text-foreground/68">
              {copy.people.craftBody}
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
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {CRAFT_FEATURES.map((feature) => {
                const translated =
                  language === "zh" ? DATA_TRANSLATIONS.craftFeatures[feature.id] : null;

                return (
                  <article key={feature.id} className="border border-border/55 bg-card p-6">
                    <h3 className="display text-2xl leading-tight">
                      {translated?.title ?? feature.title}
                    </h3>
                    <p className="mt-5 text-sm leading-relaxed text-foreground/68">
                      {translated?.body ?? feature.body}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-14 grid max-w-[1600px] gap-6 md:grid-cols-12">
          <div className="grid gap-6 md:col-span-5">
            {CULTURE_MOMENTS.map((moment) => {
              const translated =
                language === "zh" ? DATA_TRANSLATIONS.cultureMoments[moment.id] : null;
              const title = translated?.title ?? moment.title;
              const body = translated?.body ?? moment.body;

              return (
                <article
                  key={moment.id}
                  className="overflow-hidden border border-border/55 bg-card"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={moment.image}
                      alt={title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <span className="block h-1 w-10" style={{ backgroundColor: moment.accent }} />
                    <h3 className="display mt-7 text-3xl leading-tight">{title}</h3>
                    <p className="mt-5 text-sm leading-relaxed text-foreground/68">{body}</p>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="grid grid-cols-2 gap-px bg-border/40 sm:grid-cols-3 md:col-span-7 lg:grid-cols-5">
            {PEOPLE_GALLERY.map((image, index) => (
              <div key={image} className="relative aspect-[4/5] overflow-hidden bg-card">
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

        <div className="mx-auto mt-12 max-w-[1600px]">
          <Link
            to="/contact"
            className="mono contact-hover-link inline-flex w-fit border-b border-foreground/40 pb-1 text-[10px] uppercase"
          >
            {copy.people.sendDetails}
          </Link>
        </div>
      </section>
    </>
  );
}
