import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { playSound } from "./sound";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

/**
 * Departure-board letters: each char flips through random glyphs, then lands.
 * Letters land left to right. Optional quiet tick sound per landing.
 *
 * <SplitFlapText text="CREATIVE" className="font-display text-7xl uppercase" />
 */
export default function SplitFlapText({
  text,
  className = "",
  flips = 6,        // random glyphs before landing (first letter)
  speed = 55,       // ms per flip
  stagger = 1,      // extra flips per subsequent letter
  sound = true,
  delay = 0,
}) {
  const reduce = useReducedMotion();
  const letters = [...text];
  const [display, setDisplay] = useState(letters);
  const [ticks, setTicks] = useState(() => letters.map(() => 0));

  useEffect(() => {
    if (reduce) return;
    let frame = 0;
    let id;
    const start = setTimeout(() => {
      id = setInterval(() => {
        frame++;
        let done = true;
        setDisplay(
          letters.map((ch, i) => {
            const landAt = flips + i * stagger;
            if (ch === " " || frame >= landAt) return ch;
            done = false;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
        );
        setTicks((t) => t.map((n, i) => (letters[i] !== " " && frame <= flips + i * stagger ? n + 1 : n)));
        if (sound) playSound("tick", { throttle: 25 });
        if (done) clearInterval(id);
      }, speed);
    }, delay * 1000);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, reduce]);

  return (
    <span className={`inline-flex flex-wrap ${className}`} aria-label={text} role="text">
      {display.map((ch, i) => (
        <span key={i} aria-hidden className="relative inline-block [perspective:400px]">
          <motion.span
            key={ticks[i]}
            className="inline-block origin-[50%_55%]"
            initial={reduce ? false : { rotateX: -90, opacity: 0.4 }}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{ duration: speed / 1000, ease: "easeOut" }}
          >
            {ch === " " ? "\u00A0" : ch}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
