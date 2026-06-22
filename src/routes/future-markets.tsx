import { createFileRoute, Link } from "@tanstack/react-router";

import { PROCESS_IMAGES, SMART_IDEAS } from "../data/dreamContent";

export const Route = createFileRoute("/future-markets")({
  head: () => ({
    meta: [
      { title: "Future Formats — Dream Colour Printing" },
      {
        name: "description",
        content:
          "Smart ideas and future product formats from Dream Colour Printing's 2026 company deck.",
      },
      { property: "og:title", content: "Future Formats — Dream Colour Printing" },
      {
        property: "og:description",
        content:
          "Interactive books, material substitutions, miniaturisation and value-added formats.",
      },
      { property: "og:url", content: "/future-markets" },
    ],
    links: [{ rel: "canonical", href: "/future-markets" }],
  }),
  component: FutureMarketsPage,
});

const FUTURE_FORMATS = [
  {
    title: "Interactive game books",
    body: "Reusable cling stickers, dice, cards, puzzles and activity-led book formats.",
  },
  {
    title: "Glow and scratch effects",
    body: "Glow paste, scratch-off panels and reveal mechanics for play-led titles.",
  },
  {
    title: "Sound and audio modules",
    body: "Custom audio formats and module-led products where sound is part of the story.",
  },
  {
    title: "Miniaturisation",
    body: "Smaller formats, multi-set programs and deluxe small editions with special finishes.",
  },
] as const;

function FutureMarketsPage() {
  return (
    <>
      <section className="px-6 pt-36 pb-20 md:px-10 md:pt-52 md:pb-28">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="chapter-num">Future formats</p>
            <h1 className="display mt-6 text-[clamp(2.75rem,6.4vw,6.25rem)] leading-none">
              New ideas, still made from paper first.
            </h1>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-foreground/72 md:col-span-3 md:col-start-10 md:self-end">
            The 2026 deck points toward value-added books, interactive formats and practical
            material substitution.
          </p>
        </div>
      </section>

      <section className="border-t border-border/40">
        <div className="grid md:grid-cols-2">
          <div className="px-6 py-24 md:px-10 md:py-32">
            <p className="chapter-num">Smart ideas</p>
            <h2 className="display mt-5 text-[clamp(2rem,4vw,3.9rem)] leading-none">
              Replace material complexity with design intelligence.
            </h2>
            <div className="mt-10 space-y-4">
              {SMART_IDEAS.map((idea) => (
                <p
                  key={idea}
                  className="border-l border-border/70 pl-4 text-sm leading-relaxed text-foreground/72"
                >
                  {idea}
                </p>
              ))}
            </div>
          </div>
          <div className="relative min-h-[520px] overflow-hidden border-t border-border/40 md:border-l md:border-t-0">
            <img
              src={PROCESS_IMAGES.samples}
              alt="Dream Colour samples and mock-ups"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-border/40 bg-card px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <p className="chapter-num">Product directions</p>
          <div className="mt-10 grid gap-px bg-border/40 md:grid-cols-4">
            {FUTURE_FORMATS.map((format) => (
              <article key={format.title} className="bg-background p-7">
                <h2 className="display text-3xl leading-tight">{format.title}</h2>
                <p className="mt-6 text-sm leading-relaxed text-foreground/68">{format.body}</p>
              </article>
            ))}
          </div>
          <Link
            to="/contact"
            className="mono mt-10 inline-flex border-b border-foreground/40 pb-1 text-[10px] uppercase"
          >
            Discuss a new format
          </Link>
        </div>
      </section>
    </>
  );
}
