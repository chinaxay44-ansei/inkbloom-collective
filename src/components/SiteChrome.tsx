import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";

import brandLogo from "../assets/brand-logo.png";
import { CERTIFICATIONS, CONTACT } from "../data/dreamContent";

const NAV = [
  { to: "/about", label: "About" },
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
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-border/50 bg-background/85 backdrop-blur-md"
          : "bg-background/20"
      }`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 md:px-10">
        <Link to="/" className="group flex items-center gap-3">
          <img
            src={brandLogo}
            alt="Dream Colour logo"
            className="h-8 w-auto shrink-0 object-contain md:h-9"
            width={1120}
            height={864}
          />
          <span className="flex items-baseline gap-2">
            <span className="display text-lg">Dream Colour</span>
            <span className="mono hidden text-[10px] uppercase text-muted-foreground md:inline">
              Printing
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="mono text-[10px] uppercase text-foreground/72 transition-colors hover:text-foreground"
              activeProps={{ className: "text-ink-yellow" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="mono hidden items-center border border-foreground/30 px-4 py-2 text-[10px] uppercase transition-colors hover:bg-foreground hover:text-background md:inline-flex"
          >
            Start a project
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
        <div className="border-t border-border/40 bg-background/95 backdrop-blur-md md:hidden">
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
              className="mono mt-4 inline-flex self-start border border-foreground/30 px-4 py-3 text-[10px] uppercase"
            >
              Start a project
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
      <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link to="/contact" className="block group">
              <p className="chapter-num">Contact</p>
              <h2 className="display mt-4 text-[clamp(2.25rem,5vw,4.5rem)] leading-none">
                Start with a brief.
              </h2>
              <span className="mono mt-6 inline-flex border-b border-foreground/40 pb-1 text-[10px] uppercase">
                Talk to our team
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
            <p className="chapter-num mb-6">Reach us</p>
            <address className="not-italic text-sm text-foreground/80 leading-relaxed">
              Dream Colour Printing
              <br />
              Dapeng New District, Shenzhen
              <br />
              Guangdong, China
            </address>
            <a href={`mailto:${CONTACT.mailto}`} className="ink-link mt-4 inline-block text-sm">
              {CONTACT.email}
            </a>
            <a href={`tel:${CONTACT.tel}`} className="mt-2 block text-sm text-foreground/70">
              {CONTACT.phone}
            </a>
          </div>

          <div className="md:col-span-2">
            <p className="chapter-num mb-6">Compliance</p>
            <p className="text-sm leading-relaxed text-foreground/70">
              {CERTIFICATIONS.slice(0, 5).join(" / ")}
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-4 border-t border-border/40 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="mono text-[10px] uppercase text-muted-foreground">
            © {new Date().getFullYear()} Dream Colour Printing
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
