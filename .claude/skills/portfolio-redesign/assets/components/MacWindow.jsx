import { useEffect, useState } from "react";
import { motion, useDragControls } from "motion/react";
import { playSound } from "./sound";

/**
 * Desktop-OS window: traffic lights, centered mono title, draggable by title bar,
 * focus ring, open/close animation. Wrap a list of these in <AnimatePresence>.
 *
 * <MacWindow id="about" title="About" focused={focused==='about'} z={zOrder.indexOf('about')}
 *            onFocus={() => focus('about')} onClose={() => close('about')}>…</MacWindow>
 */
export default function MacWindow({ title, children, focused = true, z = 0, onClose, onFocus, className = "" }) {
  const controls = useDragControls();
  return (
    <motion.section
      role="dialog"
      aria-label={title}
      drag
      dragListener={false}
      dragControls={controls}
      dragMomentum={false}
      onPointerDown={onFocus}
      initial={{ opacity: 0, scale: 0.96, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 6, transition: { duration: 0.14 } }}
      transition={{ type: "spring", stiffness: 420, damping: 32 }}
      style={{ zIndex: 20 + z }}
      className={`absolute inset-0 m-auto flex h-fit max-h-[70vh] w-[min(640px,92vw)] flex-col overflow-hidden rounded-xl border bg-[var(--window-bg,#111)] shadow-[0_20px_60px_rgba(0,0,0,.5)] ${
        focused ? "border-[var(--window-border-focused,#ffffff1f)]" : "border-[var(--window-border-unfocused,#ffffff0f)]"
      } ${className}`}
    >
      <header
        onPointerDown={(e) => controls.start(e)}
        className="relative flex h-9 shrink-0 cursor-grab items-center border-b border-white/5 bg-[var(--titlebar-bg,#0e0e0e)] px-3 active:cursor-grabbing"
      >
        <div className="group flex gap-1.5">
          <button
            aria-label={`Close ${title}`}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => { playSound("pop"); onClose?.(); }}
            className={`size-3 rounded-full ${focused ? "bg-[#ff5f57]" : "bg-white/15"}`}
          />
          <span className="size-3 rounded-full bg-white/15" />
          <span className="size-3 rounded-full bg-white/15" />
        </div>
        <h2 className="pointer-events-none absolute inset-x-0 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">{title}</h2>
      </header>
      <div className="flex-1 overflow-y-auto p-6 text-white/85">{children}</div>
    </motion.section>
  );
}

/** Top menubar with monogram, current window title and a live clock. */
export function MenuBar({ monogram = "ME", title = "", right = null, timeZone }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(id);
  }, []);
  const date = now.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", timeZone });
  const time = now.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", hour12: false, timeZone });
  return (
    <div className="fixed inset-x-0 top-0 z-[100] flex h-7 select-none items-center justify-between bg-[var(--menubar-bg,#0b0b0b)] px-4 font-mono text-[11px] text-white/60">
      <div className="flex items-center gap-2">
        <span className="font-bold text-white">{monogram}</span>
        <span className="text-white/20">|</span>
        <motion.span key={title} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>{title}</motion.span>
      </div>
      <div className="flex items-center gap-3">
        {right}
        <span>{date}</span>
        <span className="font-bold text-white">{time}</span>
      </div>
    </div>
  );
}

/** Widget card with drag-handle bar (static by default; pass drag to move). */
export function Widget({ children, className = "", drag = false }) {
  return (
    <motion.div
      drag={drag}
      dragMomentum={false}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl border border-[var(--widget-border,#ffffff14)] bg-[var(--widget-bg,#111)] p-4 pt-2 ${className}`}
    >
      <div aria-hidden className="mx-auto mb-3 h-1 w-8 rounded-full bg-white/10" />
      {children}
    </motion.div>
  );
}

/** Simple window manager hook. */
export function useWindows(initial = []) {
  const [order, setOrder] = useState(initial); // last = focused
  const open = (id) => { playSound("whoosh"); setOrder((o) => [...o.filter((x) => x !== id), id]); };
  const focus = (id) => setOrder((o) => (o.at(-1) === id ? o : [...o.filter((x) => x !== id), id]));
  const close = (id) => setOrder((o) => o.filter((x) => x !== id));
  return { order, focused: order.at(-1), open, focus, close, isOpen: (id) => order.includes(id) };
}
