import { motion } from "framer-motion";

/**
 * Handwritten-style note with a hand-drawn arrow that draws itself.
 * Position it absolutely near the element it points at.
 *
 * <Annotation className="fixed bottom-24 left-1/2 ml-24" direction="down">
 *   Explore selected works. Some are still in progress
 * </Annotation>
 *
 * Use a serif or script font, e.g. font-['Instrument_Serif'] or "Caveat".
 */
export default function Annotation({ children, direction = "down", delay = 1.2, className = "" }) {
  const paths = {
    down: "M20 4 C 8 20, 30 34, 14 56 M14 56 l-6 -8 M14 56 l8 -5",
    left: "M56 14 C 40 4, 22 26, 4 16 M4 16 l9 -4 M4 16 l7 7",
    right: "M4 14 C 20 4, 38 26, 56 16 M56 16 l-9 -4 M56 16 l-7 7",
  };
  const vertical = direction === "down";
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className={`pointer-events-none flex ${vertical ? "flex-col items-center" : "items-center gap-2"} ${className}`}
    >
      {direction === "left" && <Arrow d={paths.left} delay={delay} />}
      <p className="max-w-[16rem] text-center font-serif text-sm italic leading-snug text-current/70">{children}</p>
      {direction !== "left" && <Arrow d={paths[direction]} delay={delay} vertical={vertical} />}
    </motion.div>
  );
}

function Arrow({ d, delay, vertical }) {
  return (
    <svg width={vertical ? 36 : 60} height={vertical ? 60 : 32} viewBox={vertical ? "0 0 36 60" : "0 0 60 32"} fill="none" className="text-current/60">
      <motion.path
        d={d}
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: delay + 0.2, duration: 0.8, ease: "easeInOut" }}
      />
    </svg>
  );
}
