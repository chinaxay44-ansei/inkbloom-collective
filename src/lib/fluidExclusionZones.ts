export type FluidExclusionRect = {
  bottom: number;
  height: number;
  left: number;
  right: number;
  top: number;
  width: number;
};

export type FluidExclusionZone = {
  bottom: number;
  left: number;
  right: number;
  top: number;
};

type BuildFluidExclusionZonesOptions = {
  maxZones: number;
  padding: number;
  viewportHeight: number;
  viewportWidth: number;
};

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function buildFluidExclusionZones(
  rects: FluidExclusionRect[],
  { maxZones, padding, viewportHeight, viewportWidth }: BuildFluidExclusionZonesOptions,
) {
  const safeWidth = Math.max(1, viewportWidth);
  const safeHeight = Math.max(1, viewportHeight);

  return rects
    .filter(
      (rect) =>
        rect.width >= 2 &&
        rect.height >= 2 &&
        rect.right > 0 &&
        rect.bottom > 0 &&
        rect.left < safeWidth &&
        rect.top < safeHeight,
    )
    .map((rect) => ({
      area: rect.width * rect.height,
      zone: {
        bottom: clamp01((rect.bottom + padding) / safeHeight),
        left: clamp01((rect.left - padding) / safeWidth),
        right: clamp01((rect.right + padding) / safeWidth),
        top: clamp01((rect.top - padding) / safeHeight),
      },
    }))
    .sort((a, b) => b.area - a.area)
    .slice(0, maxZones)
    .map(({ zone }) => zone);
}

export function isPointInFluidExclusionZone(
  clientX: number,
  clientY: number,
  zones: FluidExclusionZone[],
  viewportWidth: number,
  viewportHeight: number,
) {
  const x = clamp01(clientX / Math.max(1, viewportWidth));
  const y = clamp01(clientY / Math.max(1, viewportHeight));

  return zones.some(
    (zone) => x >= zone.left && x <= zone.right && y >= zone.top && y <= zone.bottom,
  );
}
