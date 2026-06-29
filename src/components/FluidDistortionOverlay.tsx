import { useEffect, useRef, useState } from "react";

import {
  createFluidDistortion,
  type FluidDistortionController,
  type FluidReactiveZone,
} from "../lib/fluidDistortionEngine";
import {
  buildFluidExclusionZones,
  isPointInFluidExclusionZone,
  type FluidExclusionRect,
  type FluidExclusionZone,
} from "../lib/fluidExclusionZones";

type NavigatorWithConnection = Navigator & {
  connection?: {
    saveData?: boolean;
  };
};

type ReactiveColor = [number, number, number];

type ReactiveTextTarget = {
  color: ReactiveColor;
  element: HTMLElement;
  index: number;
  priority: number;
};

const CYAN: ReactiveColor = [0.0, 0.82, 1.0];
const SOFT_CYAN: ReactiveColor = [0.18, 0.9, 1.0];
const MAGENTA: ReactiveColor = [1.0, 0.0, 0.58];
const SOFT_MAGENTA: ReactiveColor = [1.0, 0.2, 0.68];
const YELLOW: ReactiveColor = [1.0, 0.84, 0.0];
const SOFT_YELLOW: ReactiveColor = [1.0, 0.9, 0.18];
const WORK_COLORS: ReactiveColor[] = [CYAN, MAGENTA, YELLOW];
const PARTNER_COLORS: ReactiveColor[] = [SOFT_CYAN, SOFT_YELLOW, SOFT_MAGENTA];
const TITLE_COLORS: ReactiveColor[] = [YELLOW, MAGENTA];
const MAX_FLUID_EXCLUSION_ZONES = 64;
const MAX_REACTIVE_ZONES = 32;
const MAX_REACTIVE_TEXT_TARGETS = 160;
const FLUID_EXCLUSION_PADDING = 8;
const TEXT_MASK_VISIBLE_MS = 2600;
const TEXT_LAYER_SYNC_MS = 120;
const MASK_REFRESH_MS = 32;
const MOTION_PUSH_FORCE_SCALE = 1.28;
const MOTION_PUSH_MID_FORCE_SCALE = 0.58;
const MOTION_PUSH_MIN_DISTANCE = 2;
const INERTIA_IDLE_DELAY_MS = 18;
const INERTIA_MAX_DURATION_MS = 540;
const INERTIA_MIN_SPEED = 0.12;
const INERTIA_DECAY = 0.9;
const INERTIA_FORCE_SCALE = 1.02;
const INERTIA_DYE_SCALE = 0.24;
const INERTIA_MAX_STEP_DISTANCE = 28;
const FLUID_EXCLUSION_SELECTOR = [
  "a[href]",
  "button",
  "input:not([type='hidden'])",
  "select",
  "textarea",
  "summary",
  "[role='button']",
  "[role='link']",
  "[tabindex]:not([tabindex='-1'])",
  "img",
  "picture",
  "video",
  "[data-fluid-exclude]",
].join(",");
const REACTIVE_TEXT_SELECTOR = [
  "main h1",
  "main h2",
  "main h3",
  "main h4",
  "main h5",
  "main h6",
  "main p",
  "main a",
  "main span",
  "main li",
  "main address",
  "main dt",
  "main dd",
  "main figcaption",
  "main blockquote",
  "main button",
  "main label",
  "main strong",
  "main em",
  "main small",
  "footer h1",
  "footer h2",
  "footer h3",
  "footer h4",
  "footer h5",
  "footer h6",
  "footer p",
  "footer a",
  "footer span",
  "footer li",
  "footer address",
  "footer dt",
  "footer dd",
  "footer figcaption",
  "footer blockquote",
  "footer button",
  "footer label",
  "footer strong",
  "footer em",
  "footer small",
].join(",");

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!query) return;

    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function colorToCss(color: ReactiveColor) {
  return `rgb(${Math.round(color[0] * 255)}, ${Math.round(color[1] * 255)}, ${Math.round(
    color[2] * 255,
  )})`;
}

function classifyReactiveElement(element: HTMLElement, index: number) {
  const className = element.className.toString();
  const reactiveRoot = element.closest<HTMLElement>(".fluid-reactive") ?? element;
  const isPartner = !!element.closest('[aria-label="Dream Colour publishing partners"]');
  const isSelectedWork =
    reactiveRoot.classList.contains("selected-work-card") ||
    reactiveRoot.classList.contains("selected-work-marquee") ||
    !!element.closest(".selected-work-card");
  const isTitle =
    element.classList.contains("display") || reactiveRoot.classList.contains("display");
  const isGrid = className.includes("grid") || !!element.closest(".grid");
  const isContact =
    !!element.closest("footer") || element.textContent?.toLowerCase().includes("contact");

  if (isTitle) {
    return { color: TITLE_COLORS[index % TITLE_COLORS.length], priority: 1 };
  }

  if (isSelectedWork) {
    return { color: WORK_COLORS[index % WORK_COLORS.length], priority: 2 };
  }

  if (isPartner) {
    return { color: PARTNER_COLORS[index % PARTNER_COLORS.length], priority: 2 };
  }

  if (isContact) {
    return { color: MAGENTA, priority: 3 };
  }

  if (isGrid) {
    return { color: CYAN, priority: 3 };
  }

  return { color: WORK_COLORS[index % WORK_COLORS.length], priority: 4 };
}

function isVisibleTextElement(element: HTMLElement) {
  if (!element.textContent?.trim()) return false;

  const rect = element.getBoundingClientRect();
  const viewportWidth = Math.max(1, window.innerWidth);
  const viewportHeight = Math.max(1, window.innerHeight);

  if (
    rect.width < 2 ||
    rect.height < 2 ||
    rect.right <= 0 ||
    rect.bottom <= 0 ||
    rect.left >= viewportWidth ||
    rect.top >= viewportHeight
  ) {
    return false;
  }

  const style = window.getComputedStyle(element);
  return style.display !== "none" && style.visibility !== "hidden" && style.opacity !== "0";
}

function collectReactiveTextTargets(): ReactiveTextTarget[] {
  const rawElements = Array.from(document.querySelectorAll<HTMLElement>(REACTIVE_TEXT_SELECTOR));
  const uniqueElements = Array.from(new Set(rawElements));
  const candidateElements = uniqueElements.filter(
    (element) =>
      !element.closest("header") &&
      !element.closest(".fluid-distortion-layer") &&
      !element.closest('[aria-hidden="true"]'),
  );
  const leafElements = candidateElements.filter(
    (element) => !candidateElements.some((other) => other !== element && other.contains(element)),
  );

  const candidates = leafElements
    .filter(isVisibleTextElement)
    .map((element, index) => {
      const classification = classifyReactiveElement(element, index);
      const rect = element.getBoundingClientRect();

      return {
        area: rect.width * rect.height,
        priority: classification.priority,
        target: {
          color: classification.color,
          element,
          index,
          priority: classification.priority,
        },
      };
    })
    .sort((a, b) => a.priority - b.priority || a.area - b.area);

  return candidates.slice(0, MAX_REACTIVE_TEXT_TARGETS).map((candidate) => candidate.target);
}

function isVisibleExclusionElement(element: HTMLElement) {
  if (element.closest(".fluid-distortion-layer") || element.hasAttribute("disabled")) {
    return false;
  }

  const rect = element.getBoundingClientRect();
  const viewportWidth = Math.max(1, window.innerWidth);
  const viewportHeight = Math.max(1, window.innerHeight);

  if (
    rect.width < 2 ||
    rect.height < 2 ||
    rect.right <= 0 ||
    rect.bottom <= 0 ||
    rect.left >= viewportWidth ||
    rect.top >= viewportHeight
  ) {
    return false;
  }

  const style = window.getComputedStyle(element);
  return style.display !== "none" && style.visibility !== "hidden" && style.opacity !== "0";
}

function collectFluidExclusionZones(): FluidExclusionZone[] {
  const rects = Array.from(
    new Set(Array.from(document.querySelectorAll<HTMLElement>(FLUID_EXCLUSION_SELECTOR))),
  )
    .filter(isVisibleExclusionElement)
    .map((element): FluidExclusionRect => {
      const rect = element.getBoundingClientRect();

      return {
        bottom: rect.bottom,
        height: rect.height,
        left: rect.left,
        right: rect.right,
        top: rect.top,
        width: rect.width,
      };
    });

  return buildFluidExclusionZones(rects, {
    maxZones: MAX_FLUID_EXCLUSION_ZONES,
    padding: FLUID_EXCLUSION_PADDING,
    viewportHeight: window.innerHeight,
    viewportWidth: window.innerWidth,
  });
}

function targetToZone(target: ReactiveTextTarget): FluidReactiveZone | null {
  const rect = target.element.getBoundingClientRect();
  const viewportWidth = Math.max(1, window.innerWidth);
  const viewportHeight = Math.max(1, window.innerHeight);

  if (
    rect.width < 2 ||
    rect.height < 2 ||
    rect.right <= 0 ||
    rect.bottom <= 0 ||
    rect.left >= viewportWidth ||
    rect.top >= viewportHeight
  ) {
    return null;
  }

  return {
    bottom: clamp01(rect.bottom / viewportHeight),
    color: target.color,
    left: clamp01(rect.left / viewportWidth),
    right: clamp01(rect.right / viewportWidth),
    top: clamp01(rect.top / viewportHeight),
  };
}

function applyCloneTextColor(element: HTMLElement, color: ReactiveColor) {
  const colorCss = colorToCss(color);
  const elements = [element, ...Array.from(element.querySelectorAll<HTMLElement>("*"))];

  for (const item of elements) {
    item.removeAttribute("id");
    item.setAttribute("aria-hidden", "true");
    item.style.setProperty("color", colorCss, "important");
    item.style.setProperty("-webkit-text-fill-color", colorCss, "important");
    item.style.setProperty("text-decoration-color", colorCss, "important");
    item.style.setProperty("caret-color", "transparent", "important");
  }
}

function createTextClone(target: ReactiveTextTarget) {
  const rect = target.element.getBoundingClientRect();
  const wrapper = document.createElement("div");
  const clone = target.element.cloneNode(true) as HTMLElement;

  wrapper.className = "fluid-text-mask-clone";
  wrapper.style.left = `${rect.left}px`;
  wrapper.style.top = `${rect.top}px`;
  wrapper.style.width = `${rect.width}px`;
  wrapper.style.height = `${rect.height}px`;
  wrapper.style.zIndex = String(1000 - target.priority * 10 - target.index);

  clone.classList.add("fluid-text-mask-clone-content");
  clone.removeAttribute("id");
  clone.removeAttribute("href");
  clone.removeAttribute("target");
  clone.removeAttribute("rel");
  clone.setAttribute("aria-hidden", "true");
  clone.style.setProperty("margin", "0", "important");
  clone.style.setProperty("max-width", "none", "important");
  clone.style.setProperty("width", `${rect.width}px`, "important");
  clone.style.setProperty("min-width", "0", "important");
  clone.style.setProperty("transform", "none", "important");
  clone.style.setProperty("animation", "none", "important");
  clone.style.setProperty("transition", "none", "important");

  applyCloneTextColor(clone, target.color);
  wrapper.appendChild(clone);

  return wrapper;
}

function syncTextCloneLayer(layer: HTMLDivElement, targets: ReactiveTextTarget[]) {
  const fragment = document.createDocumentFragment();

  for (const target of targets) {
    fragment.appendChild(createTextClone(target));
  }

  layer.replaceChildren(fragment);
}

function clearTextLayerMask(layer: HTMLDivElement) {
  layer.style.opacity = "0";
  layer.style.setProperty("-webkit-mask-image", "none");
  layer.style.setProperty("mask-image", "none");
}

function updateTextLayerMask(layer: HTMLDivElement, fluidCanvas: HTMLCanvasElement) {
  try {
    const mask = `url("${fluidCanvas.toDataURL("image/png")}")`;
    layer.style.opacity = "1";
    layer.style.setProperty("-webkit-mask-image", mask);
    layer.style.setProperty("mask-image", mask);
  } catch {
    clearTextLayerMask(layer);
  }
}

export function FluidDistortionOverlay() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const textMaskLayerRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<FluidDistortionController | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    const textMaskLayer = textMaskLayerRef.current;
    if (!canvas || !textMaskLayer) return;

    const connection = (navigator as NavigatorWithConnection).connection;
    const coarsePointer = window.matchMedia?.("(hover: none), (pointer: coarse)").matches ?? false;

    if (coarsePointer || connection?.saveData) {
      return;
    }

    const controller = createFluidDistortion(canvas, {
      densityDissipation: 2.55,
      dyeErosion: 0.15,
      dyeResolution: 720,
      dyeVelocityScale: 0.13,
      maxDevicePixelRatio: 1.3,
      pressure: 0.86,
      pressureIterations: 26,
      simResolution: 176,
      splatForce: 4100,
      splatRadius: 0.078,
      velocityDissipation: 1.02,
      vorticity: 0.18,
    });

    if (!controller) return;

    controllerRef.current = controller;

    let previousX = window.innerWidth / 2;
    let previousY = window.innerHeight / 2;
    let previousTime = window.performance.now();
    let hasPointer = false;
    let lastPointerMoveTime = 0;
    let lastCloneSync = 0;
    let lastMaskUpdate = 0;
    let lastTextMaskSplatAt = 0;
    let reactiveFrame = 0;
    let textMaskFrame = 0;
    let inertiaFrame = 0;
    let inertiaX = previousX;
    let inertiaY = previousY;
    let inertiaVelocityX = 0;
    let inertiaVelocityY = 0;
    let inertiaIntensity = 0;
    let inertiaStartedAt = 0;
    let inertiaLastAt = 0;
    let textMaskHasContent = false;
    let fluidExclusionZones = collectFluidExclusionZones();
    let reactiveTextTargets = collectReactiveTextTargets();

    const syncReactiveTargets = () => {
      reactiveFrame = 0;
      lastCloneSync = window.performance.now();
      reactiveTextTargets = collectReactiveTextTargets();
      fluidExclusionZones = collectFluidExclusionZones();
      syncTextCloneLayer(textMaskLayer, reactiveTextTargets);

      const zones = reactiveTextTargets
        .map(targetToZone)
        .filter((zone): zone is FluidReactiveZone => zone !== null)
        .slice(0, MAX_REACTIVE_ZONES);

      controller.setReactiveZones(zones);
      controller.setExclusionZones(fluidExclusionZones);
      document.documentElement.dataset.fluidExclusionTargetCount = String(
        fluidExclusionZones.length,
      );
      document.documentElement.dataset.fluidTextMaskTargetCount = String(
        reactiveTextTargets.length,
      );
    };

    const scheduleReactiveSync = () => {
      if (reactiveFrame) return;
      reactiveFrame = window.requestAnimationFrame(syncReactiveTargets);
    };

    const renderTextMask = (now: number) => {
      const shouldDrawMask =
        lastTextMaskSplatAt > 0 && now - lastTextMaskSplatAt < TEXT_MASK_VISIBLE_MS;

      if (shouldDrawMask) {
        if (now - lastCloneSync > TEXT_LAYER_SYNC_MS) {
          syncReactiveTargets();
        }

        if (now - lastMaskUpdate > MASK_REFRESH_MS) {
          updateTextLayerMask(textMaskLayer, canvas);
          lastMaskUpdate = now;
        }

        textMaskHasContent = true;
      } else if (textMaskHasContent) {
        clearTextLayerMask(textMaskLayer);
        textMaskHasContent = false;
      }

      textMaskFrame = window.requestAnimationFrame(renderTextMask);
    };

    const cancelInertia = () => {
      if (inertiaFrame) {
        window.cancelAnimationFrame(inertiaFrame);
        inertiaFrame = 0;
      }
    };

    const isExcludedPoint = (x: number, y: number) =>
      isPointInFluidExclusionZone(x, y, fluidExclusionZones, window.innerWidth, window.innerHeight);

    const runInertia = (frameTime: number) => {
      const idleTime = frameTime - lastPointerMoveTime;

      if (idleTime < INERTIA_IDLE_DELAY_MS) {
        inertiaFrame = window.requestAnimationFrame(runInertia);
        return;
      }

      if (inertiaStartedAt === 0) {
        inertiaStartedAt = frameTime;
        inertiaLastAt = frameTime;
      }

      const age = frameTime - inertiaStartedAt;
      if (age > INERTIA_MAX_DURATION_MS) {
        inertiaFrame = 0;
        return;
      }

      const elapsed = Math.max(8, frameTime - inertiaLastAt);
      inertiaLastAt = frameTime;

      const speed = Math.hypot(inertiaVelocityX, inertiaVelocityY);
      if (speed < INERTIA_MIN_SPEED || inertiaIntensity < 0.08) {
        inertiaFrame = 0;
        return;
      }

      const travelScale = Math.min(1, INERTIA_MAX_STEP_DISTANCE / Math.max(1, speed * elapsed));
      const deltaX = inertiaVelocityX * elapsed * travelScale;
      const deltaY = inertiaVelocityY * elapsed * travelScale;
      const nextX = inertiaX + deltaX;
      const nextY = inertiaY + deltaY;

      if (isExcludedPoint(nextX, nextY)) {
        inertiaFrame = 0;
        return;
      }

      controller.push(
        nextX,
        nextY,
        deltaX * INERTIA_FORCE_SCALE,
        deltaY * INERTIA_FORCE_SCALE,
        inertiaIntensity,
      );
      controller.splat(
        nextX,
        nextY,
        deltaX * INERTIA_DYE_SCALE,
        deltaY * INERTIA_DYE_SCALE,
        inertiaIntensity * 0.46,
      );
      lastTextMaskSplatAt = window.performance.now();

      inertiaX = nextX;
      inertiaY = nextY;
      inertiaVelocityX *= INERTIA_DECAY;
      inertiaVelocityY *= INERTIA_DECAY;
      inertiaIntensity *= INERTIA_DECAY;
      inertiaFrame = window.requestAnimationFrame(runInertia);
    };

    const scheduleInertia = (
      x: number,
      y: number,
      velocityX: number,
      velocityY: number,
      intensity: number,
    ) => {
      const speed = Math.hypot(velocityX, velocityY);

      if (speed < INERTIA_MIN_SPEED) {
        cancelInertia();
        return;
      }

      inertiaX = x;
      inertiaY = y;
      inertiaVelocityX = velocityX;
      inertiaVelocityY = velocityY;
      inertiaIntensity = Math.min(0.68, Math.max(0.12, intensity * 0.76));
      inertiaStartedAt = 0;
      inertiaLastAt = 0;

      if (!inertiaFrame) {
        inertiaFrame = window.requestAnimationFrame(runInertia);
      }
    };

    const feedPointer = (clientX: number, clientY: number, timeStamp: number) => {
      const now = timeStamp || window.performance.now();
      lastPointerMoveTime = window.performance.now();

      if (window.performance.now() - lastCloneSync > TEXT_LAYER_SYNC_MS) {
        syncReactiveTargets();
      }

      if (
        isPointInFluidExclusionZone(
          clientX,
          clientY,
          fluidExclusionZones,
          window.innerWidth,
          window.innerHeight,
        )
      ) {
        cancelInertia();
        previousX = clientX;
        previousY = clientY;
        previousTime = now;
        hasPointer = false;
        return;
      }

      if (!hasPointer) {
        previousX = clientX;
        previousY = clientY;
        previousTime = now;
        hasPointer = true;
        return;
      }

      const deltaX = clientX - previousX;
      const deltaY = clientY - previousY;
      const distance = Math.hypot(deltaX, deltaY);

      if (distance < 0.5) return;

      const elapsed = Math.max(8, now - previousTime);
      const speed = distance / elapsed;
      const intensity = Math.min(0.88, Math.max(0.18, speed / 1.65));
      const steps = Math.min(22, Math.max(1, Math.ceil(distance / 6)));
      let didSplat = false;

      for (let step = 1; step <= steps; step += 1) {
        const progress = step / steps;
        const x = previousX + deltaX * progress;
        const y = previousY + deltaY * progress;

        if (
          isPointInFluidExclusionZone(
            x,
            y,
            fluidExclusionZones,
            window.innerWidth,
            window.innerHeight,
          )
        ) {
          continue;
        }

        const taper = progress * progress * progress;
        const trailIntensity = Math.max(0.018, intensity * (0.045 + taper * 0.28));
        const trailRadiusScale = 0.025 + taper * 0.72;

        controller.splat(
          x,
          y,
          deltaX / steps,
          deltaY / steps,
          trailIntensity,
          trailRadiusScale,
          false,
        );
        didSplat = true;
      }

      if (didSplat) {
        if (distance >= MOTION_PUSH_MIN_DISTANCE) {
          const pushIntensity = Math.min(1, Math.max(0.2, intensity * 0.95 + 0.08));
          const midX = previousX + deltaX * 0.55;
          const midY = previousY + deltaY * 0.55;

          controller.push(
            midX,
            midY,
            deltaX * MOTION_PUSH_MID_FORCE_SCALE,
            deltaY * MOTION_PUSH_MID_FORCE_SCALE,
            pushIntensity * 0.78,
          );
          controller.push(
            clientX,
            clientY,
            deltaX * MOTION_PUSH_FORCE_SCALE,
            deltaY * MOTION_PUSH_FORCE_SCALE,
            pushIntensity,
          );
        }

        const headIntensity = Math.min(0.82, intensity + 0.08);
        controller.splat(
          clientX,
          clientY,
          deltaX * 0.18,
          deltaY * 0.18,
          headIntensity,
          1.02,
          false,
        );
        scheduleInertia(clientX, clientY, deltaX / elapsed, deltaY / elapsed, intensity);
        lastTextMaskSplatAt = window.performance.now();
      }

      previousX = clientX;
      previousY = clientY;
      previousTime = now;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      lastPointerMoveTime = window.performance.now();
      const events = event.getCoalescedEvents?.() ?? [event];
      for (const pointerEvent of events) {
        feedPointer(pointerEvent.clientX, pointerEvent.clientY, pointerEvent.timeStamp);
      }
    };

    const onMouseMove = (event: MouseEvent) => {
      if (window.performance.now() - lastPointerMoveTime < 12) return;
      feedPointer(event.clientX, event.clientY, event.timeStamp);
    };

    const onResize = () => {
      controller.resize();
      scheduleReactiveSync();
    };
    const onVisibilityChange = () => {
      if (document.hidden) {
        controller.pause();
      } else {
        controller.resize();
        controller.resume();
        scheduleReactiveSync();
      }
    };
    const qaTimers: number[] = [];
    const resizeObserver = new ResizeObserver(scheduleReactiveSync);
    const mutationObserver = new MutationObserver((mutations) => {
      const onlyFluidLayerChanged = mutations.every((mutation) => {
        const target = mutation.target;
        return target instanceof Element && !!target.closest(".fluid-distortion-layer");
      });

      if (!onlyFluidLayerChanged) {
        scheduleReactiveSync();
      }
    });

    resizeObserver.observe(document.documentElement);
    resizeObserver.observe(document.body);
    mutationObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ["class", "style"],
      childList: true,
      subtree: true,
    });
    syncReactiveTargets();
    textMaskFrame = window.requestAnimationFrame(renderTextMask);

    if (new URLSearchParams(window.location.search).get("fluidQA") === "1") {
      qaTimers.push(
        window.setTimeout(() => {
          const points = Array.from({ length: 32 }, (_, index) => {
            const progress = index / 31;
            const x = window.innerWidth * (0.12 + progress * 0.72);
            const y = window.innerHeight * (0.52 + Math.sin(progress * Math.PI) * 0.035);
            return [x, y];
          });

          for (let index = 1; index < points.length; index += 1) {
            const [previousX, previousY] = points[index - 1];
            const [x, y] = points[index];
            qaTimers.push(
              window.setTimeout(() => {
                feedPointer(x, y, window.performance.now() + index * 16);
              }, index * 22),
            );
          }
        }, 450),
      );
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", scheduleReactiveSync, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", scheduleReactiveSync);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      if (reactiveFrame) {
        window.cancelAnimationFrame(reactiveFrame);
      }
      if (textMaskFrame) {
        window.cancelAnimationFrame(textMaskFrame);
      }
      cancelInertia();
      qaTimers.forEach((timer) => window.clearTimeout(timer));
      controller.destroy();
      controllerRef.current = null;
      delete document.documentElement.dataset.fluidExclusionTargetCount;
      delete document.documentElement.dataset.fluidTextMaskTargetCount;
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div className="fluid-distortion-layer" aria-hidden="true">
      <canvas ref={canvasRef} className="fluid-distortion-canvas" />
      <div ref={textMaskLayerRef} className="fluid-text-mask-layer" />
    </div>
  );
}
