import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

/**
 * Blur + rise reveal. Children are staggered when `stagger` is set and
 * each direct child is wrapped in <BlurReveal.Item>.
 *
 * <BlurReveal stagger>
 *   <BlurReveal.Item><p>…</p></BlurReveal.Item>
 *   <BlurReveal.Item><p>…</p></BlurReveal.Item>
 * </BlurReveal>
 */
export default function BlurReveal({
  children,
  as = "div",
  delay = 0,
  stagger = false,
  y = 12,
  blur = 8,
  once = true,
  onLoad = false, // true = animate on mount instead of when scrolled into view
  className,
  ...rest
}) {
  const Comp = motion[as] ?? motion.div;
  // reduced motion: render in place, no fade, rise or blur
  const reduce = useReducedMotion();
  const trigger = onLoad ? { animate: "show" } : { whileInView: "show", viewport: { once, margin: "-10% 0px" } };

  if (stagger) {
    return (
      <Comp
        className={className}
        initial="hidden"
        {...trigger}
        variants={{ hidden: {}, show: { transition: { staggerChildren: typeof stagger === "number" ? stagger : 0.06, delayChildren: delay } } }}
        {...rest}
      >
        {children}
      </Comp>
    );
  }
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: `blur(${blur}px)` }}
      {...(onLoad
        ? { animate: { opacity: 1, y: 0, filter: "blur(0px)" } }
        : { whileInView: { opacity: 1, y: 0, filter: "blur(0px)" }, viewport: { once, margin: "-10% 0px" } })}
      transition={{ duration: 0.6, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

function Item({ children, as = "div", y = 12, blur = 8, className, ...rest }) {
  const Comp = motion[as] ?? motion.div;
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <Comp className={className} variants={{ hidden: {}, show: {} }} {...rest}>
        {children}
      </Comp>
    );
  }
  return (
    <Comp
      className={className}
      variants={{
        hidden: { opacity: 0, y, filter: `blur(${blur}px)` },
        show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: EASE } },
      }}
      {...rest}
    >
      {children}
    </Comp>
  );
}
BlurReveal.Item = Item;
