import { Link, useRouterState } from "@tanstack/react-router";
import { useState, useEffect } from "react";

import brandLogo from "../assets/brand-logo.png";
import { useCopy, useI18n } from "../lib/i18n";
import { Component as GradientBackgrounds } from "./ui/gradient-backgrounds";

const NAV = [
  { to: "/", labelKey: "home" },
  { to: "/about", labelKey: "about" },
  { to: "/capabilities", labelKey: "capabilities" },
  { to: "/portfolio", labelKey: "work" },
  { to: "/people", labelKey: "people" },
] as const;

export function SiteHeader() {
  const copy = useCopy();
  const { language, setLanguage } = useI18n();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const forceSolidHeader = pathname === "/contact";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isActiveRoute = (to: (typeof NAV)[number]["to"]) =>
    to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || forceSolidHeader
          ? "border-b border-border/50 bg-background/95 backdrop-blur-md"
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
          <span className="display text-lg">Dream Colour</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`mono text-[13px] uppercase text-foreground/72 transition-colors hover:text-foreground ${
                isActiveRoute(item.to) ? "site-nav-active" : ""
              }`}
              activeOptions={{ exact: item.to === "/" }}
            >
              {copy.nav[item.labelKey]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div
            className="hidden items-center gap-1 border border-foreground/20 p-1 md:flex"
            aria-label={copy.language.label}
          >
            {(["en", "zh"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setLanguage(item)}
                className={`mono px-2.5 py-1.5 text-[13px] uppercase transition-colors ${
                  language === item
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item === "en" ? copy.language.english : copy.language.chinese}
              </button>
            ))}
          </div>
          <Link
            to="/contact"
            className={`mono hidden items-center border border-foreground/30 px-4 py-2 text-[13px] uppercase transition-colors hover:bg-foreground hover:text-background md:inline-flex ${
              pathname === "/contact" ? "site-nav-active" : ""
            }`}
          >
            {copy.nav.startProject}
          </Link>
          <button
            aria-label={copy.nav.toggleMenu}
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
                className={`display py-3 text-2xl ${
                  isActiveRoute(item.to) ? "site-nav-active" : ""
                }`}
                activeOptions={{ exact: item.to === "/" }}
              >
                {copy.nav[item.labelKey]}
              </Link>
            ))}
            <div className="mt-4 flex items-center gap-2" aria-label={copy.language.label}>
              {(["en", "zh"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setLanguage(item)}
                  className={`mono border border-foreground/20 px-4 py-3 text-[13px] uppercase ${
                    language === item ? "bg-foreground text-background" : "text-muted-foreground"
                  }`}
                >
                  {item === "en" ? copy.language.english : copy.language.chinese}
                </button>
              ))}
            </div>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className={`mono mt-4 inline-flex self-start border border-foreground/30 px-4 py-3 text-[13px] uppercase ${
                pathname === "/contact" ? "site-nav-active" : ""
              }`}
            >
              {copy.nav.startProject}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  const copy = useCopy();

  return (
    <footer className="relative mt-32 overflow-hidden border-t border-border/40 bg-background">
      <GradientBackgrounds />
      <div className="relative z-10 mx-auto max-w-[1600px] px-6 py-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link to="/contact" className="contact-hover-group group block">
              <p className="chapter-num">{copy.common.contact}</p>
              <h2 className="display mt-4 text-[clamp(2rem,4vw,3.75rem)] leading-none">
                {copy.footer.title}
              </h2>
              <span className="contact-hover-target mono mt-6 inline-flex border-b border-foreground/40 pb-1 text-[13px] uppercase transition-colors group-hover:border-ink-yellow group-hover:text-foreground">
                {copy.common.talkToTeam}
              </span>
            </Link>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="chapter-num mb-6">{copy.common.explore}</p>
            <ul className="space-y-3">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link
                    to={n.to}
                    className="contact-hover-link ink-link text-sm transition-colors hover:text-foreground"
                  >
                    {copy.nav[n.labelKey]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="chapter-num mb-6">{copy.common.reachUs}</p>
            <address className="not-italic text-sm text-foreground/80 leading-relaxed">
              {copy.footer.address.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </address>
          </div>

        </div>

        <div className="mt-16 flex flex-col-reverse gap-4 border-t border-border/40 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="mono text-[13px] uppercase text-muted-foreground">
            © {new Date().getFullYear()} {copy.footer.copyright}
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
