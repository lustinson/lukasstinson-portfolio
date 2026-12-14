// Analytics: Update docs/analytics.md if this file's tracking behavior changes.
import posthog from "posthog-js";

const isPostHogEnabled = process.env.NODE_ENV === "production";

export function capturePostHogEvent(
  event: string,
  properties?: Record<string, unknown>,
): void {
  if (isPostHogEnabled) {
    posthog.capture(event, properties);
  }
}
