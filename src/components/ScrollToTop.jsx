import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Jump to the top on route change (through Lenis when smooth scroll is active). */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.lenis) window.lenis.scrollTo(0, { immediate: true });
    else window.scrollTo({ top: 0, left: 0 });
  }, [pathname]);

  return null;
};

export default ScrollToTop;
