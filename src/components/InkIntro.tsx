import { useEffect, useRef, useState } from "react";

/**
 * InkIntro — first-visit brand reveal.
 * Canvas 2D simulation of CMYK droplets falling, splashing, and blooming
 * into a vivid ink pool that resolves into the Dream Colour wordmark.
 *
 * Strategy: avoids heavy WebGL fluid sim (which is fragile and large) while
 * still feeling premium. Respects prefers-reduced-motion and sessionStorage
 * to skip on repeat visits within a session.
 */
export function InkIntro() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.sessionStorage.getItem("dc-intro-seen") === "1") return false;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
    return true;
  });
  const [fadeOut, setFadeOut] = useState(false);
  const [showSkip, setShowSkip] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) {
      finish();
      return;
    }
    const ctx: CanvasRenderingContext2D = context;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.scale(dpr, dpr);

    type Drop = {
      x: number;
      y: number;
      vy: number;
      color: string;
      r: number;
      landed: boolean;
      bloom: number;
      delay: number;
    };

    const inks = ["#00B5E2", "#E6007E", "#FFD400", "#0F0F0F"];
    const cx = w / 2;
    const cy = h / 2;
    const spread = Math.min(w * 0.18, 220);

    const drops: Drop[] = inks.map((color, i) => ({
      x: cx + (i - 1.5) * spread * 0.55,
      y: -120,
      vy: 0,
      color,
      r: 14,
      landed: false,
      bloom: 0,
      delay: i * 14,
    }));

    let frame = 0;
    let raf = 0;
    const start = performance.now();
    let stopped = false;

    function draw(now: number) {
      if (stopped) return;
      frame++;
      const t = (now - start) / 1000;

      // Background — pure black
      ctx.fillStyle = "#0A0A0A";
      ctx.fillRect(0, 0, w, h);

      // Subtle radial glow once bloom starts
      const bloomAvg = drops.reduce((a, d) => a + d.bloom, 0) / drops.length;
      if (bloomAvg > 0.05) {
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.6);
        g.addColorStop(0, `rgba(255,255,255,${0.06 * bloomAvg})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      // Update + render droplets
      ctx.globalCompositeOperation = "screen";
      for (const d of drops) {
        if (frame < d.delay) continue;
        if (!d.landed) {
          d.vy += 0.55;
          d.y += d.vy;
          // Trail
          ctx.beginPath();
          ctx.fillStyle = d.color;
          ctx.globalAlpha = 0.9;
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fill();
          // Smear trail
          ctx.globalAlpha = 0.25;
          ctx.fillRect(d.x - d.r * 0.4, d.y - d.r * 4, d.r * 0.8, d.r * 4);
          if (d.y >= cy) {
            d.landed = true;
            d.y = cy;
          }
        } else {
          d.bloom = Math.min(1, d.bloom + 0.012);
          const ease = 1 - Math.pow(1 - d.bloom, 3);
          const radius = 30 + ease * Math.max(w, h) * 0.55;
          const grad = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, radius);
          grad.addColorStop(0, d.color);
          grad.addColorStop(0.4, `${d.color}cc`);
          grad.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = grad;
          ctx.globalAlpha = 0.85 - ease * 0.35;
          ctx.beginPath();
          ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      // Wordmark reveal at end
      if (bloomAvg > 0.65) {
        const wordAlpha = Math.min(1, (bloomAvg - 0.65) / 0.25);
        ctx.save();
        // Dark vignette to make text readable
        const v = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.5);
        v.addColorStop(0, `rgba(10,10,10,${0.55 * wordAlpha})`);
        v.addColorStop(1, "rgba(10,10,10,0)");
        ctx.fillStyle = v;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = `rgba(245,242,236,${wordAlpha})`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const fs = Math.min(w * 0.075, 88);
        ctx.font = `400 ${fs}px Fraunces, Georgia, serif`;
        ctx.fillText("Dream Colour", cx, cy - fs * 0.1);
        ctx.font = `400 ${fs * 0.18}px "JetBrains Mono", monospace`;
        ctx.letterSpacing = "0.3em";
        ctx.fillStyle = `rgba(245,242,236,${wordAlpha * 0.7})`;
        ctx.fillText("EST. 1995  ·  GUANGDONG", cx, cy + fs * 0.55);
        ctx.restore();
      }

      if (t > 5.2 || bloomAvg >= 0.99) {
        finish();
        return;
      }
      raf = requestAnimationFrame(draw);
    }

    raf = requestAnimationFrame(draw);
    const skipTimer = setTimeout(() => setShowSkip(true), 1200);

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      clearTimeout(skipTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  function finish() {
    setFadeOut(true);
    window.sessionStorage.setItem("dc-intro-seen", "1");
    setTimeout(() => setVisible(false), 700);
  }

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-background transition-opacity duration-700 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      {showSkip && (
        <button
          onClick={finish}
          className="mono absolute bottom-8 right-8 text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground transition-colors"
        >
          Skip intro →
        </button>
      )}
    </div>
  );
}
