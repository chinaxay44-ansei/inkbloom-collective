export const BOOK_FLIP_FRAME_COUNT = 145;
export const BOOK_FLIP_LAST_FRAME_INDEX = BOOK_FLIP_FRAME_COUNT - 1;
export const BOOK_FLIP_FRAME_ROOT = "/book-flip";
export const BOOK_FLIP_VIDEO_DURATION_SECONDS = 8;
export const BOOK_FLIP_KEY_FRAME_SNAP_RADIUS = 10;
export const BOOK_FLIP_KEY_FRAMES = [0, 54, 90, BOOK_FLIP_LAST_FRAME_INDEX] as const;

export function clampFrameIndex(index: number) {
  if (!Number.isFinite(index)) return 0;
  return Math.min(BOOK_FLIP_LAST_FRAME_INDEX, Math.max(0, Math.round(index)));
}

export function bookFlipFrameUrl(index: number) {
  const frameNumber = clampFrameIndex(index) + 1;
  return `${BOOK_FLIP_FRAME_ROOT}/frame-${String(frameNumber).padStart(4, "0")}.jpg`;
}

export function frameIndexFromScrollProgress(progress: number) {
  if (!Number.isFinite(progress)) return 0;
  const clamped = Math.min(1, Math.max(0, progress));
  return clampFrameIndex(clamped * BOOK_FLIP_LAST_FRAME_INDEX);
}

export function snapBookFlipFrame(index: number, snapRadius = BOOK_FLIP_KEY_FRAME_SNAP_RADIUS) {
  const frame = clampFrameIndex(index);
  let snappedFrame = frame;
  let nearestDistance = Number.POSITIVE_INFINITY;

  for (const keyFrame of BOOK_FLIP_KEY_FRAMES) {
    const distance = Math.abs(frame - keyFrame);
    if (distance <= snapRadius && distance < nearestDistance) {
      snappedFrame = keyFrame;
      nearestDistance = distance;
    }
  }

  return snappedFrame;
}
