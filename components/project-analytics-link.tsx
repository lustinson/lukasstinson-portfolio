// Analytics: Update docs/analytics.md if this file's tracking behavior changes.
"use client";

import type { ComponentPropsWithoutRef } from "react";
import { SmoothScrollLink } from "@/components/smooth-scroll-link";
import { capturePostHogEvent } from "@/lib/posthog-client";

type ProjectAnalyticsEvent =
  | "project_case_study_clicked"
  | "project_preview_clicked"
  | "project_website_clicked";

interface ProjectAnalyticsLinkProps
  extends Omit<ComponentPropsWithoutRef<"a">, "href" | "onClick"> {
  href: string;
  project: string;
  trackingEvent: ProjectAnalyticsEvent;
}

export function ProjectAnalyticsLink({
  href,
  project,
  trackingEvent,
  ...props
}: ProjectAnalyticsLinkProps) {
  const handleClick = () => {
    capturePostHogEvent(
      trackingEvent,
      trackingEvent === "project_preview_clicked"
        ? { project }
        : { project, source: "homepage" },
    );
  };

  if (trackingEvent === "project_website_clicked") {
    return <a {...props} href={href} onClick={handleClick} />;
  }

  return (
    <SmoothScrollLink {...props} href={href} onClick={handleClick} />
  );
}
