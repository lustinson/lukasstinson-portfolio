"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

const scrollDuration = 800;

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
      typeof href !== "string"
    ) {
      return;
    }

    event.preventDefault();
    const targetPath = new URL(href, window.location.origin).pathname;
    const startX = window.scrollX;
    const startY = window.scrollY;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    router.push(href, { scroll: false });

    const scrollWhenReady = (attempt = 0) => {
      if (attempt > 300) {
        return;
      }

      if (window.location.pathname !== targetPath) {
        window.setTimeout(() => scrollWhenReady(attempt + 1), 10);
        return;
      }

      if (reduceMotion || (startX === 0 && startY === 0)) {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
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
      };

      animate(performance.now());
    };

    scrollWhenReady();
  };

  return (
    <Link {...props} href={href} scroll={false} onClick={handleClick} />
  );
}
