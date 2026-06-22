import { buildFluidExclusionZones, isPointInFluidExclusionZone } from "./fluidExclusionZones.ts";

function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(message);
  }
}

const zones = buildFluidExclusionZones(
  [
    { bottom: 70, height: 40, left: 20, right: 120, top: 30, width: 100 },
    { bottom: 60, height: 30, left: 220, right: 260, top: 30, width: 40 },
  ],
  {
    maxZones: 4,
    padding: 10,
    viewportHeight: 100,
    viewportWidth: 200,
  },
);

assert(zones.length === 1, "only visible exclusion rectangles should be returned");
assert(zones[0].left === 0.05, "left edge should include padding and be normalized");
assert(zones[0].top === 0.2, "top edge should include padding and be normalized");
assert(zones[0].right === 0.65, "right edge should include padding and be normalized");
assert(zones[0].bottom === 0.8, "bottom edge should include padding and be normalized");
assert(
  isPointInFluidExclusionZone(25, 35, zones, 200, 100),
  "a point inside the padded rectangle should be excluded",
);
assert(
  !isPointInFluidExclusionZone(2, 2, zones, 200, 100),
  "a point outside the padded rectangle should not be excluded",
);

const fullViewportZone = buildFluidExclusionZones(
  [{ bottom: 420, height: 420, left: 0, right: 200, top: -20, width: 200 }],
  {
    maxZones: 4,
    padding: 0,
    viewportHeight: 100,
    viewportWidth: 200,
  },
);

assert(fullViewportZone.length === 1, "a tall visible section should produce one exclusion zone");
assert(fullViewportZone[0].left === 0, "full-width section should exclude the left viewport edge");
assert(fullViewportZone[0].top === 0, "section above the viewport should clamp to the top edge");
assert(
  fullViewportZone[0].right === 1,
  "full-width section should exclude the right viewport edge",
);
assert(
  fullViewportZone[0].bottom === 1,
  "section below the viewport should clamp to the bottom edge",
);
assert(
  isPointInFluidExclusionZone(100, 50, fullViewportZone, 200, 100),
  "the middle of the viewport should be excluded while the scroll hero is visible",
);
