import { useEffect, useMemo, useRef } from "react";

/**
 * Hero backdrop pieces from divyanshsharma.com:
 *  <Meteors />    faint diagonal streaks drifting across (CSS only)
 *  <DotMatrix />  canvas grid of tiny squares; a few "lit" accent dots twinkle,
 *                 and dots near the cursor brighten. Fades in toward the bottom of the hero.
 * Both are aria-hidden, pointer-events-none, and freeze for reduced motion.
 */

export function Meteors({ count = 7, angle = 32, className = "" }) {
  const meteors = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        top: `${(i * 37) % 70}%`,
        left: `${(i * 53) % 90}%`,
        len: 80 + ((i * 29) % 120),
        dur: 7 + ((i * 3) % 6),
        delay: -((i * 1.7) % 9),
        opacity: 0.12 + ((i * 7) % 10) / 60,
      })),
    [count]
  );
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {meteors.map((m, i) => (
        <span
          key={i}
          className="absolute h-px motion-safe:animate-[meteor-drift_var(--dur)_linear_infinite] motion-reduce:hidden"
          style={{
            top: m.top,
            left: m.left,
            width: m.len,
            background: "linear-gradient(90deg, transparent, currentColor)",
            "--dur": `${m.dur}s`,
            animationDelay: `${m.delay}s`,
            "--meteor-angle": `${angle}deg`,
            "--meteor-dx": "260px",
            "--meteor-dy": `${Math.tan((angle * Math.PI) / 180) * 260}px`,
            "--meteor-opacity": m.opacity,
          }}
        />
      ))}
    </div>
  );
}
/* global CSS:
@keyframes meteor-drift{0%{transform:translate(0) rotate(var(--meteor-angle));opacity:0}8%,85%{opacity:var(--meteor-opacity)}100%{transform:translate(var(--meteor-dx),var(--meteor-dy)) rotate(var(--meteor-angle));opacity:0}}
*/

export function DotMatrix({ height = 220, cell = 9, size = 2, accent = "#fa6800", litRatio = 0.06, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, cols, rows, lit, raf;
    const mouse = { x: -1e4, y: -1e4 };
    const dpr = Math.min(devicePixelRatio || 1, 2);

    const setup = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / cell);
      rows = Math.ceil(h / cell);
      lit = new Float32Array(cols * rows).map(() => (Math.random() < litRatio ? Math.random() * Math.PI * 2 : -1));
    };

    const ink = () => getComputedStyle(canvas).color;
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      const base = ink();
      for (let r = 0; r < rows; r++) {
        const fade = r / rows; // denser toward bottom
        for (let c = 0; c < cols; c++) {
          const x = c * cell;
          const y = r * cell;
          const phase = lit[r * cols + c];
          const d = Math.hypot(mouse.x - x, mouse.y - y);
          const near = Math.max(0, 1 - d / 90);
          if (phase >= 0) {
            ctx.globalAlpha = (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t / 700 + phase))) * (0.3 + fade);
            ctx.fillStyle = accent;
          } else {
            ctx.globalAlpha = 0.06 + fade * 0.12 + near * 0.5;
            ctx.fillStyle = near > 0.05 ? accent : base;
          }
          ctx.fillRect(x, y, size, size);
        }
      }
      ctx.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const ro = new ResizeObserver(setup);
    ro.observe(canvas);
    setup();
    raf = requestAnimationFrame(draw);
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [cell, size, accent, litRatio]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      style={{ height, maskImage: "linear-gradient(to bottom, transparent, #000 60%)", WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 60%)" }}
      className={`pointer-events-none absolute inset-x-0 bottom-0 w-full text-current ${className}`}
    />
  );
}
