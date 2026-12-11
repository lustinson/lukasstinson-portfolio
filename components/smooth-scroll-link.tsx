// Analytics: Update docs/analytics.md if this file's tracking behavior changes.
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import {
  routeScrollCompleteEvent,
  routeScrollPendingAttribute,
} from "@/lib/route-scroll";

const scrollDuration = 800;
const scrollReadyTimeout = 3_000;

type SmoothScrollLinkProps = ComponentProps<typeof Link>;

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

    event.preventDefault();
    const targetPath = `${destination.pathname}${destination.search}`;
    const targetHash = destination.hash;
    const startX = window.scrollX;
    const startY = window.scrollY;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isRouteChange = destination.href !== window.location.href;
    const tracksRouteScroll = isRouteChange && !targetHash;

    if (tracksRouteScroll) {
      document.documentElement.setAttribute(routeScrollPendingAttribute, "");
    }

    if (isRouteChange) {
      router.push(href, { scroll: false });
    }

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
        hashTarget.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
        return;
      }

      if (reduceMotion || (startX === 0 && startY === 0)) {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
        finishRouteScroll();
        return;
      }

      const root = document.documentElement;
      const previousScrollBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      let startedAt: number | null = null;

      const animate = (now: number) => {
        startedAt ??= now;
        const progress = Math.min((now - startedAt) / scrollDuration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        window.scrollTo(
          startX * (1 - easedProgress),
          startY * (1 - easedProgress),
        );

        if (progress < 1) {
          window.setTimeout(() => animate(performance.now()), 16);
          return;
        }

        root.style.scrollBehavior = previousScrollBehavior;
        finishRouteScroll();
      };

      animate(performance.now());
    };

    scrollWhenReady();
  };

  return (
    <Link {...props} href={href} scroll={false} onClick={handleClick} />
  );
}
