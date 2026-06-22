import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/people")({
  head: () => ({
    meta: [
      { title: "People — Dream Colour Team" },
      {
        name: "description",
        content:
          "Meet the Dream Colour team — sales and CSR contacts across the Americas, Europe, Australia, and China.",
      },
      { property: "og:title", content: "People — Dream Colour" },
      { property: "og:description", content: "A real person, in your timezone, who has shipped a book like yours." },
      { property: "og:url", content: "/people" },
    ],
    links: [{ rel: "canonical", href: "/people" }],
  }),
  component: PeoplePage,
});

type Person = {
  name: string;
  role: string;
  bio: string;
  interest: string;
  email: string;
  initials: string;
  tone: string;
};

type Region = {
  id: string;
  label: string;
  color: string;
  x: number;
  y: number;
  people: Person[];
};

const REGIONS: Region[] = [
  {
    id: "americas",
    label: "Americas",
    color: "var(--ink-magenta)",
    x: 22,
    y: 42,
    people: [
      { name: "Maya Aldridge", role: "Director, US & Canada", bio: "Maya has run our New York liaison desk for nine years. She speaks fluent publisher.", interest: "Vintage typewriters", email: "maya@dreamcolour.example", initials: "MA", tone: "var(--ink-magenta)" },
      { name: "Dario Esposito", role: "Account Lead, Latin America", bio: "Dario joined from a São Paulo printer. Spanish, Portuguese, and very direct emails.", interest: "Brazilian jazz", email: "dario@dreamcolour.example", initials: "DE", tone: "var(--ink-vermilion)" },
    ],
  },
  {
    id: "europe",
    label: "Europe",
    color: "var(--ink-cyan)",
    x: 50,
    y: 35,
    people: [
      { name: "Isolde Marchetti", role: "Director, EU & UK", bio: "Based in our small Milan office. Spent a decade at a fine-art press in Verona.", interest: "Handmade paper", email: "isolde@dreamcolour.example", initials: "IM", tone: "var(--ink-cyan)" },
      { name: "Lukas Brandt", role: "Account Lead, DACH & Nordics", bio: "Lukas is the person who said yes to the lace-cut cathedral edition. German, English, French.", interest: "Long-distance cycling", email: "lukas@dreamcolour.example", initials: "LB", tone: "var(--ink-yellow)" },
    ],
  },
  {
    id: "australia",
    label: "Australia & Pacific",
    color: "var(--ink-yellow)",
    x: 80,
    y: 72,
    people: [
      { name: "Hana Whitfield", role: "Director, AU & NZ", bio: "Sydney-based. Previously editorial production at a major children's publisher.", interest: "Ocean swimming", email: "hana@dreamcolour.example", initials: "HW", tone: "var(--ink-yellow)" },
    ],
  },
  {
    id: "asia",
    label: "Asia",
    color: "var(--ink-vermilion)",
    x: 75,
    y: 40,
    people: [
      { name: "Wen Li", role: "Director, China & Japan", bio: "Wen runs our largest desk. Joined Dream Colour in 2008 as a production coordinator.", interest: "Tea ceremony", email: "wen@dreamcolour.example", initials: "WL", tone: "var(--ink-magenta)" },
      { name: "Aoi Tanabe", role: "Account Lead, Japan", bio: "Tokyo-based. Bilingual, with deep knowledge of Japanese specialty paper mills.", interest: "Cinema", email: "aoi@dreamcolour.example", initials: "AT", tone: "var(--ink-cyan)" },
    ],
  },
];

function PeoplePage() {
  const [active, setActive] = useState<string>("americas");
  const region = REGIONS.find((r) => r.id === active)!;

  return (
    <>
      {/* HERO */}
      <section className="px-6 pt-40 pb-16 md:px-12 md:pt-56 md:pb-24">
        <div className="mx-auto max-w-[1600px]">
          <p className="chapter-num">— Our people</p>
          <h1 className="display mt-8 max-w-[20ch] text-[clamp(3rem,8vw,8rem)] leading-[0.92]">
            Find your<br /><span className="italic text-ink-cyan">timezone twin.</span>
          </h1>
          <p className="mt-12 max-w-xl text-foreground/80 text-lg leading-relaxed">
            We don't believe in 24-hour ticket queues. Every region has a director and
            an account lead who personally answer your email — and who have shipped a
            book like the one you're describing.
          </p>
        </div>
      </section>

      {/* MAP */}
      <section className="border-t border-border/40">
        <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-12 md:py-24">
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-border/40 bg-card">
            {/* Abstract world dot-map */}
            <svg viewBox="0 0 100 56" className="absolute inset-0 h-full w-full" aria-hidden="true">
              {Array.from({ length: 1400 }).map((_, i) => {
                const x = (i % 70) * 1.43;
                const y = Math.floor(i / 70) * 2.8;
                // approximate landmass mask via deterministic noise
                const inLand =
                  // Americas
                  (x > 14 && x < 30 && y > 18 && y < 48 && (Math.sin(x * 1.3 + y) > -0.3)) ||
                  // Europe
                  (x > 44 && x < 56 && y > 18 && y < 30 && Math.sin(x + y * 1.5) > -0.4) ||
                  // Africa
                  (x > 46 && x < 58 && y > 28 && y < 48 && Math.sin(x * 0.8 + y) > -0.2) ||
                  // Asia
                  (x > 56 && x < 80 && y > 16 && y < 38 && Math.sin(x * 0.9 - y) > -0.4) ||
                  // Australia
                  (x > 76 && x < 88 && y > 38 && y < 48 && Math.sin(x - y * 0.9) > -0.5);
                if (!inLand) return null;
                return <circle key={i} cx={x} cy={y} r="0.32" fill="currentColor" className="text-foreground/30" />;
              })}
            </svg>

            {/* Region pins */}
            {REGIONS.map((r) => (
              <button
                key={r.id}
                onClick={() => setActive(r.id)}
                className="absolute -translate-x-1/2 -translate-y-1/2 group"
                style={{ left: `${r.x}%`, top: `${r.y}%` }}
                aria-label={`Show ${r.label} team`}
              >
                <span className={`relative block h-3 w-3 rounded-full transition-transform ${active === r.id ? "scale-150" : "group-hover:scale-125"}`} style={{ background: r.color, boxShadow: `0 0 0 4px ${r.color}22, 0 0 24px ${r.color}88` }} />
                {active === r.id && (
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 whitespace-nowrap mono text-[10px] uppercase tracking-[0.25em] text-foreground">
                    {r.label}
                  </span>
                )}
                <span className="absolute inset-0 animate-ping rounded-full opacity-50" style={{ background: r.color }} />
              </button>
            ))}

            {/* Region label tabs */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1">
              {REGIONS.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setActive(r.id)}
                  className={`mono px-3 py-2 text-[10px] uppercase tracking-[0.2em] transition-colors ${
                    active === r.id ? "bg-foreground text-background" : "bg-background/60 text-foreground/70 hover:bg-background"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {/* Active region people */}
          <div className="mt-16">
            <div className="flex items-baseline justify-between">
              <h2 className="display text-3xl md:text-5xl">{region.label}</h2>
              <p className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                {region.people.length} contact{region.people.length > 1 ? "s" : ""}
              </p>
            </div>

            <div className="mt-12 grid gap-px bg-border/40 sm:grid-cols-2 lg:grid-cols-3">
              {region.people.map((p) => (
                <article key={p.email} className="group bg-background p-8 hover:bg-card transition-colors">
                  <div
                    className="flex h-32 w-32 items-center justify-center rounded-full"
                    style={{
                      background: `radial-gradient(circle at 30% 30%, ${p.tone}22, transparent 70%), linear-gradient(135deg, ${p.tone}33, transparent)`,
                      border: `1px solid ${p.tone}55`,
                    }}
                  >
                    <span className="display text-4xl" style={{ color: p.tone }}>{p.initials}</span>
                  </div>
                  <h3 className="display mt-8 text-2xl">{p.name}</h3>
                  <p className="mono mt-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{p.role}</p>
                  <p className="mt-4 text-sm text-foreground/80 leading-relaxed">{p.bio}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-border/40 pt-4">
                    <p className="text-xs text-muted-foreground">Outside the office: <span className="text-foreground/85 italic">{p.interest}</span></p>
                  </div>
                  <a href={`mailto:${p.email}`} className="ink-link mono mt-4 inline-block text-[11px] uppercase tracking-[0.2em]">
                    {p.email}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NOTE */}
      <section className="border-t border-border/40 px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-3xl">
          <p className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">— On photography</p>
          <p className="display mt-4 text-2xl text-foreground/85 italic leading-relaxed">
            We are commissioning a series of artistic portraits with a Hong Kong
            photographer. Until they're finished, we're showing our team as the
            initials they sign at the bottom of every quote.
          </p>
        </div>
      </section>
    </>
  );
}
