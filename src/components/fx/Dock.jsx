import { useRef, useState, Fragment, isValidElement } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { playSound } from "./sound";

/**
 * Floating bottom dock.
 *  - magnify: macOS-style magnification (desktop pointer only)
 *  - showActiveLabel: active item expands to icon + label (editorial style)
 *  - tooltip above hovered item, dot under items with `open: true`
 *
 * groups: [[{ id, label, icon: LucideIcon | ReactNode, onClick?, href?, active?, open? }], [...]]
 *   (or pass `extra` nodes such as <SoundToggle/> and <ThemeToggle/> after a divider)
 */
export default function Dock({ groups, extra, magnify = false, showActiveLabel = true, className = "" }) {
  const mouseX = useMotionValue(Infinity);
  const canHover = typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;
  const doMagnify = magnify && canHover;

  return (
    <nav
      aria-label="Primary"
      className={`fixed bottom-4 left-1/2 z-50 -translate-x-1/2 ${className}`}
    >
      <motion.div
        layout
        onMouseMove={(e) => doMagnify && mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 26, delay: 0.3 }}
        className="flex items-end gap-1 rounded-2xl border border-white/10 bg-[#121212]/90 p-1.5 shadow-[0_8px_30px_rgba(0,0,0,.35)] backdrop-blur-xl
                   dark:border-white/10"
      >
        {groups.map((group, gi) => (
          <Fragment key={gi}>
            {gi > 0 && <span aria-hidden className="mx-1 h-6 w-px self-center bg-white/10" />}
            <AnimatePresence initial={false}>
              {group.map((item) => (
                <DockItem key={item.id} item={item} mouseX={mouseX} magnify={doMagnify} showLabel={showActiveLabel} />
              ))}
            </AnimatePresence>
          </Fragment>
        ))}
        {extra && (
          <>
            <span aria-hidden className="mx-1 h-6 w-px self-center bg-white/10" />
            <div className="flex items-center gap-1">{extra}</div>
          </>
        )}
      </motion.div>
    </nav>
  );
}

function DockItem({ item, mouseX, magnify, showLabel }) {
  const ref = useRef(null);
  const [hover, setHover] = useState(false);
  const base = 40;

  const distance = useTransform(mouseX, (x) => {
    const r = ref.current?.getBoundingClientRect();
    return r ? x - (r.left + r.width / 2) : Infinity;
  });
  const sizeRaw = useTransform(distance, [-140, 0, 140], [base, magnify ? 60 : base, base]);
  const size = useSpring(sizeRaw, { stiffness: 350, damping: 28, mass: 0.2 });

  const Icon = item.icon;
  const icon = Icon == null || isValidElement(Icon) ? Icon : <Icon size={18} strokeWidth={1.8} />;
  const expanded = showLabel && item.active;

  const handle = (e) => {
    playSound("click");
    item.onClick?.(e);
  };
  const Comp = item.href ? motion.a : motion.button;
  const linkProps = item.href
    ? { href: item.href, target: item.href.startsWith("http") ? "_blank" : undefined, rel: "noreferrer" }
    : { type: "button" };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.6 }}
      className="relative flex flex-col items-center"
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
    >
      <AnimatePresence>
        {hover && !expanded && (
          <motion.span
            initial={{ opacity: 0, y: 4, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 2, scale: 0.95 }}
            transition={{ duration: 0.12 }}
            className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md border border-white/10 bg-[#1a1a1a] px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-white/80"
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>

      <Comp
        ref={ref}
        {...linkProps}
        onClick={handle}
        aria-label={item.label}
        aria-current={item.active ? "page" : undefined}
        // Always pass the size: if it were dropped when the item expands, the last magnified
        // width/height would stay inline and clip the label.
        style={magnify ? (expanded ? { width: "auto", height: base } : { width: size, height: size }) : undefined}
        whileTap={{ scale: 0.92 }}
        className={`relative flex h-10 min-w-10 items-center justify-center gap-2 rounded-xl text-white/70 transition-colors hover:text-white
                    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40
                    ${expanded ? "px-3" : ""}`}
      >
        {item.active && (
          <motion.span
            layoutId="dock-active"
            className="absolute inset-0 rounded-xl bg-white/10 ring-1 ring-white/10"
            transition={{ type: "spring", stiffness: 400, damping: 32 }}
          />
        )}
        <span className="relative">{icon}</span>
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              className="relative overflow-hidden whitespace-nowrap text-sm font-medium text-white"
            >
              {item.label}
            </motion.span>
          )}
        </AnimatePresence>
      </Comp>

      {item.open && <span aria-hidden className="absolute -bottom-1 size-1 rounded-full bg-white/60" />}
    </motion.div>
  );
}
