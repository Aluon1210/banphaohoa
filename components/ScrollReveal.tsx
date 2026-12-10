"use client";

import { useEffect } from "react";

export function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const revealTimers = new Set<number>();
    let observer: IntersectionObserver | undefined;
    let mutationObserver: MutationObserver | undefined;

    const revealElement = (element: HTMLElement) => {
      if (element.classList.contains("is-revealed")) return;

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (element.dataset.revealSequence === "image" && !reducedMotion.matches) {
        element.classList.add("is-visible");
        const timer = window.setTimeout(() => {
          element.classList.add("is-revealed");
          revealTimers.delete(timer);
        }, 320);
        revealTimers.add(timer);
      } else {
        element.classList.add("is-revealed");
      }
      observer?.unobserve(element);
    };

    // This layout client component hydrates before streamed page components.
    // Defer DOM-only reveal classes so React hydrates the page unchanged first.
    const initialize = () => {
      root.dataset.revealReady = "true";

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            revealElement(entry.target as HTMLElement);
          });
        },
        { threshold: 0.16, rootMargin: "0px 0px -12% 0px" }
      );

      const observeElements = () => {
        document.querySelectorAll<HTMLElement>("[data-scroll-reveal]").forEach((element) => {
          if (element.classList.contains("is-revealed")) return;

          observer?.observe(element);

          // Reveal elements already inside the viewport immediately. This also
          // protects streamed pages and browsers where IO callbacks are delayed.
          const rect = element.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < window.innerHeight) {
            revealElement(element);
          }
        });
      };

      observeElements();

      mutationObserver = new MutationObserver(observeElements);
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    };

    const initializeTimer = window.setTimeout(initialize, 500);

    return () => {
      window.clearTimeout(initializeTimer);
      observer?.disconnect();
      mutationObserver?.disconnect();
      revealTimers.forEach(window.clearTimeout);
      revealTimers.clear();
      delete root.dataset.revealReady;
    };
  }, []);

  return null;
}
