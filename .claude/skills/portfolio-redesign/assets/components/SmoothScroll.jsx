import { useEffect } from "react";

/**
 * Lenis smooth scrolling (seen on divyanshsharma.com). `npm i lenis`
 * Mount once near the app root: <SmoothScroll />
 * Skips itself for reduced-motion users and touch devices (native scroll is better there).
 * Exposes the instance as window.lenis so route changes can call lenis.scrollTo(0, { immediate: true }).
 */
export default function SmoothScroll({ lerp = 0.1, wheelMultiplier = 1 }) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || matchMedia("(hover: none)").matches) return;
    let lenis;
    let raf;
    let cancelled = false;
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({ lerp, wheelMultiplier, smoothWheel: true });
      window.lenis = lenis;
      const loop = (t) => {
        lenis.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      lenis?.destroy();
      if (window.lenis === lenis) delete window.lenis;
    };
  }, [lerp, wheelMultiplier]);
  return null;
}

/* Lenis needs this CSS (add to global stylesheet):
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }
.lenis.lenis-smooth [data-lenis-prevent] { overscroll-behavior: contain; }
.lenis.lenis-stopped { overflow: hidden; }
Put data-lenis-prevent on inner scroll areas (modals, command palette list, terminal).
*/
