import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

/**
 * Scroll-linked word reveal: each word goes from faint (0.25 opacity) to full ink
 * as the paragraph scrolls through the viewport (divyanshsharma.com intro line).
 *
 * <ScrollRevealText as="p" className="font-serif text-2xl">
 *   I split my time between why anything works at all and shipping things people use.
 * </ScrollRevealText>
 *
 * Children must be a plain string. Inline icons: pass `extras={{ 5: <Icon/> }}` to place a node after word 5.
 */
export default function ScrollRevealText({ children, as = "p", className = "", from = 0.25, extras = {} }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = String(children).split(" ");
  const Tag = motion[as] ?? motion.p;

  return (
    <Tag ref={ref} className={className} aria-label={String(children)}>
      {words.map((w, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <span key={i} aria-hidden>
            <Word progress={scrollYProgress} range={[start, end]} from={reduce ? 1 : from}>
              {w}
            </Word>
            {extras[i] && <span className="mx-1 inline-block align-middle">{extras[i]}</span>}{" "}
          </span>
        );
      })}
    </Tag>
  );
}

function Word({ children, progress, range, from }) {
  const opacity = useTransform(progress, range, [from, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}
