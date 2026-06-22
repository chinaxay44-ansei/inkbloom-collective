import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import workPopup from "../assets/work-popup.jpg";
import workLuxury from "../assets/work-luxury.jpg";
import workBoard from "../assets/work-board.jpg";
import workCoffee from "../assets/work-coffee.jpg";
import heroInk from "../assets/hero-ink.jpg";
import futureVision from "../assets/future-vision.jpg";
import capMachinery from "../assets/cap-machinery.jpg";
import capPaper from "../assets/cap-paper.jpg";
import capAutomation from "../assets/cap-automation.jpg";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Work — Dream Colour Portfolio" },
      {
        name: "description",
        content:
          "Selected work — pop-up books, board books, novelty, luxury packaging, gift sets, coffee-table editions, religious publishing.",
      },
      { property: "og:title", content: "Selected Work — Dream Colour" },
      { property: "og:description", content: "A gallery of what we've engineered for the world's most ambitious publishers." },
      { property: "og:url", content: "/portfolio" },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: PortfolioPage,
});

const CATEGORIES = ["All", "Pop-up", "Board", "Novelty", "Luxury", "Coffee-table", "Gift sets", "Future"] as const;
type Cat = (typeof CATEGORIES)[number];

type Piece = {
  title: string;
  publisher: string;
  cat: Cat;
  src: string;
  aspect: string;
  span?: string;
};

const PIECES: Piece[] = [
  { title: "Lace-cut cathedral edition", publisher: "Atelier d'Or, Paris", cat: "Pop-up", src: workPopup, aspect: "aspect-[4/5]", span: "md:col-span-2 md:row-span-2" },
  { title: "Atelier gift vault", publisher: "Maison Rivière, Brussels", cat: "Luxury", src: workLuxury, aspect: "aspect-[4/5]" },
  { title: "Modernism volume II", publisher: "Stein & Lange, NY", cat: "Coffee-table", src: workCoffee, aspect: "aspect-[4/5]" },
  { title: "First Words board set", publisher: "Kindergarten Press, AU", cat: "Board", src: workBoard, aspect: "aspect-square" },
  { title: "Splatter cover concept", publisher: "Internal R&D", cat: "Future", src: futureVision, aspect: "aspect-[16/10]", span: "md:col-span-2" },
  { title: "Process: ink room study", publisher: "Documentary series", cat: "Future", src: heroInk, aspect: "aspect-square" },
  { title: "Press hall: signature 32", publisher: "Documentary series", cat: "Novelty", src: capMachinery, aspect: "aspect-[16/10]", span: "md:col-span-2" },
  { title: "Deckled edge cream stock", publisher: "Cormorant Editions", cat: "Coffee-table", src: capPaper, aspect: "aspect-[16/10]" },
  { title: "Robotic assembly line 03", publisher: "Behind the scenes", cat: "Novelty", src: capAutomation, aspect: "aspect-[4/5]" },
];

function PortfolioPage() {
  const [active, setActive] = useState<Cat>("All");
  const filtered = active === "All" ? PIECES : PIECES.filter((p) => p.cat === active);

  return (
    <>
      {/* HERO */}
      <section className="px-6 pt-40 pb-16 md:px-12 md:pt-56 md:pb-24">
        <div className="mx-auto max-w-[1600px]">
          <p className="chapter-num">— Selected work</p>
          <h1 className="display mt-8 max-w-[20ch] text-[clamp(3rem,8vw,8rem)] leading-[0.92]">
            Each one began with<br /><span className="italic text-ink-magenta">a brief no one else would take.</span>
          </h1>
        </div>
      </section>

      {/* FILTERS */}
      <section className="sticky top-[72px] z-30 border-y border-border/40 bg-background/85 backdrop-blur-md">
        <div className="mx-auto max-w-[1600px] flex flex-wrap gap-1 px-6 py-3 md:px-12">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`mono px-4 py-2 text-[10px] uppercase tracking-[0.2em] transition-colors ${
                active === c ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* GRID */}
      <section className="px-6 py-12 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border/40">
            {filtered.map((p) => (
              <article key={p.title} className={`group relative overflow-hidden bg-background ${p.span ?? ""}`}>
                <img src={p.src} alt={p.title} loading="lazy" className={`${p.aspect} w-full object-cover transition-transform duration-[1.4s] group-hover:scale-[1.04]`} />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-background via-background/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="p-8">
                    <p className="mono text-[10px] uppercase tracking-[0.25em] text-ink-yellow">{p.cat} · {p.publisher}</p>
                    <p className="display mt-2 text-2xl">{p.title}</p>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 p-4 md:hidden">
                  <p className="mono text-[10px] uppercase tracking-[0.25em] text-ink-yellow">{p.cat}</p>
                  <p className="display mt-1 text-lg">{p.title}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* NOTE */}
      <section className="px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">— A note on the work shown</p>
          <p className="display mt-6 text-2xl text-foreground/85 italic leading-relaxed">
            We share what our publishers allow us to share. The most interesting projects
            in our shop right now are under NDA. Ask us about them.
          </p>
          <Link to="/contact" className="mono mt-8 inline-flex items-center gap-2 border-b border-foreground/40 pb-1 text-xs uppercase tracking-[0.25em]">
            Request the private deck →
          </Link>
        </div>
      </section>
    </>
  );
}
