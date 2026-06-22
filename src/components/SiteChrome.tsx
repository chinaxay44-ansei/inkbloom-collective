import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";

const NAV = [
  { to: "/about", label: "Story" },
  { to: "/capabilities", label: "Capabilities" },
  { to: "/portfolio", label: "Work" },
  { to: "/people", label: "People" },
  { to: "/sustainability", label: "Sustainability" },
  { to: "/future-markets", label: "Future" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border/40"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-12">
        <Link to="/" className="flex items-baseline gap-2 group">
          <span className="display text-xl tracking-tight">Dream Colour</span>
          <span className="mono hidden text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:inline">
            ® Printing
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="mono text-[11px] uppercase tracking-[0.2em] text-foreground/80 hover:text-foreground transition-colors"
              activeProps={{ className: "text-ink-yellow" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="mono hidden md:inline-flex items-center gap-2 border border-foreground/30 px-4 py-2 text-[11px] uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-all"
          >
            Start a project
            <span aria-hidden>→</span>
          </Link>
          <button
            aria-label="Toggle menu"
            className="md:hidden flex h-9 w-9 flex-col items-center justify-center gap-1.5"
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`block h-px w-6 bg-foreground transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`}
            />
            <span
              className={`block h-px w-6 bg-foreground transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur-md">
          <nav className="flex flex-col px-6 py-6">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="display py-3 text-2xl"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mono mt-4 inline-flex items-center gap-2 border border-foreground/30 px-4 py-3 text-[11px] uppercase tracking-[0.2em] self-start"
            >
              Start a project →
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/40 bg-background mt-32">
      <div className="mx-auto max-w-[1600px] px-6 py-20 md:px-12">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/contact" className="block group">
              <p className="chapter-num">— Begin a conversation</p>
              <h2 className="display mt-4 text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95]">
                Have an ambitious
                <br />
                <span className="italic text-ink-yellow">book idea?</span>
              </h2>
              <span className="mono mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] border-b border-foreground/40 pb-1">
                Talk to our team
                <span aria-hidden>→</span>
              </span>
            </Link>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="chapter-num mb-6">Explore</p>
            <ul className="space-y-3">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="ink-link text-sm">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="chapter-num mb-6">Find us</p>
            <address className="not-italic text-sm text-foreground/80 leading-relaxed">
              Dream Colour Printing<br />
              Dongguan, Guangdong<br />
              China
            </address>
            <a
              href="mailto:hello@dreamcolour.example"
              className="ink-link mt-4 inline-block text-sm"
            >
              hello@dreamcolour.example
            </a>
          </div>
        </div>

        <div className="mt-20 flex flex-col-reverse gap-4 border-t border-border/40 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            © {new Date().getFullYear()} Dream Colour Printing · Crafted in Guangdong
          </p>
          <div className="flex gap-2">
            <span className="h-2 w-2 rounded-full" style={{ background: "var(--ink-cyan)" }} />
            <span className="h-2 w-2 rounded-full" style={{ background: "var(--ink-magenta)" }} />
            <span className="h-2 w-2 rounded-full" style={{ background: "var(--ink-yellow)" }} />
            <span className="h-2 w-2 rounded-full bg-foreground" />
          </div>
        </div>
      </div>
    </footer>
  );
}
