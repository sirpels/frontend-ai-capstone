import { useEffect } from "react";

// Sets data-paused on the element while it is off screen, so CSS can pause
// its looping animations (the hero steam) when nobody can see them.
export default function usePauseOffscreen(ref) {
  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-paused", !entry.isIntersecting);
    });
    observer.observe(element);

    return () => observer.disconnect();
  }, [ref]);
}
