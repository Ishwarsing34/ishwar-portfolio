import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { playSound } from "./sound";

/** Pulsing status dot. <StatusDot /> Open to work */
export function StatusDot({ color = "bg-emerald-500", className = "" }) {
  return (
    <span className={`relative inline-flex size-2 ${className}`}>
      <span className={`absolute inline-flex size-full rounded-full ${color} opacity-60 motion-safe:animate-ping`} />
      <span className={`relative inline-flex size-2 rounded-full ${color}`} />
    </span>
  );
}

/** "● Working" pill */
export function StatusPill({ children = "Working" }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-1.5 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
      <StatusDot className="!size-1.5 [&>span]:!size-1.5" />
      {children}
    </span>
  );
}

/** Inline tech chip for prose. icon: URL string or ReactNode. */
export function TechChip({ name, icon, className = "" }) {
  return (
    <span
      className={`mx-0.5 inline-flex translate-y-[-1px] items-center gap-1 rounded-md border border-current/10 bg-current/[0.04] px-1.5 py-0.5 align-middle text-[0.8em] font-medium transition-colors hover:bg-current/[0.08] ${className}`}
    >
      {typeof icon === "string" ? <img src={icon} alt="" className="size-3.5" loading="lazy" /> : icon}
      {name}
    </span>
  );
}
/** simple-icons CDN helper: si("react") -> url (colored). si("nextdotjs","fff") for white. */
export const si = (slug, color) => `https://cdn.simpleicons.org/${slug}${color ? "/" + color : ""}`;

/** Mono uppercase micro label used for section headers & metadata. */
export function Label({ children, className = "" }) {
  return <h2 className={`font-mono text-[11px] uppercase tracking-[0.2em] text-current/50 ${className}`}>{children}</h2>;
}

/** Shimmer skeleton. */
export function Skeleton({ className = "h-3 w-40" }) {
  return (
    <span
      aria-hidden
      className={`block rounded bg-[linear-gradient(90deg,transparent,color-mix(in_oklab,currentColor_10%,transparent),transparent)] bg-[length:200%_100%] bg-current/[0.06] motion-safe:animate-[shimmer_1.4s_linear_infinite] ${className}`}
    />
  );
}
/* global CSS: @keyframes shimmer{from{background-position:200% 0}to{background-position:-200% 0}} */

/** Tooltip wrapper. <Tooltip label="Python"><img …/></Tooltip> */
export function Tooltip({ label, children, side = "top" }) {
  const [show, setShow] = useState(false);
  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
    >
      {children}
      <AnimatePresence>
        {show && (
          <motion.span
            role="tooltip"
            initial={{ opacity: 0, y: side === "top" ? 4 : -4, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.12 }}
            className={`pointer-events-none absolute left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-md bg-neutral-900 px-2 py-1 text-[11px] font-medium text-white shadow-lg dark:bg-neutral-100 dark:text-neutral-900 ${
              side === "top" ? "bottom-full mb-2" : "top-full mt-2"
            }`}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

/** Copy-to-clipboard inline button (email etc.). */
export function CopyButton({ value, label = "Copy" }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      aria-label={label}
      onClick={async () => {
        await navigator.clipboard.writeText(value);
        playSound("success");
        setDone(true);
        setTimeout(() => setDone(false), 1500);
      }}
      className="inline-grid size-5 place-items-center rounded text-current/50 hover:text-current"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={done ? "y" : "n"} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} transition={{ duration: 0.12 }}>
          {done ? <Check size={13} /> : <Copy size={13} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

/** Equaliser bars for now-playing. */
export function EqBars({ playing = true }) {
  return (
    <span aria-hidden className="inline-flex h-3 items-end gap-[2px]">
      {[0, -0.3, -0.6, -0.15].map((d, i) => (
        <span
          key={i}
          className="w-[3px] origin-bottom rounded-sm bg-current"
          style={{ height: "100%", animation: playing ? `eq-bar .9s ease-in-out ${d}s infinite` : "none", transform: playing ? undefined : "scaleY(.3)" }}
        />
      ))}
    </span>
  );
}
/* global CSS: @keyframes eq-bar{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}} */
