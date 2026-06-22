import { createFileRoute, Link } from "@tanstack/react-router";
import sustainForest from "../assets/sustain-forest.jpg";
import capPaper from "../assets/cap-paper.jpg";

export const Route = createFileRoute("/sustainability")({
  head: () => ({
    meta: [
      { title: "Sustainability — Dream Colour Printing" },
      {
        name: "description",
        content:
          "FSC-certified papers, soy-based inks, recyclable packaging, and responsible sourcing. Documented, audit-ready, never greenwashed.",
      },
      { property: "og:title", content: "Sustainability — Dream Colour" },
      { property: "og:description", content: "What we use, what we audit, and what we're still working on." },
      { property: "og:url", content: "/sustainability" },
    ],
    links: [{ rel: "canonical", href: "/sustainability" }],
  }),
  component: SustainPage,
});

const COMMITMENTS = [
  { n: "01", title: "FSC-certified paper stocks", body: "Default offering across all children's, board, and trade titles. Mixed-credit and FSC 100% available on request." },
  { n: "02", title: "Soy & vegetable-based inks", body: "Standard on every offset job. Lower VOC emissions and improved recyclability of printed sheets." },
  { n: "03", title: "Recyclable cartonboard", body: "Luxury packaging structures built from kraft and grey board with water-based adhesives wherever the design allows." },
  { n: "04", title: "Plastic-free options", body: "Paper banding, glassine, and tissue wraps replace shrink and bubble on supported product categories." },
  { n: "05", title: "Responsible sourcing", body: "Tier-1 paper mills audited annually. Component suppliers must provide material safety and origin documentation before approval." },
  { n: "06", title: "Energy & waste", body: "Solar panels across the main production hall. Sheet-waste tracking per job, with targets reviewed quarterly." },
];

function SustainPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative px-6 pt-40 pb-32 md:px-12 md:pt-56 md:pb-48 overflow-hidden">
        <img src={sustainForest} alt="" aria-hidden="true" loading="eager" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
        <div className="relative z-10 mx-auto max-w-[1600px]">
          <p className="chapter-num">— Sustainability</p>
          <h1 className="display mt-8 max-w-[18ch] text-[clamp(3rem,8vw,8rem)] leading-[0.92]">
            We are honest about<br /><span className="italic text-ink-yellow">what we use.</span>
          </h1>
          <p className="mt-12 max-w-xl text-foreground/85 text-lg leading-relaxed">
            Our American and European publishers are responsible for the impact of every
            title they ship. We are part of that conversation, on the record, with
            audit-ready documentation — not vague promises.
          </p>
        </div>
      </section>

      {/* COMMITMENTS */}
      <section className="border-t border-border/40">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12">
          <ul className="grid gap-px bg-border/40 sm:grid-cols-2 lg:grid-cols-3">
            {COMMITMENTS.map((c) => (
              <li key={c.n} className="group bg-background p-10 hover:bg-card transition-colors">
                <div className="flex items-baseline justify-between">
                  <p className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{c.n}</p>
                  <span className="h-1 w-6 bg-foreground/20 group-hover:bg-emerald-400/80 transition-colors" />
                </div>
                <h3 className="display mt-6 text-2xl leading-tight">{c.title}</h3>
                <p className="mt-4 text-sm text-foreground/75 leading-relaxed">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TRANSPARENCY */}
      <section className="border-t border-border/40">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-6 py-32 md:grid-cols-12 md:px-12 md:py-48">
          <p className="chapter-num md:col-span-2">— A note on certifications</p>
          <div className="md:col-span-8 md:col-start-4">
            <h2 className="display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05]">
              We will not claim what we cannot prove.
            </h2>
            <div className="mt-8 space-y-6 text-foreground/85 leading-relaxed text-[17px]">
              <p>
                The page above describes what we use as standard practice on most
                projects. Specific certifications applicable to your title — FSC
                chain-of-custody, REACH compliance, CPSIA, GREENGUARD — will be issued
                on a per-project basis after material specification.
              </p>
              <p>
                If a client asks for a claim we cannot document, we say so. That has
                cost us projects. We are at peace with that.
              </p>
              <p className="display italic text-ink-cream text-xl">
                Ask us for the current documentation pack before you write us into your
                sustainability report. We'll send the real one.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative border-t border-border/40">
        <img src={capPaper} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
        <div className="relative z-10 mx-auto max-w-[1600px] px-6 py-32 md:px-12 md:py-48">
          <h2 className="display max-w-3xl text-[clamp(2rem,5vw,4.5rem)] leading-[0.95]">
            Request our materials & certifications dossier.
          </h2>
          <Link to="/contact" className="mono mt-12 inline-flex items-center gap-3 bg-foreground px-6 py-4 text-[11px] uppercase tracking-[0.25em] text-background hover:bg-ink-yellow transition-colors">
            Request dossier →
          </Link>
        </div>
      </section>
    </>
  );
}
