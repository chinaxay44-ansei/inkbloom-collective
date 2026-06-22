import { createFileRoute, Link } from "@tanstack/react-router";
import capMachinery from "../assets/cap-machinery.jpg";
import capAutomation from "../assets/cap-automation.jpg";
import capPaper from "../assets/cap-paper.jpg";
import capInk from "../assets/cap-ink.jpg";

export const Route = createFileRoute("/capabilities")({
  head: () => ({
    meta: [
      { title: "Capabilities — Dream Colour Printing" },
      {
        name: "description",
        content:
          "Printing, paper engineering, custom machinery, automation, sourcing, and complex finishing for ambitious book and packaging projects.",
      },
      { property: "og:title", content: "Capabilities — Dream Colour" },
      {
        property: "og:description",
        content: "Twelve disciplines, one workshop. The presses, the rigs, and the people behind every Dream Colour book.",
      },
      { property: "og:url", content: "/capabilities" },
    ],
    links: [{ rel: "canonical", href: "/capabilities" }],
  }),
  component: CapPage,
});

const ALL_CAPS = [
  { n: "01", title: "Printing & Colour", body: "Up to 8-colour offset, Pantone matching, fluorescents, metallics, and double-hit blacks. Press operators with twenty-year tenures." },
  { n: "02", title: "Paper Engineering", body: "From simple lift-flaps to multi-tier pop-up architecture. Our paper engineers prototype every mechanism before tooling." },
  { n: "03", title: "Pop-up & Novelty Books", body: "Pull-tabs, wheels, sliders, sound modules, scratch-and-sniff, glow-in-the-dark. We've built them all." },
  { n: "04", title: "Board Books", body: "Specialty board substrates, rounded corners, soft-touch finishes, embedded plush, sound chips." },
  { n: "05", title: "Complex Finishing", body: "Foil stamping, blind and registered embossing, die-cutting, laser cutting, UV spot varnish, soft-touch lamination." },
  { n: "06", title: "Custom Machinery", body: "We modify and build presses, cutters, and assembly rigs in-house when standard equipment can't deliver a structure." },
  { n: "07", title: "Automation", body: "Robotic handling lines, vision-based QC, automated packing. Small batch sizes don't lose machine economics." },
  { n: "08", title: "Luxury Packaging", body: "Rigid setup boxes, magnetic closures, fabric wraps, silk linings, custom hinges and inserts." },
  { n: "09", title: "Gift Sets", body: "Multi-component sets — boxed games, sticker kits, plush + book, multi-format publisher promo." },
  { n: "10", title: "Sourcing", body: "Specialty papers from Japan and Europe, fabrics, gift components, accessory tooling. One PO, one accountable supplier." },
  { n: "11", title: "Quality Control", body: "In-line vision, full-batch destructive testing on novelty mechanisms, third-party safety audits on demand." },
  { n: "12", title: "Sustainable Materials", body: "FSC-certified stocks, soy and vegetable inks, recyclable cartonboard, plastic-free packaging options." },
];

function CapPage() {
  return (
    <>
      {/* HERO */}
      <section className="px-6 pt-40 pb-24 md:px-12 md:pt-56 md:pb-32">
        <div className="mx-auto max-w-[1600px]">
          <p className="chapter-num">— Capabilities</p>
          <h1 className="display mt-8 max-w-[18ch] text-[clamp(3rem,8vw,8rem)] leading-[0.92]">
            Twelve disciplines.<br />
            <span className="italic text-ink-cyan">One workshop.</span>
          </h1>
          <p className="mt-12 max-w-xl text-foreground/80 text-lg leading-relaxed">
            We are not specialists in any single book format — we are specialists in the
            ones publishers can't get made anywhere else.
          </p>
        </div>
      </section>

      {/* GRID */}
      <section className="border-t border-border/40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12">
          <ul className="grid gap-px bg-border/40 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_CAPS.map((c) => (
              <li key={c.n} className="group bg-background p-10 hover:bg-card transition-colors">
                <div className="flex items-baseline justify-between">
                  <p className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{c.n}</p>
                  <span className="h-1 w-6 bg-foreground/20 group-hover:bg-ink-yellow transition-colors" />
                </div>
                <h3 className="display mt-6 text-2xl">{c.title}</h3>
                <p className="mt-4 text-sm text-foreground/75 leading-relaxed">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CUSTOM MACHINERY DEEP DIVE */}
      <section className="border-t border-border/40">
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:min-h-[700px] order-2 md:order-1">
            <img src={capMachinery} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-center px-6 py-24 md:px-16 md:py-32 order-1 md:order-2">
            <p className="chapter-num">— Deep dive 01</p>
            <h2 className="display mt-4 text-[clamp(2rem,4.5vw,4rem)] leading-[0.95]">
              When the rig doesn't exist,<br />
              <span className="italic text-ink-magenta">we build it.</span>
            </h2>
            <div className="mt-8 space-y-5 text-foreground/85 leading-relaxed">
              <p>
                Every commercial press is designed around the most common book format —
                which means none of them are designed for the books our clients actually
                want to make.
              </p>
              <p>
                Our in-house engineering team modifies existing presses and builds new
                rigs from scratch — for compound pop-ups, layered die-cuts, recessed
                inlays, integrated electronics, and finishing combinations no commodity
                factory will quote.
              </p>
              <p>
                It is the single reason a US children's publisher with a difficult brief
                ends up working with a small factory in Guangdong instead of one of the
                large ones down the road.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AUTOMATION + INK STRIP */}
      <section className="border-t border-border/40">
        <div className="grid md:grid-cols-2">
          <div className="border-r border-border/40 px-6 py-24 md:px-12 md:py-32">
            <p className="chapter-num">— Deep dive 02</p>
            <h3 className="display mt-4 text-3xl md:text-4xl leading-tight">Automation, without losing the hand.</h3>
            <p className="mt-6 text-foreground/75 max-w-md">
              Robotic handling for high-volume runs. Computer-vision QC for every novelty
              mechanism. But the proof sheet is still signed by a human, every morning.
            </p>
            <img src={capAutomation} alt="" aria-hidden="true" loading="lazy" className="mt-12 aspect-[16/9] w-full object-cover" />
          </div>
          <div className="px-6 py-24 md:px-12 md:py-32">
            <p className="chapter-num">— Deep dive 03</p>
            <h3 className="display mt-4 text-3xl md:text-4xl leading-tight">Sourcing as a discipline.</h3>
            <p className="mt-6 text-foreground/75 max-w-md">
              Specialty paper from Japan, novelty components from Germany, fabric from
              Italy, soy inks from local mills. One project manager, one accountable PO,
              one delivery date.
            </p>
            <img src={capPaper} alt="" aria-hidden="true" loading="lazy" className="mt-12 aspect-[16/9] w-full object-cover" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/40 px-6 py-32 md:px-12 md:py-48">
        <div className="mx-auto max-w-[1600px] grid gap-8 md:grid-cols-12">
          <h2 className="display md:col-span-8 text-[clamp(2rem,5vw,4.5rem)] leading-[0.95]">
            Bring us the brief other factories can't quote.
          </h2>
          <div className="md:col-span-3 md:col-start-10 md:self-end">
            <Link to="/contact" className="mono inline-flex items-center gap-3 bg-foreground px-6 py-4 text-[11px] uppercase tracking-[0.25em] text-background hover:bg-ink-yellow transition-colors">
              Start a project →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
