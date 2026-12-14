"use client";

import { useEffect } from "react";

export function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const revealedElements = new WeakSet<HTMLElement>();
    const revealAnimations = new Set<Animation>();
    const revealElement = (element: HTMLElement) => {
      if (revealedElements.has(element)) return;
      revealedElements.add(element);

      const style = window.getComputedStyle(element);
      const isSequenceImage = element.dataset.revealSequence === "image";
      const finalClipPath =
        element.closest(".intro-section, .product-page") ? "none" : "inset(0 0 0 0)";
      const makeAnimation = (
        keyframes: Keyframe[],
        options: KeyframeAnimationOptions
      ) => {
        const animation = element.animate(keyframes, { ...options, fill: "forwards" });
        revealAnimations.add(animation);
        animation.onfinish = () => revealAnimations.delete(animation);
      };

      if (isSequenceImage) {
        makeAnimation(
          [
            { opacity: style.opacity, transform: style.transform, offset: 0 },
            { opacity: "1", transform: style.transform, offset: 0.52 },
            { opacity: "1", transform: "translate3d(0, 0, 0)", offset: 1 },
          ],
          {
            duration: 1080,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          }
        );
        return;
      }

      makeAnimation(
        [{ opacity: style.opacity }, { opacity: "1" }],
        {
          duration: 820,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        }
      );
      makeAnimation(
        [
          {
            transform: style.transform,
            clipPath: style.clipPath,
            filter: style.filter,
          },
          {
            transform: "translate3d(0, 0, 0)",
            clipPath: finalClipPath,
            filter: "blur(0)",
          },
        ],
        {
          duration: 980,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        }
      );
    };

    root.dataset.revealReady = "true";

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          revealElement(element);
          observer.unobserve(element);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -12% 0px" }
    );

    const observeElements = () => {
      document.querySelectorAll<HTMLElement>("[data-scroll-reveal]").forEach((element) => {
        if (revealedElements.has(element)) return;

        observer.observe(element);

        const rect = element.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          revealElement(element);
          observer.unobserve(element);
        }
      });
    };

    observeElements();

    const mutationObserver = new MutationObserver(observeElements);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver?.disconnect();
      revealAnimations.forEach((animation) => animation.cancel());
      revealAnimations.clear();
      delete root.dataset.revealReady;
    };
  }, []);

  return null;
}
