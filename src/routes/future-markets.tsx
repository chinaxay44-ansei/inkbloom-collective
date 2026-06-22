import { createFileRoute, Link } from "@tanstack/react-router";
import futureVision from "../assets/future-vision.jpg";
import workCoffee from "../assets/work-coffee.jpg";
import workLuxury from "../assets/work-luxury.jpg";

export const Route = createFileRoute("/future-markets")({
  head: () => ({
    meta: [
      { title: "Future Markets — Dream Colour" },
      {
        name: "description",
        content:
          "Adult trade, luxury packaging, religious publishing, coffee-table editions, brand collaborations. Where Dream Colour is going next.",
      },
      { property: "og:title", content: "Future Markets — Dream Colour" },
      { property: "og:description", content: "We're not just children's books. Where we're going next." },
      { property: "og:url", content: "/future-markets" },
    ],
    links: [{ rel: "canonical", href: "/future-markets" }],
  }),
  component: FuturePage,
});

const MARKETS = [
  "Adult trade",
  "Adult novelty",
  "Religious publishing",
  "Coffee-table editions",
  "Luxury packaging",
  "Gift products",
  "Brand collaboration paper goods",
  "High-end editorial publishing",
  "Boutique retail product",
];

function FuturePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden px-6 pt-40 pb-24 md:px-12 md:pt-56 md:pb-32">
        <img src={futureVision} alt="" aria-hidden="true" loading="eager" className="absolute inset-0 h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />
        <div className="relative z-10 mx-auto max-w-[1600px]">
          <p className="chapter-num">— Future markets</p>
          <h1 className="display mt-8 max-w-[18ch] text-[clamp(3rem,9vw,9rem)] leading-[0.92]">
            We are not<br /><span className="italic text-ink-magenta">a children's book factory.</span>
          </h1>
          <p className="mt-12 max-w-xl text-foreground/90 text-lg leading-relaxed">
            We are a custom paper-engineering workshop that happens to make a great many
            beautiful children's books. The next thirty years will look different.
          </p>
        </div>
      </section>

      {/* MARKETS LIST */}
      <section className="border-t border-border/40 bg-background">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-32">
          <ul className="divide-y divide-border/40">
            {MARKETS.map((m, i) => (
              <li key={m} className="group flex items-baseline justify-between py-6 md:py-8">
                <div className="flex items-baseline gap-6 md:gap-12">
                  <span className="mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display text-[clamp(1.75rem,4.5vw,4rem)] leading-tight transition-transform duration-500 group-hover:translate-x-3 group-hover:text-ink-yellow">
                    {m}
                  </span>
                </div>
                <span aria-hidden className="mono hidden text-xs text-muted-foreground md:inline opacity-0 transition-opacity group-hover:opacity-100">
                  In conversation →
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SPLIT: LUXURY + EDITORIAL */}
      <section className="border-t border-border/40">
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden md:aspect-auto md:min-h-[700px]">
            <img src={workLuxury} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-10 md:p-16">
              <p className="mono text-[10px] uppercase tracking-[0.25em] text-ink-yellow">Vector 01</p>
              <h2 className="display mt-4 text-3xl md:text-5xl leading-tight">Luxury packaging.</h2>
              <p className="mt-4 max-w-md text-foreground/80">Foiled vaults, silk linings, magnetic closures. Our custom-machinery practice translates directly to high-end retail product.</p>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden md:aspect-auto md:min-h-[700px]">
            <img src={workCoffee} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-10 md:p-16">
              <p className="mono text-[10px] uppercase tracking-[0.25em] text-ink-yellow">Vector 02</p>
              <h2 className="display mt-4 text-3xl md:text-5xl leading-tight">High-end editorial.</h2>
              <p className="mt-4 max-w-md text-foreground/80">Coffee-table monographs, museum editions, gallery catalogues. Smyth-sewn, uncoated stocks, foil-stamped spines.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/40 px-6 py-32 md:px-12 md:py-48">
        <div className="mx-auto max-w-[1600px]">
          <p className="chapter-num">— Have an unusual brief?</p>
          <h2 className="display mt-6 max-w-[16ch] text-[clamp(2rem,6vw,5.5rem)] leading-[0.95]">
            Tell us what doesn't exist yet.
          </h2>
          <Link to="/contact" className="mono mt-12 inline-flex items-center gap-3 bg-foreground px-6 py-4 text-[11px] uppercase tracking-[0.25em] text-background hover:bg-ink-yellow transition-colors">
            Open a conversation →
          </Link>
        </div>
      </section>
    </>
  );
}
