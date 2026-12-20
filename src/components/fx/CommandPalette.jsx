import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, CornerDownLeft } from "lucide-react";
import { playSound } from "./sound";

/**
 * Ctrl/Cmd+K command palette.
 * items: [{ id, label, group?: "Pages"|"Projects"|"Links"|"Actions", icon?, keywords?, run: () => void }]
 *
 * Also export <PaletteTrigger/> to render a "[🔍 Ctrl K]" pill in the nav.
 */
export default function CommandPalette({ items, open: controlled, onOpenChange }) {
  const [inner, setInner] = useState(false);
  const open = controlled ?? inner;
  const setOpen = (v) => (onOpenChange ? onOpenChange(v) : setInner(v));
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef(null);
  const lastFocus = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        playSound(open ? "pop" : "whoosh");
        setOpen(!open);
      }
    };
    const onCustom = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onCustom);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onCustom);
    };
  });

  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement;
      setQ("");
      setIdx(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    } else {
      lastFocus.current?.focus?.();
    }
  }, [open]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return items;
    return items.filter((i) => (i.label + " " + (i.keywords || "") + " " + (i.group || "")).toLowerCase().includes(s));
  }, [q, items]);

  const groups = useMemo(() => {
    const m = new Map();
    filtered.forEach((it) => {
      const g = it.group || "General";
      if (!m.has(g)) m.set(g, []);
      m.get(g).push(it);
    });
    return [...m.entries()];
  }, [filtered]);

  const run = (item) => {
    if (!item) return;
    playSound("click");
    setOpen(false);
    item.run();
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => Math.min(i + 1, filtered.length - 1)); playSound("tick"); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); playSound("tick"); }
    else if (e.key === "Enter") { e.preventDefault(); run(filtered[idx]); }
    else if (e.key === "Escape") { playSound("pop"); setOpen(false); }
    else if (e.key === "Tab") e.preventDefault(); // simple focus trap: keep focus in the input
  };

  let flat = -1;
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-start justify-center bg-black/40 px-4 pt-[15vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, scale: 0.96, y: 8, filter: "blur(4px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.97, y: 4 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-lg overflow-hidden rounded-xl border border-white/10 bg-[#111]/95 text-white shadow-2xl"
          >
            <div className="flex items-center gap-2 border-b border-white/10 px-4">
              <Search size={16} className="text-white/40" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => { setQ(e.target.value); setIdx(0); playSound("tick"); }}
                onKeyDown={onKeyDown}
                placeholder="Type a command or search…"
                className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-white/40"
                role="combobox"
                aria-expanded="true"
                aria-controls="cmdk-list"
              />
              <kbd className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-white/50">ESC</kbd>
            </div>
            <ul id="cmdk-list" role="listbox" data-lenis-prevent className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-white/40">No results.</li>}
              {groups.map(([g, list]) => (
                <li key={g}>
                  <div className="px-3 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">{g}</div>
                  <ul>
                    {list.map((it) => {
                      flat++;
                      const active = flat === idx;
                      const my = flat;
                      const Icon = it.icon;
                      return (
                        <li
                          key={it.id}
                          role="option"
                          aria-selected={active}
                          onMouseMove={() => setIdx(my)}
                          onClick={() => run(it)}
                          className={`relative flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm ${active ? "text-white" : "text-white/70"}`}
                        >
                          {active && <motion.span layoutId="cmdk-active" className="absolute inset-0 rounded-lg bg-white/[0.07]" transition={{ duration: 0.12 }} />}
                          {Icon && <Icon size={16} className="relative text-white/50" />}
                          <span className="relative flex-1">{it.label}</span>
                          {active && <CornerDownLeft size={14} className="relative text-white/40" />}
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function PaletteTrigger({ className = "" }) {
  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
      className={`flex items-center gap-2 rounded-full border border-current/15 px-3 py-1.5 text-xs text-current/60 transition hover:text-current ${className}`}
      aria-label="Open command palette"
    >
      <Search size={14} />
      <kbd className="rounded bg-current/10 px-1.5 font-mono text-[10px]">{isMac ? "⌘" : "Ctrl"}</kbd>
      <kbd className="rounded bg-current/10 px-1.5 font-mono text-[10px]">K</kbd>
    </button>
  );
}
