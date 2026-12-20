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

