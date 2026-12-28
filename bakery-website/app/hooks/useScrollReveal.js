import { useLayoutEffect } from "react";

// Scroll reveals for elements marked with data-reveal inside rootRef.
//
// The prerendered HTML shows everything. After hydration, this hook hides only
// the elements that are still below the fold (data-reveal-state="pending") and
// reveals each one ("shown") when it scrolls into view. So:
// - without JavaScript, or before hydration, all content is visible;
// - content already on screen is never hidden again (no flicker);
// - with reduced motion requested, nothing is hidden or animated.
// The animation itself is CSS (see styles/motion.css); this only sets state.
export default function useScrollReveal(rootRef) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window)) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.dataset.revealState = "shown";
          observer.unobserve(entry.target);
        }
      },
      // Reveal once the element's top passes 10% above the bottom edge.
      { rootMargin: "0px 0px -10% 0px" },
    );

    for (const element of root.querySelectorAll("[data-reveal]")) {
      if (element.getBoundingClientRect().top < window.innerHeight * 0.9) continue;
      element.dataset.revealState = "pending";
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [rootRef]);
}
