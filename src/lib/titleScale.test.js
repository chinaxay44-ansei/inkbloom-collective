import { readFileSync } from "node:fs";
import { globSync } from "node:fs";

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

const files = globSync("src/{routes,components}/**/*.{tsx,ts}");
const clampPattern = /display[^"\n]*text-\[clamp\(([\d.]+)rem,([\d.]+)vw,([\d.]+)rem\)\]/g;
const oldLargeClampPatterns = [
  "text-[clamp(3rem,8vw,8rem)]",
  "text-[clamp(3.1rem,9vw,8.5rem)]",
  "text-[clamp(2.75rem,6.4vw,6.25rem)]",
  "text-[clamp(2.45rem,6.3vw,6.35rem)]",
  "text-[clamp(2.4rem,5vw,5rem)]",
  "text-[clamp(2.25rem,5vw,4.75rem)]",
  "text-[clamp(2.25rem,5vw,4.5rem)]",
  "text-[clamp(2.25rem,4.2vw,4.4rem)]",
  "text-[clamp(2.2rem,4.5vw,4.5rem)]",
  "text-[clamp(2rem,4.8vw,5.5rem)]",
  "text-[clamp(1.95rem,4vw,4.5rem)]",
];
const oversize = [];
const unchanged = [];

for (const file of files) {
  const source = readFileSync(file, "utf8");
  for (const pattern of oldLargeClampPatterns) {
    if (source.includes(pattern)) {
      unchanged.push(`${file}: ${pattern}`);
    }
  }

  for (const match of source.matchAll(clampPattern)) {
    const [, minRem, vw, maxRem] = match;
    const viewportScale = Number(vw);
    const maximum = Number(maxRem);

    if (viewportScale > 4.2 || maximum > 4.25) {
      oversize.push(`${file}: clamp(${minRem}rem,${vw}vw,${maxRem}rem)`);
    }
  }
}

assert(oversize.length === 0, `display title clamps are still oversized:\n${oversize.join("\n")}`);
assert(
  unchanged.length === 0,
  `old oversized title clamps should be replaced:\n${unchanged.join("\n")}`,
);
