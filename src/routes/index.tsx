import { createFileRoute, Link } from "@tanstack/react-router";
import heroInk from "../assets/hero-ink.jpg";
import workPopup from "../assets/work-popup.jpg";
import workLuxury from "../assets/work-luxury.jpg";
import workCoffee from "../assets/work-coffee.jpg";
import capInk from "../assets/cap-ink.jpg";
import capMachinery from "../assets/cap-machinery.jpg";
import capAutomation from "../assets/cap-automation.jpg";
import cultureDinner from "../assets/culture-dinner.jpg";
import sustainForest from "../assets/sustain-forest.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dream Colour — Colour, craft, and custom engineering for ambitious books" },
      {
        name: "description",
        content:
          "A high-end book manufacturer for international publishers. Children's, pop-up, novelty, luxury packaging — engineered with custom machinery in Guangdong.",
      },
      { property: "og:title", content: "Dream Colour — Custom book manufacturing" },
      {
        property: "og:description",
        content: "Colour, craft, and custom engineering for the world's most imaginative books.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const CAPABILITIES = [
  { n: "01", title: "Printing & Colour", note: "CMYK + spot, fluorescents, metallics" },
  { n: "02", title: "Paper Engineering", note: "Pop-up structures, mechanical reveals" },
  { n: "03", title: "Novelty Books", note: "Pull-tabs, wheels, lift-flaps, sound" },
  { n: "04", title: "Complex Finishing", note: "Foil, emboss, die-cut, soft-touch" },
  { n: "05", title: "Custom Machinery", note: "We build the tools the work demands" },
  { n: "06", title: "Automation", note: "Robotic handling, vision QC" },
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[100svh] overflow-hidden grain">
        <img
          src={heroInk}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-65"
          fetchPriority="high"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/30 to-background" />

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1600px] flex-col px-6 pb-16 pt-40 md:px-12 md:pb-24 md:pt-48">
          <p className="chapter-num animate-[ink-rise_0.8s_ease-out_both]" style={{ animationDelay: "0.2s" }}>
            01 — Dream Colour Printing · Est. 1995
          </p>
          <h1
            className="display mt-8 max-w-[18ch] text-[clamp(3rem,9vw,9rem)] leading-[0.92] animate-[ink-rise_1s_ease-out_both]"
            style={{ animationDelay: "0.4s" }}
          >
            Colour, craft, and{" "}
            <span className="italic text-ink-yellow">custom engineering</span> for the
            world's most imaginative books.
          </h1>

          <div
            className="mt-auto flex flex-col gap-10 pt-16 md:flex-row md:items-end md:justify-between animate-[ink-rise_1s_ease-out_both]"
            style={{ animationDelay: "0.7s" }}
          >
            <p className="max-w-md text-base text-foreground/80 leading-relaxed">
              We build the machines, mix the inks, and engineer the paper structures other
              factories say can't be done — for publishers from New York to Sydney.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="mono inline-flex items-center gap-3 bg-foreground px-6 py-4 text-[11px] uppercase tracking-[0.25em] text-background hover:bg-ink-yellow transition-colors"
              >
                Start a project <span aria-hidden>→</span>
              </Link>
              <Link
                to="/portfolio"
                className="mono inline-flex items-center gap-3 border border-foreground/40 px-6 py-4 text-[11px] uppercase tracking-[0.25em] hover:border-foreground transition-colors"
              >
                View the work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="border-t border-border/40">
        <div className="mx-auto max-w-[1600px] px-6 py-32 md:px-12 md:py-48">
          <div className="grid gap-12 md:grid-cols-12">
            <p className="chapter-num md:col-span-2">02 — Manifesto</p>
            <div className="md:col-span-9 md:col-start-4">
              <p className="display text-[clamp(1.75rem,3.5vw,3.25rem)] leading-[1.15] text-foreground/95">
                We are a small factory with very strong machines.
                <br />
                <span className="text-muted-foreground">
                  Three decades ago Albert Chan started Dream Colour with one belief —
                </span>
                <br />
                that a book is a physical idea, and the best ideas deserve
                <span className="italic text-ink-magenta"> the most generous craft. </span>
                We still believe it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="border-t border-border/40 bg-background">
        <div className="mx-auto max-w-[1600px] px-6 pt-24 md:px-12">
          <div className="flex items-end justify-between">
            <div>
              <p className="chapter-num">03 — Selected work</p>
              <h2 className="display mt-4 text-[clamp(2.25rem,5vw,4.5rem)]">
                Built spread by spread.
              </h2>
            </div>
            <Link to="/portfolio" className="mono hidden text-xs uppercase tracking-[0.2em] ink-link md:inline-block">
              All work →
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-px bg-border/40 md:grid-cols-3">
          {[
            { src: workPopup, kicker: "Pop-up · Cathedral edition", title: "Lace-cut paper architecture" },
            { src: workLuxury, kicker: "Luxury packaging · Atelier set", title: "Foiled green silk vault" },
            { src: workCoffee, kicker: "Coffee-table · Modernism vol. II", title: "100lb uncoated, smyth-sewn" },
          ].map((w) => (
            <article key={w.title} className="group relative overflow-hidden bg-background">
              <img src={w.src} alt={w.title} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background to-transparent p-6 pt-24">
                <p className="mono text-[10px] uppercase tracking-[0.25em] text-ink-yellow">{w.kicker}</p>
                <p className="display mt-2 text-2xl">{w.title}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CAPABILITIES PREVIEW */}
      <section className="border-t border-border/40">
        <div className="mx-auto max-w-[1600px] px-6 py-32 md:px-12 md:py-44">
          <div className="grid gap-16 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="chapter-num">04 — Capabilities</p>
              <h2 className="display mt-4 text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.95]">
                A workshop that <span className="italic text-ink-cyan">builds its own tools.</span>
              </h2>
              <p className="mt-8 max-w-sm text-foreground/75">
                Off-the-shelf presses produce off-the-shelf books. We engineer the rigs
                that make multi-effect spreads possible — and then we run them at scale.
              </p>
              <Link to="/capabilities" className="mono mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] ink-link">
                Explore capabilities →
              </Link>
            </div>

            <ul className="md:col-span-7 md:col-start-6 grid grid-cols-1 sm:grid-cols-2 gap-px bg-border/40">
              {CAPABILITIES.map((c) => (
                <li key={c.n} className="bg-background p-8 hover:bg-card transition-colors">
                  <p className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{c.n}</p>
                  <p className="display mt-4 text-xl">{c.title}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{c.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CULTURE STRIP */}
      <section className="relative border-t border-border/40">
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[680px]">
            <img src={cultureDinner} alt="Dream Colour team sharing dinner together" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-center px-6 py-20 md:px-16 md:py-32">
            <p className="chapter-num">05 — A day at Dream Colour</p>
            <h2 className="display mt-6 text-[clamp(2rem,4vw,3.75rem)] leading-[0.95]">
              The book is the product.
              <br />
              <span className="italic text-ink-vermilion">The people make it.</span>
            </h2>
            <p className="mt-8 max-w-md text-foreground/80 leading-relaxed">
              Lunch is shared at long tables. Nap chairs unfold into beds. Our team has
              built this culture together for nearly thirty years — and our clients can
              feel it in every spread we ship.
            </p>
            <Link to="/about" className="mono mt-10 inline-flex w-fit items-center gap-2 text-xs uppercase tracking-[0.25em] ink-link">
              Meet Albert & Snowy →
            </Link>
          </div>
        </div>
      </section>

      {/* INK STRIP */}
      <section className="relative h-[40vh] min-h-[320px] overflow-hidden border-t border-border/40">
        <img src={capInk} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/30 to-transparent" />
        <div className="relative z-10 mx-auto flex h-full max-w-[1600px] items-end px-6 pb-16 md:px-12">
          <p className="display text-[clamp(2rem,5vw,4.5rem)] max-w-2xl leading-[0.95]">
            <span className="text-ink-cyan">Cyan.</span>{" "}
            <span className="text-ink-magenta">Magenta.</span>{" "}
            <span className="text-ink-yellow">Yellow.</span>{" "}
            <span className="text-muted-foreground">Key.</span>
            <br />
            <span className="italic text-muted-foreground">All the colour you'll ever need.</span>
          </p>
        </div>
      </section>

      {/* SUSTAINABILITY + AUTOMATION SPLIT */}
      <section className="border-t border-border/40">
        <div className="grid md:grid-cols-2">
          <div className="border-r border-border/40 px-6 py-24 md:px-12 md:py-32">
            <p className="chapter-num">06 — Sustainability</p>
            <h3 className="display mt-4 text-3xl md:text-4xl leading-tight">Materials chosen with intent.</h3>
            <p className="mt-6 text-foreground/75 max-w-md">
              FSC-certified papers, soy-based inks, recyclable cartonboard, responsible
              sourcing. Documented, audit-ready, never greenwashed.
            </p>
            <img src={sustainForest} alt="" aria-hidden="true" loading="lazy" className="mt-12 aspect-[16/9] w-full object-cover" />
            <Link to="/sustainability" className="mono mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] ink-link">
              Our materials →
            </Link>
          </div>
          <div className="px-6 py-24 md:px-12 md:py-32">
            <p className="chapter-num">07 — Custom machinery</p>
            <h3 className="display mt-4 text-3xl md:text-4xl leading-tight">When the rig doesn't exist, we build it.</h3>
            <p className="mt-6 text-foreground/75 max-w-md">
              In-house engineering converts standard equipment into bespoke production
              lines for pop-ups, novelty mechanisms, and multi-effect spreads.
            </p>
            <img src={capAutomation} alt="" aria-hidden="true" loading="lazy" className="mt-12 aspect-[16/9] w-full object-cover" />
            <Link to="/capabilities" className="mono mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] ink-link">
              Inside the workshop →
            </Link>
          </div>
        </div>
      </section>

      {/* REGIONAL CONTACTS */}
      <section className="border-t border-border/40 bg-card">
        <div className="mx-auto max-w-[1600px] px-6 py-32 md:px-12">
          <p className="chapter-num">08 — Talk to your region</p>
          <h2 className="display mt-4 text-[clamp(2rem,4.5vw,4rem)] max-w-2xl leading-[0.95]">
            A real person, in your timezone, who has shipped a book like yours.
          </h2>

          <div className="mt-16 grid gap-px bg-border/40 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { region: "Americas", lead: "Reach our New York liaison", color: "var(--ink-magenta)" },
              { region: "Europe", lead: "London & continental publishers", color: "var(--ink-cyan)" },
              { region: "Australia", lead: "Pacific market specialist", color: "var(--ink-yellow)" },
              { region: "Asia", lead: "China & Japan production lead", color: "var(--ink-vermilion)" },
            ].map((r) => (
              <Link to="/people" key={r.region} className="group block bg-card p-8 hover:bg-background transition-colors">
                <span className="block h-2 w-8" style={{ background: r.color }} />
                <p className="display mt-6 text-2xl">{r.region}</p>
                <p className="mt-3 text-sm text-muted-foreground">{r.lead}</p>
                <span className="mono mt-8 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em]">
                  Meet the team <span aria-hidden>→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
