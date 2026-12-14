"use client";

import { useEffect } from "react";

const maximumRevealDelay = 90;

export function RevealEnhancer() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    const remaining = new Set(elements);
    let observer: IntersectionObserver | undefined;

    const stop = () => {
      observer?.disconnect();
      observer = undefined;

      for (const element of elements) {
        element.removeAttribute("data-reveal-state");
        element.style.removeProperty("--reveal-delay");
      }
    };

    const start = () => {
      if (
        reducedMotion.matches ||
        !("IntersectionObserver" in window)
      ) {
        return;
      }

      for (const element of remaining) {
        const bounds = element.getBoundingClientRect();
        if (bounds.top < window.innerHeight) continue;

        const configuredDelay = Number(element.dataset.revealDelay);
        const delay = Number.isFinite(configuredDelay)
          ? Math.min(Math.max(configuredDelay * 1000, 0), maximumRevealDelay)
          : 0;

        element.style.setProperty("--reveal-delay", `${delay}ms`);
        element.dataset.revealState = "pending";
      }

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;

            const element = entry.target as HTMLElement;
            observer?.unobserve(element);
            remaining.delete(element);

            if (element.dataset.revealState === "pending") {
              element.dataset.revealState = "revealed";
            } else {
              element.removeAttribute("data-reveal-state");
              element.style.removeProperty("--reveal-delay");
            }
          }
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.02 },
      );

      for (const element of remaining) {
        observer.observe(element);
      }
    };

    const handleMotionPreference = () => {
      stop();
      start();
    };

    start();
    reducedMotion.addEventListener("change", handleMotionPreference);

    return () => {
      reducedMotion.removeEventListener("change", handleMotionPreference);
      stop();
    };
  }, []);

  return null;
}
