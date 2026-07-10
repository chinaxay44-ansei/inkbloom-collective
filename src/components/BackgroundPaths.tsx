import { motion, useReducedMotion } from "framer-motion";

type FloatingPathsProps = {
  position: 1 | -1;
};

const PATH_COUNT = 36;

function FloatingPaths({ position }: FloatingPathsProps) {
  const prefersReducedMotion = useReducedMotion();
  const paths = Array.from({ length: PATH_COUNT }, (_, index) => ({
    id: index,
    d: `M-${380 - index * 5 * position} -${189 + index * 6}C-${
      380 - index * 5 * position
    } -${189 + index * 6} -${312 - index * 5 * position} ${216 - index * 6} ${
      152 - index * 5 * position
    } ${343 - index * 6}C${616 - index * 5 * position} ${470 - index * 6} ${
      684 - index * 5 * position
    } ${875 - index * 6} ${684 - index * 5 * position} ${875 - index * 6}`,
    opacity: 0.14 + index * 0.014,
    width: 0.55 + index * 0.026,
  }));

  return (
    <div className="background-paths-layer">
      <svg
        className="background-paths-svg"
        viewBox="0 0 696 316"
        fill="none"
        preserveAspectRatio="none"
        focusable="false"
      >
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            strokeOpacity={path.opacity}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={
              prefersReducedMotion
                ? false
                : {
                    pathLength: 0.28,
                    pathOffset: 0,
                    opacity: 0.42,
                  }
            }
            animate={
              prefersReducedMotion
                ? {
                    pathLength: 1,
                    pathOffset: 0,
                    opacity: 0.52,
                  }
                : {
                    pathLength: 1,
                    pathOffset: [0, 1, 0],
                    opacity: [0.3, 0.76, 0.3],
                  }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    duration: 20 + (path.id % 9) * 1.15,
                    delay: path.id * 0.055,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "linear",
                  }
            }
          />
        ))}
      </svg>
    </div>
  );
}

export function BackgroundPaths() {
  return (
    <div className="background-paths" aria-hidden="true">
      <FloatingPaths position={1} />
      <FloatingPaths position={-1} />
    </div>
  );
}
