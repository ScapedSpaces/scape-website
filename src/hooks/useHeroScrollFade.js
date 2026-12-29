import { useEffect, useRef } from "react";

export function useHeroScrollFade({ maxScroll = 480, scaleTo = 0.94, opacityTo = 0.25 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        if (ref.current) {
          const y = Math.min(window.scrollY, maxScroll);
          const t = y / maxScroll;
          const scale = 1 - t * (1 - scaleTo);
          const opacity = 1 - t * (1 - opacityTo);
          ref.current.style.transform = `scale(${scale})`;
          ref.current.style.opacity = String(opacity);
        }
        ticking = false;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [maxScroll, scaleTo, opacityTo]);

  return ref;
}
