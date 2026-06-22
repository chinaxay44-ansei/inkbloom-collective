import { createFileRoute, Link } from "@tanstack/react-router";
import founderAlbert from "../assets/founder-albert.jpg";
import leaderSnowy from "../assets/leader-snowy.jpg";
import cultureNaptime from "../assets/culture-naptime.jpg";
import cultureDinner from "../assets/culture-dinner.jpg";
import capMachinery from "../assets/cap-machinery.jpg";
import capPaper from "../assets/cap-paper.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — Dream Colour Printing" },
      {
        name: "description",
        content:
          "The founders, the people, and the culture behind Dream Colour. How Albert Chan and Snowy Peng built a printer that prizes craft, colour, and humans.",
      },
      { property: "og:title", content: "Our Story — Dream Colour" },
      {
        property: "og:description",
        content: "A printer built by people who believe books are physical ideas worth crafting generously.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="px-6 pt-40 pb-24 md:px-12 md:pt-56 md:pb-32">
        <div className="mx-auto max-w-[1600px]">
          <p className="chapter-num">— Our Story</p>
          <h1 className="display mt-8 max-w-[20ch] text-[clamp(3rem,8vw,8rem)] leading-[0.92]">
            A factory <span className="italic text-ink-magenta">built by people</span> who refuse to call a book a unit.
          </h1>
          <p className="mt-12 max-w-xl text-foreground/80 text-lg leading-relaxed">
            We are not a corporation. We are a workshop in Guangdong, started in 1995 by
            a quiet man who liked colour. Thirty years later it is still about colour —
            and the people who care enough to mix it just right.
          </p>
        </div>
      </section>

      {/* FOUNDER ALBERT */}
      <section className="border-t border-border/40">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-6 py-24 md:grid-cols-12 md:px-12 md:py-40">
          <div className="md:col-span-5">
            <img src={founderAlbert} alt="Albert Chan, founder of Dream Colour" loading="lazy" className="aspect-[4/5] w-full object-cover grayscale" />
            <p className="mono mt-4 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              Albert Chan · Founder · Guangdong, 1995
            </p>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="chapter-num">— The founder</p>
            <h2 className="display mt-4 text-[clamp(2rem,4.5vw,4rem)] leading-[0.95]">
              Albert started with one press,<br />
              <span className="italic text-ink-yellow">one promise to himself,</span>
              <br />
              and a single client.
            </h2>
            <div className="mt-12 space-y-6 text-foreground/85 leading-relaxed text-[17px]">
              <p>
                He was thirty-two. He had saved for years to buy a single offset press
                and a small unit on the edge of Dongguan. The promise was simple — that
                whatever came out of his shop would be something he could hand to a
                friend without apology.
              </p>
              <p>
                The Dream Colour name was his too. He wanted his clients to bring him
                the colour they were dreaming of, and to leave with it in their hands.
                The logo — four overlapping CMYK circles — has not changed since.
              </p>
              <p className="display italic text-ink-cream text-2xl leading-snug">
                "Treat every person — the press operator, the binder, the editor in
                Brooklyn — as if they will read the book first."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LEADER SNOWY */}
      <section className="border-t border-border/40 bg-card">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-6 py-24 md:grid-cols-12 md:px-12 md:py-40">
          <div className="md:col-span-6">
            <p className="chapter-num">— Leadership</p>
            <h2 className="display mt-4 text-[clamp(2rem,4.5vw,4rem)] leading-[0.95]">
              Snowy Peng leads the next thirty years.
            </h2>
            <div className="mt-12 space-y-6 text-foreground/85 leading-relaxed text-[17px]">
              <p>
                Snowy joined Dream Colour as a young product engineer and has built
                every customer relationship the company has in North America. As
                Vice President she now leads operations, sales, and the long-running
                conversations with our biggest US and European publishers.
              </p>
              <p>
                In an industry where women are too often handed a back-office role,
                Snowy runs production reviews on the floor, signs off on every press
                sheet, and is the voice on the other end of the call when a deadline
                slips. Half our department heads are now women. That is by design.
              </p>
              <p className="display italic text-ink-cream text-2xl leading-snug">
                "Albert taught me the press. The clients taught me the patience.
                Our people teach me everything else."
              </p>
            </div>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <img src={leaderSnowy} alt="Snowy Peng, Vice President of Dream Colour" loading="lazy" className="aspect-[4/5] w-full object-cover grayscale" />
            <p className="mono mt-4 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              Snowy Peng · Vice President · with Dream Colour since 2003
            </p>
          </div>
        </div>
      </section>

      {/* LOGO MEANING */}
      <section className="border-t border-border/40">
        <div className="mx-auto max-w-[1600px] px-6 py-32 md:px-12 md:py-48">
          <div className="grid gap-16 md:grid-cols-12">
            <p className="chapter-num md:col-span-2">— The mark</p>
            <div className="md:col-span-9 md:col-start-4">
              <div className="flex items-baseline gap-8">
                <div className="relative h-32 w-32 flex-none">
                  <span className="absolute left-0 top-0 h-24 w-24 rounded-full mix-blend-screen" style={{ background: "var(--ink-cyan)" }} />
                  <span className="absolute left-6 top-0 h-24 w-24 rounded-full mix-blend-screen" style={{ background: "var(--ink-magenta)" }} />
                  <span className="absolute left-3 top-6 h-24 w-24 rounded-full mix-blend-screen" style={{ background: "var(--ink-yellow)" }} />
                </div>
                <p className="display text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.1]">
                  Four overlapping circles. Cyan, magenta, yellow, key.
                  <br />
                  <span className="italic text-muted-foreground">Every colour begins where they meet.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DAY AT DREAM COLOUR */}
      <section className="border-t border-border/40">
        <div className="mx-auto max-w-[1600px] px-6 pt-24 md:px-12">
          <p className="chapter-num">— A day at Dream Colour</p>
          <h2 className="display mt-4 text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.95]">
            Six small things that<br />
            <span className="italic text-ink-vermilion">add up to a culture.</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-px bg-border/40 md:grid-cols-2">
          {[
            {
              src: cultureNaptime,
              kicker: "12:30 — Midday rest",
              body: "Recliner chairs unfold into beds. The factory dims for an hour. Everyone naps — operators, account managers, the founder included.",
            },
            {
              src: cultureDinner,
              kicker: "18:45 — Shared dinner",
              body: "Three long tables. Food is passed family-style. We sit with whoever finishes their shift first. Most evenings the laughter is what closes the building.",
            },
            {
              src: capMachinery,
              kicker: "09:00 — The first sheet",
              body: "Every morning the lead press operator pulls a single proof and signs it. Nothing gets bound until that signature is on the wall.",
            },
            {
              src: capPaper,
              kicker: "Continuous — Material checks",
              body: "Paper is tested for grain, brightness, opacity before it even hits the cutter. The bindery rejects more sheets than most factories print.",
            },
          ].map((item) => (
            <article key={item.kicker} className="group bg-background">
              <div className="overflow-hidden">
                <img src={item.src} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
              </div>
              <div className="p-8 md:p-12">
                <p className="mono text-[10px] uppercase tracking-[0.25em] text-ink-yellow">{item.kicker}</p>
                <p className="display mt-4 text-2xl leading-tight">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/40 px-6 py-32 md:px-12 md:py-48">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <h2 className="display text-[clamp(2rem,5vw,4.5rem)] leading-[0.95]">
                Want to meet the team behind your next book?
              </h2>
            </div>
            <div className="md:col-span-3 md:col-start-10 md:self-end">
              <Link to="/people" className="mono inline-flex items-center gap-3 border border-foreground/40 px-6 py-4 text-[11px] uppercase tracking-[0.25em] hover:bg-foreground hover:text-background transition-all">
                Meet our people →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
