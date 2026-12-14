// Analytics: Update docs/analytics.md if this file's tracking behavior changes.
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import {
  routeScrollCompleteEvent,
  routeScrollPendingAttribute,
} from "@/lib/route-scroll";

const scrollDuration = 500;
const scrollReadyTimeout = 3_000;

type SmoothScrollLinkProps = ComponentProps<typeof Link>;

interface ScrollPageToOptions {
  left: number;
  top: number;
  reduceMotion: boolean;
  onComplete?: () => void;
}

function scrollPageTo({
  left,
  top,
  reduceMotion,
  onComplete,
}: ScrollPageToOptions) {
  const startX = window.scrollX;
  const startY = window.scrollY;

  if (
    reduceMotion ||
    (Math.abs(left - startX) < 1 && Math.abs(top - startY) < 1)
  ) {
    window.scrollTo({ top, left, behavior: "auto" });
    onComplete?.();
    return;
  }

  const root = document.documentElement;
  const previousScrollBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  let animationFrame = 0;
  let startedAt: number | null = null;
  const cancelEvents = ["wheel", "touchstart", "pointerdown", "keydown"] as const;

  const cleanup = () => {
    window.cancelAnimationFrame(animationFrame);
    for (const eventName of cancelEvents) {
      window.removeEventListener(eventName, cancel);
    }
    root.style.scrollBehavior = previousScrollBehavior;
  };

  let completed = false;
  const complete = () => {
    if (completed) return;
    completed = true;
    cleanup();
    onComplete?.();
  };

  function cancel() {
    complete();
  }

  const animate = (now: number) => {
    animationFrame = 0;
    startedAt ??= now;
    const progress = Math.min((now - startedAt) / scrollDuration, 1);
    const easedProgress = 1 - Math.pow(1 - progress, 3);

    window.scrollTo({
      top: startY + (top - startY) * easedProgress,
      left: startX + (left - startX) * easedProgress,
      behavior: "auto",
    });

    if (progress < 1) {
      animationFrame = window.requestAnimationFrame(animate);
      return;
    }

    complete();
  };

  for (const eventName of cancelEvents) {
    window.addEventListener(eventName, cancel, { passive: true });
  }
  animationFrame = window.requestAnimationFrame(animate);
}

export function SmoothScrollLink({
  href,
  onClick,
  ...props
}: SmoothScrollLinkProps) {
  const router = useRouter();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      (event.currentTarget.target &&
        event.currentTarget.target.toLowerCase() !== "_self") ||
      event.currentTarget.hasAttribute("download") ||
      typeof href !== "string"
    ) {
      return;
    }

    const destination = new URL(href, window.location.href);
    if (
      destination.origin !== window.location.origin ||
      !["http:", "https:"].includes(destination.protocol)
    ) {
      return;
    }

    const targetPath = `${destination.pathname}${destination.search}`;
    const targetHash = destination.hash;
    const currentPath = `${window.location.pathname}${window.location.search}`;
    const isRouteChange =
      destination.pathname + destination.search !== currentPath;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!isRouteChange) {
      if (!targetHash) return;

      let targetId = targetHash.slice(1);
      try {
        targetId = decodeURIComponent(targetId);
      } catch {
        // Keep the literal fragment when it is not valid percent encoding.
      }

      const hashTarget = targetId ? document.getElementById(targetId) : null;
      if (!hashTarget) return;

      event.preventDefault();
      if (window.location.href !== destination.href) {
        window.history.pushState(
          window.history.state,
          "",
          `${destination.pathname}${destination.search}${destination.hash}`,
        );
      }

      const scrollPadding = Number.parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop,
      );
      scrollPageTo({
        left: window.scrollX,
        top: Math.max(
          hashTarget.getBoundingClientRect().top +
            window.scrollY -
            (Number.isFinite(scrollPadding) ? scrollPadding : 0),
          0,
        ),
        reduceMotion,
      });
      return;
    }

    event.preventDefault();
    const tracksRouteScroll = !targetHash;

    if (tracksRouteScroll) {
      document.documentElement.setAttribute(routeScrollPendingAttribute, "");
    }

    router.push(href, { scroll: false });

    const finishRouteScroll = () => {
      if (!tracksRouteScroll) return;

      document.documentElement.removeAttribute(routeScrollPendingAttribute);
      window.dispatchEvent(new Event(routeScrollCompleteEvent));
    };

    const startedWaitingAt = performance.now();
    const scrollWhenReady = () => {
      if (performance.now() - startedWaitingAt > scrollReadyTimeout) {
        finishRouteScroll();
        return;
      }

      const currentPath = `${window.location.pathname}${window.location.search}`;
      let targetId = targetHash.slice(1);
      try {
        targetId = decodeURIComponent(targetId);
      } catch {
        // Keep the literal fragment when it is not valid percent encoding.
      }
      const hashTarget = targetId ? document.getElementById(targetId) : null;

      if (currentPath !== targetPath || (targetHash && !hashTarget)) {
        window.setTimeout(scrollWhenReady, 10);
        return;
      }

      if (hashTarget) {
        const scrollPadding = Number.parseFloat(
          getComputedStyle(document.documentElement).scrollPaddingTop,
        );
        scrollPageTo({
          left: window.scrollX,
          top: Math.max(
            hashTarget.getBoundingClientRect().top +
              window.scrollY -
              (Number.isFinite(scrollPadding) ? scrollPadding : 0),
            0,
          ),
          reduceMotion,
        });
        return;
      }

      scrollPageTo({
        left: 0,
        top: 0,
        reduceMotion,
        onComplete: finishRouteScroll,
      });
    };

    scrollWhenReady();
  };

  return <Link {...props} href={href} onClick={handleClick} />;
}
