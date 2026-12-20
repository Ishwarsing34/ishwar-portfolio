import { useEffect, useRef } from "react";
import { useInView, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * Counts from 0 to `value` when scrolled into view.
 * <NumberTicker value={11408} /> contributions
 */
export default function NumberTicker({ value, className = "", decimals = 0, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-5% 0px" });
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 20, mass: 1 });
  const fmt = (n) =>
    Number(n).toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      if (ref.current) ref.current.textContent = fmt(value);
      return;
    }
    const t = setTimeout(() => mv.set(value), delay * 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value, reduce]);

  useEffect(
    () =>
      spring.on("change", (v) => {
        if (ref.current) ref.current.textContent = fmt(v);
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [spring, decimals]
  );

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {fmt(0)}
    </span>
  );
}
