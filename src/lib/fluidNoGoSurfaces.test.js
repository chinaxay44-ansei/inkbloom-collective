import { readFileSync } from "node:fs";

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

const siteChrome = readFileSync("src/components/SiteChrome.tsx", "utf8");
const scrollBookHero = readFileSync("src/components/ScrollBookHero.tsx", "utf8");
const fluidOverlay = readFileSync("src/components/FluidDistortionOverlay.tsx", "utf8");
const rootRoute = readFileSync("src/routes/__root.tsx", "utf8");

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
  fluidOverlay.includes("let lastTextMaskSplatAt = 0") &&
    !fluidOverlay.includes("window.__dreamFluidDebug?.lastSplatAt"),
  "the fluid text mask must not depend on dev-only debug state in production",
);
assert(
  /let didSplat = false;[\s\S]*controller\.splat\(x, y, deltaX \/ steps, deltaY \/ steps, intensity\);[\s\S]*didSplat = true;[\s\S]*if \(didSplat\) \{[\s\S]*lastTextMaskSplatAt = window\.performance\.now\(\);/.test(
    fluidOverlay,
  ),
  "the fluid text mask should update after a real pointer splat",
);
