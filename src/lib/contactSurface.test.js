import { readFileSync } from "node:fs";

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

const siteChrome = readFileSync("src/components/SiteChrome.tsx", "utf8");
const homeRoute = readFileSync("src/routes/index.tsx", "utf8");
const contactRoute = readFileSync("src/routes/contact.tsx", "utf8");

for (const source of [siteChrome, homeRoute, contactRoute]) {
  assert(!source.includes("CONTACT.email"), "contact email should not be rendered");
  assert(!source.includes("CONTACT.phone"), "contact phone should not be rendered");
  assert(!source.includes("mailto:${CONTACT.mailto}"), "mailto links should be removed");
  assert(!source.includes("tel:${CONTACT.tel}"), "telephone links should be removed");
}

assert(
  siteChrome.includes("group-hover:text-ink-yellow"),
  "footer contact CTA should turn yellow when hovered",
);
assert(
  siteChrome.includes("hover:text-ink-yellow"),
  "footer Explore links should turn yellow when hovered",
);
assert(
  homeRoute.includes("hover:text-ink-yellow"),
  "home contact Start a project link should turn yellow when hovered",
);
assert(
  contactRoute.includes("data-fluid-exclude"),
  "the contact page should disable the fluid effect across the whole page",
);
assert(
  contactRoute.includes("text-xl") && contactRoute.includes("md:text-2xl"),
  "contact form field text should be larger",
);
assert(
  contactRoute.includes("placeholder:text-foreground/90"),
  "contact form placeholder text should be bright enough to read",
);
assert(
  contactRoute.includes("text-foreground/85"),
  "contact form labels should be brighter than muted gray",
);
