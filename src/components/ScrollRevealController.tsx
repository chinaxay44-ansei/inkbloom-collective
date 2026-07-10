import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

const REVEAL_SELECTOR = [
  "main > section:not(.home-scroll-story):not([data-webgl-manifesto]) h1",
  "main > section:not(.home-scroll-story):not([data-webgl-manifesto]) h2",
  "main > section:not(.home-scroll-story):not([data-webgl-manifesto]) .chapter-num",
  "main > section:not(.home-scroll-story):not([data-webgl-manifesto]) article",
  "main > section:not(.home-scroll-story):not([data-webgl-manifesto]) .product-format-card",
  "main > section:not(.home-scroll-story):not([data-webgl-manifesto]) .selected-work-marquee",
  "main > section:not(.home-scroll-story):not([data-webgl-manifesto]) .contact-minimal-table",
  "main > section:not(.home-scroll-story):not([data-webgl-manifesto]) .partner-logo-carousel",
  "main > section:not(.home-scroll-story):not([data-webgl-manifesto]) .profile-view-all-button",
  ".map-reveal-window",
].join(",");

const SKIP_SELECTOR = [
  "[data-motion-skip]",
  "[data-webgl-manifesto]",
  ".home-scroll-story",
  ".home-story-copy",
  ".home-story-media-item",
  ".profile-showcase-canvas",
  ".team-member-card",
  ".team-filter-shell",
  "header",
].join(",");

function revealKind(element: HTMLElement) {
  if (element.tagName === "ARTICLE" || element.classList.contains("product-format-card")) {
    return "card";
  }

  if (
    element.classList.contains("contact-minimal-table") ||
    element.classList.contains("selected-work-marquee")
  ) {
    return "panel";
  }
  if (element.classList.contains("map-reveal-window")) return "media";
  if (/^H[1-2]$/.test(element.tagName)) return "headline";

  return "text";
}

export function ScrollRevealController({ enabled }: { enabled: boolean }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const target = entry.target as HTMLElement;
          target.dataset.motionState = "visible";
          observer.unobserve(target);
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.14,
      },
    );

    let scanFrame = 0;
    const scan = () => {
      const candidates = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
      const parentCounts = new Map<Element, number>();

      candidates.forEach((element) => {
        if (element.dataset.motionReveal) return;
        if (element.classList.contains("selected-work-card")) return;
        if (element.matches(SKIP_SELECTOR) || element.closest(SKIP_SELECTOR)) return;

        const parent = element.parentElement ?? document.body;
        const index = parentCounts.get(parent) ?? 0;
        parentCounts.set(parent, index + 1);

        element.dataset.motionReveal = revealKind(element);
        element.style.setProperty("--motion-delay", `${Math.min(index, 7) * 72}ms`);
        observer.observe(element);
      });
    };

    const scheduleScan = () => {
      if (scanFrame) window.cancelAnimationFrame(scanFrame);
      scanFrame = window.requestAnimationFrame(scan);
    };

    scheduleScan();
    const refreshTimer = window.setTimeout(scheduleScan, 260);
    const main = document.querySelector("main") ?? document.body;
    const mutationObserver = new MutationObserver(scheduleScan);
    mutationObserver.observe(main, { childList: true, subtree: true });

    return () => {
      if (scanFrame) window.cancelAnimationFrame(scanFrame);
      window.clearTimeout(refreshTimer);
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, [enabled, pathname]);

  return null;
}
