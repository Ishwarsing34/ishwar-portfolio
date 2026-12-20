import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  siTypescript,
  siPython,
  siReact,
  siNextdotjs,
  siDocker,
  siPostgresql,
  siLangchain,
  siHuggingface,
} from "simple-icons";
import { playSound } from "./fx/sound";

// AI full-stack skill set. x/y are % of the sticker layer; stickers sit in the side gutters, clear of the hero text.
const STICKERS = [
  { icon: siTypescript, x: 6, y: 10, rot: -10 },
  { icon: siPython, x: 15, y: 34, rot: 8 },
  { text: "RAG", x: 4, y: 55, rot: -6 },
  { icon: siReact, x: 14, y: 76, rot: 12 },
  { icon: siDocker, x: 5, y: 92, rot: -4 },
  { icon: siNextdotjs, x: 86, y: 8, rot: 9 },
  { icon: siLangchain, x: 93, y: 30, rot: -12 },
  { text: "AI Agents", x: 82, y: 52, rot: 6 },
  { icon: siHuggingface, x: 92, y: 72, rot: -8 },
  { icon: siPostgresql, x: 84, y: 90, rot: 10 },
];

function Sticker({ s, i, bounds }) {
  const reduce = useReducedMotion();
  const label = s.text ?? s.icon.title;
  return (
    <motion.div
      className="pointer-events-auto absolute"
      style={{ left: `${s.x}%`, top: `${s.y}%` }}
      initial={{ opacity: 0, scale: 0.4, rotate: s.rot - 20 }}
      animate={{ opacity: 1, scale: 1, rotate: s.rot }}
      transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.6 + i * 0.07 }}
    >
      {/* gentle bob; separate element so it doesn't fight the drag transform */}
      <div
        className="motion-safe:animate-[sticker-bob_6s_ease-in-out_infinite]"
        style={{ animationDelay: `${-i * 0.7}s` }}
      >
        <motion.div
          drag={!reduce}
          dragConstraints={bounds}
          dragElastic={0.15}
          dragMomentum={false}
          whileHover={{ scale: 1.12, rotate: s.rot > 0 ? -4 : 4 }}
          whileDrag={{ scale: 1.18, cursor: "grabbing" }}
          onDragStart={() => playSound("tick")}
          onDragEnd={() => playSound("pop")}
          title={label}
          aria-label={label}
          role="img"
          className="flex h-14 min-w-14 cursor-grab touch-none select-none items-center justify-center gap-1.5 rounded-2xl bg-white px-3 shadow-[0_6px_18px_-4px_rgba(0,0,0,.45)] ring-[3px] ring-white outline outline-1 outline-black/10"
        >
          {s.icon ? (
            <svg viewBox="0 0 24 24" className="size-7" fill={`#${s.icon.hex}`} aria-hidden>
              <path d={s.icon.path} />
            </svg>
          ) : (
            <span className="whitespace-nowrap font-mono text-sm font-bold tracking-tight text-neutral-900">{s.text}</span>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}

/**
 * Draggable skill stickers scattered in the hero's side gutters.
 * Desktop only (xl+, 1280px), where there is room beside the text column.
 */
export default function HeroStickers() {
  const bounds = useRef(null);
  return (
    <div
      ref={bounds}
      aria-label="Skills"
      className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[min(1280px,100vw)] -translate-x-1/2 xl:block"
    >
      {STICKERS.map((s, i) => (
        <Sticker key={s.text ?? s.icon.slug} s={s} i={i} bounds={bounds} />
      ))}
    </div>
  );
}
