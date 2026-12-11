// Analytics: If any functionality in this file changes, update docs/analytics.md.
"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { capturePostHogEvent } from "@/lib/posthog-client";
import {
  routeScrollCompleteEvent,
  routeScrollPendingAttribute,
} from "@/lib/route-scroll";

const progressMilestones = [25, 50, 75, 100] as const;

interface CaseStudyProgressTrackerProps {
  children: ReactNode;
  project: string;
}

export function CaseStudyProgressTracker({
  children,
  project,
}: CaseStudyProgressTrackerProps) {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reachedMilestones = new Set<number>();
    let animationFrame = 0;

    const trackProgress = () => {
      animationFrame = 0;
      if (
        document.documentElement.hasAttribute(routeScrollPendingAttribute)
      ) {
        return;
      }

      const main = mainRef.current;
      if (!main) return;

      const mainTop = main.getBoundingClientRect().top + window.scrollY;
      const mainHeight = main.scrollHeight;
      if (mainHeight <= 0) return;

      const visibleBottom = window.scrollY + window.innerHeight;
      const progress = Math.min(
        100,
        Math.max(0, ((visibleBottom - mainTop) / mainHeight) * 100),
      );

      for (const milestone of progressMilestones) {
        if (progress < milestone || reachedMilestones.has(milestone)) continue;

        reachedMilestones.add(milestone);
        capturePostHogEvent("case_study_progressed", {
          project,
          progress: milestone,
        });
      }
    };

    const scheduleProgressCheck = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(trackProgress);
    };

    scheduleProgressCheck();
    window.addEventListener("scroll", scheduleProgressCheck, { passive: true });
    window.addEventListener("resize", scheduleProgressCheck);
    window.addEventListener(routeScrollCompleteEvent, scheduleProgressCheck);

    return () => {
      window.removeEventListener("scroll", scheduleProgressCheck);
      window.removeEventListener("resize", scheduleProgressCheck);
      window.removeEventListener(routeScrollCompleteEvent, scheduleProgressCheck);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [project]);

  return <main ref={mainRef}>{children}</main>;
}
