import { motion } from "framer-motion";

/**
 * Inline image chips that sit inside a headline, sized in `em` so they scale with the text
 * (divyanshsharma.com hero: avatar after the name, tilted company-logo stack after a claim).
 *
 * <h1 className="font-serif text-4xl md:text-5xl leading-tight">
 *   Hello, I'm Ishwar <HeroChip src={avatar} alt="" rot={-6}/> I build products that hold up in production
 *   <ChipStack items={[{src: logoA, alt: "Acme"}, {src: logoB, alt: "Globex"}]} /> for teams that ship.
 * </h1>
 */
export function HeroChip({ src, alt = "", rot = 0, className = "" }) {
  return (
    <motion.span
      whileHover={{ y: -3, rotate: 0, scale: 1.08 }}
      transition={{ type: "spring", stiffness: 400, damping: 18 }}
      style={{ rotate: rot }}
      className={`mx-[0.08em] inline-block h-[1.04em] w-[1em] overflow-hidden rounded-[0.22em] bg-white align-[-0.12em] shadow-[0_2px_6px_rgba(0,0,0,.15)] ring-1 ring-black/5 ${className}`}
    >
      <img src={src} alt={alt} className="h-full w-full object-cover" draggable={false} />
    </motion.span>
  );
}

/** Overlapping, slightly rotated chips that fan out on hover. */
export function ChipStack({ items, spread = 0.26 }) {
  const rots = [-8, 5, -3, 7, -5];
  return (
    <motion.span initial="rest" whileHover="hover" animate="rest" className="mx-[0.08em] inline-flex items-center align-[-0.12em]">
      {items.map((it, i) => (
        <motion.span
          key={i}
          variants={{
            rest: { x: 0, rotate: rots[i % rots.length], marginLeft: i ? `-${spread}em` : 0 },
            hover: { x: (i - (items.length - 1) / 2) * 3, rotate: rots[i % rots.length] * 0.35, marginLeft: i ? "0.04em" : 0 },
          }}
          transition={{ type: "spring", stiffness: 380, damping: 24 }}
          style={{ zIndex: items.length - i }}
          className="relative inline-block h-[1.04em] w-[1em] overflow-hidden rounded-[0.22em] bg-white shadow-[0_2px_6px_rgba(0,0,0,.18)] ring-1 ring-black/5"
          title={it.alt}
        >
          <img src={it.src} alt={it.alt || ""} className="h-full w-full object-contain" draggable={false} />
        </motion.span>
      ))}
    </motion.span>
  );
}
