import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import {
  BOOK_FLIP_FRAME_COUNT,
  bookFlipFrameUrl,
  clampFrameIndex,
  frameIndexFromScrollProgress,
  snapBookFlipFrame,
} from "../lib/bookFlipFrames";
import { useCopy, useI18n } from "../lib/i18n";

const INERTIA_PROJECTION_MS = 220;
const INERTIA_DECAY_MS = 520;
const FOLLOW_RESPONSE_MS = 150;
const MAX_PROJECTED_MOMENTUM_FRAMES = 18;
const SETTLE_DISTANCE_FRAMES = 0.035;
const MIN_MOMENTUM_FRAMES = 0.08;

type IdleDeadline = {
  timeRemaining: () => number;
};

type RequestIdleCallback = (
  callback: (deadline: IdleDeadline) => void,
  options?: { timeout: number },
) => number;

type CancelIdleCallback = (id: number) => void;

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

function drawImageCover(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  width: number,
  height: number,
) {
  const imageRatio = image.naturalWidth / image.naturalHeight;
  const canvasRatio = width / height;
  const drawHeight = imageRatio > canvasRatio ? height : width / imageRatio;
  const drawWidth = imageRatio > canvasRatio ? height * imageRatio : width;
  const x = (width - drawWidth) / 2;
  const y = (height - drawHeight) / 2;

  context.clearRect(0, 0, width, height);
  context.drawImage(image, x, y, drawWidth, drawHeight);
}

function findNearestLoadedFrame(
  targetFrame: number,
  loadedFrames: Map<number, HTMLImageElement>,
  fallbackFrame: number,
) {
  if (loadedFrames.has(targetFrame)) return targetFrame;

  for (let offset = 1; offset < BOOK_FLIP_FRAME_COUNT; offset++) {
    const previous = targetFrame - offset;
    const next = targetFrame + offset;

    if (previous >= 0 && loadedFrames.has(previous)) return previous;
    if (next < BOOK_FLIP_FRAME_COUNT && loadedFrames.has(next)) return next;
  }

  return fallbackFrame;
}

export function ScrollBookHero() {
  const copy = useCopy();
  const { language } = useI18n();
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const loadedFramesRef = useRef(new Map<number, HTMLImageElement>());
  const loadingFramesRef = useRef(new Set<number>());
  const targetFrameRef = useRef(0);
  const playbackFrameRef = useRef(0);
  const previousScrollFrameRef = useRef(0);
  const previousScrollTimeRef = useRef(0);
  const projectedMomentumRef = useRef(0);
  const drawnFrameRef = useRef(0);
  const frameStateRef = useRef(0);
  const scrollAnimationFrameRef = useRef(0);
  const playbackAnimationFrameRef = useRef(0);
  const lastPlaybackTimeRef = useRef(0);
  const [frame, setFrame] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;

    const drawFrame = (targetFrame: number) => {
      if (!canvasRef.current) return;
      const canvasElement = canvasRef.current;
      const context = canvasElement.getContext("2d");
      if (!context) return;

      const frameToDraw = findNearestLoadedFrame(
        targetFrame,
        loadedFramesRef.current,
        drawnFrameRef.current,
      );
      const image = loadedFramesRef.current.get(frameToDraw);
      if (!image) return;

      drawImageCover(context, image, canvasElement.width, canvasElement.height);
      drawnFrameRef.current = frameToDraw;
    };

    const drawPlaybackFrame = (targetFrame: number) => {
      const nextFrame = clampFrameIndex(targetFrame);

      drawFrame(nextFrame);

      if (frameStateRef.current !== nextFrame) {
        frameStateRef.current = nextFrame;
        setFrame(nextFrame);
      }
    };

    const currentProjectedMomentum = (now: number) => {
      const lastScrollTime = previousScrollTimeRef.current;
      if (!lastScrollTime) return 0;

      const idleTime = Math.max(0, now - lastScrollTime);
      const activeInertiaTime = Math.max(0, idleTime - 60);
      const decayedMomentum =
        projectedMomentumRef.current * Math.exp(-activeInertiaTime / INERTIA_DECAY_MS);

      if (Math.abs(decayedMomentum) < MIN_MOMENTUM_FRAMES) {
        projectedMomentumRef.current = 0;
        return 0;
      }

      return decayedMomentum;
    };

    const playbackTargetFrame = (now: number) => {
      const scrollTargetFrame = targetFrameRef.current;
      const snappedScrollFrame = snapBookFlipFrame(scrollTargetFrame);

      if (snappedScrollFrame !== clampFrameIndex(scrollTargetFrame)) {
        return snappedScrollFrame;
      }

      return snapBookFlipFrame(scrollTargetFrame + currentProjectedMomentum(now));
    };

    const requestPlayback = () => {
      if (playbackAnimationFrameRef.current) return;
      playbackAnimationFrameRef.current = window.requestAnimationFrame(runPlayback);
    };

    const runPlayback = (now: number) => {
      playbackAnimationFrameRef.current = 0;

      if (reducedMotion) {
        targetFrameRef.current = 0;
        playbackFrameRef.current = 0;
        drawPlaybackFrame(0);
        return;
      }

      const deltaTime = lastPlaybackTimeRef.current
        ? Math.max(1, now - lastPlaybackTimeRef.current)
        : 16;
      lastPlaybackTimeRef.current = now;

      const nextTargetFrame = playbackTargetFrame(now);
      const frameDelta = nextTargetFrame - playbackFrameRef.current;
      const followAmount = 1 - Math.exp(-deltaTime / FOLLOW_RESPONSE_MS);
      const nextFrame =
        Math.abs(frameDelta) < SETTLE_DISTANCE_FRAMES
          ? nextTargetFrame
          : playbackFrameRef.current + frameDelta * followAmount;

      playbackFrameRef.current = Math.min(BOOK_FLIP_FRAME_COUNT - 1, Math.max(0, nextFrame));
      drawPlaybackFrame(playbackFrameRef.current);
      loadFrame(clampFrameIndex(nextTargetFrame));

      const remainingDistance = Math.abs(nextTargetFrame - playbackFrameRef.current);
      const momentumActive = Math.abs(currentProjectedMomentum(now)) > MIN_MOMENTUM_FRAMES;

      if (remainingDistance > SETTLE_DISTANCE_FRAMES || momentumActive) {
        requestPlayback();
      }
    };

    const resizeCanvas = () => {
      const canvasElement = canvasRef.current;
      if (!canvasElement) return;

      const rect = canvasElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(rect.width * dpr));
      const height = Math.max(1, Math.round(rect.height * dpr));

      if (canvasElement.width !== width || canvasElement.height !== height) {
        canvasElement.width = width;
        canvasElement.height = height;
      }

      drawPlaybackFrame(playbackFrameRef.current);
    };

    const loadFrame = (index: number) => {
      if (cancelled || loadedFramesRef.current.has(index) || loadingFramesRef.current.has(index)) {
        return;
      }

      loadingFramesRef.current.add(index);
      const image = new Image();
      image.decoding = "async";
      image.src = bookFlipFrameUrl(index);
      image.onload = () => {
        loadingFramesRef.current.delete(index);
        if (cancelled) return;

        loadedFramesRef.current.set(index, image);
        if (
          index === clampFrameIndex(playbackFrameRef.current) ||
          index === snapBookFlipFrame(targetFrameRef.current) ||
          index === 0
        ) {
          resizeCanvas();
          requestPlayback();
        }
      };
      image.onerror = () => {
        loadingFramesRef.current.delete(index);
      };
    };

    const syncToScroll = () => {
      scrollAnimationFrameRef.current = 0;

      if (reducedMotion) {
        targetFrameRef.current = 0;
        playbackFrameRef.current = 0;
        drawPlaybackFrame(0);
        return;
      }

      const section = sectionRef.current;
      if (!section) return;

      const scrollableDistance = Math.max(1, section.offsetHeight - window.innerHeight);
      const sectionTop = section.getBoundingClientRect().top;
      const progress = Math.min(1, Math.max(0, -sectionTop / scrollableDistance));
      const nextFrame = frameIndexFromScrollProgress(progress);
      const now = window.performance.now();
      const previousScrollTime = previousScrollTimeRef.current || now;
      const previousScrollFrame = previousScrollFrameRef.current;
      const elapsedTime = Math.max(16, now - previousScrollTime);
      const frameVelocity = (nextFrame - previousScrollFrame) / elapsedTime;
      const projectedMomentum = frameVelocity * INERTIA_PROJECTION_MS;

      targetFrameRef.current = nextFrame;
      previousScrollFrameRef.current = nextFrame;
      previousScrollTimeRef.current = now;
      projectedMomentumRef.current = Math.max(
        -MAX_PROJECTED_MOMENTUM_FRAMES,
        Math.min(MAX_PROJECTED_MOMENTUM_FRAMES, projectedMomentum),
      );

      loadFrame(nextFrame);
      loadFrame(snapBookFlipFrame(nextFrame));
      requestPlayback();
    };

    const requestSync = () => {
      if (scrollAnimationFrameRef.current) return;
      scrollAnimationFrameRef.current = window.requestAnimationFrame(syncToScroll);
    };

    loadFrame(0);
    resizeCanvas();

    let nextFrameToPreload = 1;
    let idleHandle = 0;
    let timeoutHandle = 0;

    const preloadBatch = (deadline?: IdleDeadline) => {
      let loadedThisBatch = 0;

      while (
        nextFrameToPreload < BOOK_FLIP_FRAME_COUNT &&
        loadedThisBatch < 8 &&
        (!deadline || deadline.timeRemaining() > 4)
      ) {
        loadFrame(nextFrameToPreload);
        nextFrameToPreload++;
        loadedThisBatch++;
      }

      if (cancelled || nextFrameToPreload >= BOOK_FLIP_FRAME_COUNT) return;

      const requestIdle = window.requestIdleCallback as RequestIdleCallback | undefined;
      if (requestIdle) {
        idleHandle = requestIdle(preloadBatch, { timeout: 300 });
      } else {
        timeoutHandle = window.setTimeout(() => preloadBatch(), 32);
      }
    };

    preloadBatch();

    window.addEventListener("scroll", requestSync, { passive: true });
    window.addEventListener("resize", resizeCanvas);
    requestSync();

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", requestSync);
      window.removeEventListener("resize", resizeCanvas);

      if (scrollAnimationFrameRef.current) {
        window.cancelAnimationFrame(scrollAnimationFrameRef.current);
      }
      if (playbackAnimationFrameRef.current) {
        window.cancelAnimationFrame(playbackAnimationFrameRef.current);
      }
      if (idleHandle) {
        const cancelIdle = window.cancelIdleCallback as CancelIdleCallback | undefined;
        cancelIdle?.(idleHandle);
      }
      if (timeoutHandle) {
        window.clearTimeout(timeoutHandle);
      }
    };
  }, [reducedMotion]);

  const progress = BOOK_FLIP_FRAME_COUNT > 1 ? frame / (BOOK_FLIP_FRAME_COUNT - 1) : 0;

  return (
    <section
      data-fluid-exclude
      ref={sectionRef}
      className="relative bg-black"
      style={{
        height: reducedMotion ? "100svh" : "calc(100svh + 320svh)",
      }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-black">
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 62% 48%, transparent 0%, transparent 36%, rgba(0,0,0,0.34) 72%), linear-gradient(90deg, rgba(0,0,0,0.74), rgba(0,0,0,0.18) 44%, rgba(0,0,0,0.42))",
          }}
        />
        <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col px-6 pb-14 pt-32 md:px-12 md:pb-18 md:pt-40">
          <div className="mt-auto max-w-4xl">
            <p className="mono text-[11px] uppercase tracking-[0.28em] text-foreground/62">
              {copy.hero.eyebrow}
            </p>
            <h1
              className={`fluid-reactive display mt-5 text-[clamp(2.9rem,7.2vw,7rem)] leading-[0.88] text-foreground ${
                language === "zh" ? "max-w-[9em]" : "max-w-[12ch]"
              }`}
            >
              {copy.hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/76 md:text-lg">
              {copy.hero.body}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="mono inline-flex items-center gap-3 bg-foreground px-6 py-4 text-[11px] uppercase tracking-[0.25em] text-background transition-colors hover:bg-ink-yellow"
              >
                {copy.hero.start} <span aria-hidden>→</span>
              </Link>
              <Link
                to="/portfolio"
                className="mono inline-flex items-center gap-3 border border-foreground/45 bg-black/20 px-6 py-4 text-[11px] uppercase tracking-[0.25em] text-foreground backdrop-blur-sm transition-colors hover:border-foreground"
              >
                {copy.hero.work}
              </Link>
            </div>
          </div>

          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-foreground/16"
            aria-hidden="true"
          >
            <div
              className="h-full bg-ink-yellow"
              style={{
                transform: `scaleX(${progress})`,
                transformOrigin: "left center",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
