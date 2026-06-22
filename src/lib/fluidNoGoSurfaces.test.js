import { readFileSync } from "node:fs";

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

const siteChrome = readFileSync("src/components/SiteChrome.tsx", "utf8");
const scrollBookHero = readFileSync("src/components/ScrollBookHero.tsx", "utf8");
const rootRoute = readFileSync("src/routes/__root.tsx", "utf8");
const fluidOverlay = readFileSync("src/components/FluidDistortionOverlay.tsx", "utf8");

assert(
  /<header[\s\S]*data-fluid-exclude/.test(siteChrome),
  "the persistent site header must be a fluid exclusion surface",
);
assert(
  /<section[\s\S]*data-fluid-exclude[\s\S]*ref=\{sectionRef\}/.test(scrollBookHero) ||
    /<section[\s\S]*ref=\{sectionRef\}[\s\S]*data-fluid-exclude/.test(scrollBookHero),
  "the homepage scroll book hero must be a full fluid exclusion surface",
);
assert(
  rootRoute.includes('location.pathname !== "/contact"') &&
    rootRoute.includes("<FluidDistortionOverlay />"),
  "the contact route should not mount the fluid overlay anywhere on the page",
);
assert(
  !fluidOverlay.includes("window.__dreamFluidDebug?.lastSplatAt"),
  "production text masks must not depend on dev-only fluid debug state",
);
assert(
  fluidOverlay.includes("lastTextMaskSplatAt"),
  "the fluid overlay should track text-mask splats in production runtime state",
);
assert(
  !fluidOverlay.includes(
    'import.meta.env.DEV && new URLSearchParams(window.location.search).get("fluidQA")',
  ),
  "fluidQA should remain available in production for deployment diagnostics",
);
