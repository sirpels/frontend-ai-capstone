import { useEffect, useState } from "react";

// Returns true once the page has finished loading (the window "load" event),
// or straight away if it already has, e.g. after client-side navigation.
// Used to start purely decorative work, such as the hero steam, only after
// the content people came for has downloaded, so it never competes with it.
export default function useAfterLoad() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (document.readyState === "complete") {
      setLoaded(true);
      return undefined;
    }

    const handleLoad = () => setLoaded(true);
    window.addEventListener("load", handleLoad, { once: true });
    return () => window.removeEventListener("load", handleLoad);
  }, []);

  return loaded;
}
