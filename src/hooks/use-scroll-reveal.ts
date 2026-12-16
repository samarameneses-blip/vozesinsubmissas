import { useEffect, useRef, useState } from "react";

/** Scroll-linked, one-way reveal. Static/SSR output remains fully readable. */
export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let furthest = 0;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (preference.matches) {
          setProgress(1);
          return;
        }
        const rect = element.getBoundingClientRect();
        const distance = Math.min(rect.height, window.innerHeight * 0.5) + window.innerHeight * 0.22;
        const next = Math.min(1, Math.max(0, (window.innerHeight * 0.88 - rect.top) / distance));
        furthest = Math.max(furthest, next);
        setProgress(furthest);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    preference.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      preference.removeEventListener("change", update);
    };
  }, []);

  return { ref, progress };
}