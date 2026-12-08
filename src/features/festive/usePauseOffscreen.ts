"use client";

import { useEffect, type RefObject } from "react";

/**
 * Pauses every CSS animation inside `ref` while it is scrolled out of view (festive.css:
 * `[data-festive-paused]`). Without this the browser keeps working on lights nobody can see.
 * Sets the attribute straight on the element: no React re-render.
 */
export function usePauseOffscreen(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => element.toggleAttribute("data-festive-paused", !entry.isIntersecting), {
      rootMargin: "100px",
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
}
