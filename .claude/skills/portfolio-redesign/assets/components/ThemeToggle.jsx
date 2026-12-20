import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { playSound } from "./sound";

const KEY = "theme";

export function getInitialTheme() {
  if (typeof window === "undefined") return "dark";
  return localStorage.getItem(KEY) || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
}

/**
 * Theme toggle with a circular View-Transition reveal from the click point,
 * plus a two-tone synth blip. Falls back to an instant switch.
 * Toggles `.dark` / `.light` on <html>.
 *
 * Put this inline script in index.html <head> to avoid a flash:
 * <script>document.documentElement.classList.add(localStorage.theme||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'))</script>
 */
export default function ThemeToggle({ className = "" }) {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    root.style.colorScheme = theme;
    localStorage.setItem(KEY, theme);
  }, [theme]);

  const toggle = (e) => {
    const next = theme === "dark" ? "light" : "dark";
    playSound("toggle", { on: next === "dark" });

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Background tabs don't render frames, so a transition there stalls or times out: switch instantly.
    if (!document.startViewTransition || reduce || document.visibilityState !== "visible") return setTheme(next);

    const x = e.clientX || window.innerWidth / 2;
    const y = e.clientY || 0;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const apply = () => {
      flushSync(() => setTheme(next));
      const root = document.documentElement;
      root.classList.remove("light", "dark");
      root.classList.add(next);
    };
    const vt = document.startViewTransition(apply);
    vt.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 500, easing: "cubic-bezier(.22,1,.36,1)", pseudoElement: "::view-transition-new(root)" }
        );
      })
      .catch(() => {}); // skipped (e.g. another transition started): the DOM update still runs
    // If the update callback itself failed or timed out, make sure the theme still lands.
    vt.updateCallbackDone.catch(apply);
    vt.finished.catch(() => {});
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className={`grid size-9 place-items-center rounded-lg text-current/70 transition hover:bg-current/5 hover:text-current ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
          transition={{ duration: 0.18 }}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

/* Add to global CSS so the default cross-fade doesn't fight the clip-path:
::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}
*/
