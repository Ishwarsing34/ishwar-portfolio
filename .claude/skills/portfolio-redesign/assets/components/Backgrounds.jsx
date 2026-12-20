/**
 * Fixed decorative backgrounds. All pointer-events-none, behind content.
 *  variant="squares"  : faint square grid (editorial / siddz style)
 *  variant="dots"     : dot grid (desktop-OS style)
 *  variant="columns"  : dashed vertical guide lines (blueprint project page)
 *  variant="paper"    : small grid for thumbnails (use non-fixed via `fixed={false}`)
 *  blobs              : slow drifting blurred color blobs
 */
export default function GridBackground({ variant = "squares", fixed = true, blobs = false, fade = true, className = "" }) {
  const pos = fixed ? "fixed inset-0 -z-10" : "absolute inset-0";
  const line = "color-mix(in oklab, currentColor 7%, transparent)";
  const styles = {
    squares: {
      backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
      backgroundSize: "48px 48px",
    },
    paper: {
      backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
      backgroundSize: "16px 16px",
    },
    dots: {
      backgroundImage: `radial-gradient(color-mix(in oklab, currentColor 10%, transparent) 1px, transparent 1px)`,
      backgroundSize: "22px 22px",
    },
    columns: {
      backgroundImage: `repeating-linear-gradient(90deg, transparent 0 calc(12.5% - 1px), ${line} calc(12.5% - 1px) 12.5%)`,
      maskImage: "repeating-linear-gradient(180deg, #000 0 6px, transparent 6px 12px)",
      WebkitMaskImage: "repeating-linear-gradient(180deg, #000 0 6px, transparent 6px 12px)",
    },
  };
  return (
    <div aria-hidden className={`${pos} pointer-events-none select-none overflow-hidden ${className}`}>
      <div
        className="absolute inset-0"
        style={{
          ...styles[variant],
          ...(fade && variant !== "columns"
            ? { maskImage: "radial-gradient(ellipse at 50% 30%, #000 40%, transparent 85%)", WebkitMaskImage: "radial-gradient(ellipse at 50% 30%, #000 40%, transparent 85%)" }
            : {}),
        }}
      />
      {blobs && (
        <>
          <div className="absolute left-[10%] top-[8%] size-72 rounded-full bg-sky-400/15 blur-3xl motion-safe:animate-[float_20s_ease-in-out_infinite]" />
          <div className="absolute right-[8%] top-[30%] size-80 rounded-full bg-violet-400/10 blur-3xl motion-safe:animate-[float_26s_ease-in-out_infinite_reverse]" />
        </>
      )}
    </div>
  );
}

/* Add to global CSS:
@keyframes float{0%,100%{transform:translate(0,0)}33%{transform:translate(30px,-50px)}66%{transform:translate(-20px,20px)}}
*/

/** Grain overlay for framed screenshots / hero (very subtle). */
export function Noise({ opacity = 0.08 }) {
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full mix-blend-overlay" style={{ opacity }}>
      <filter id="noise-f">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#noise-f)" />
    </svg>
  );
}
