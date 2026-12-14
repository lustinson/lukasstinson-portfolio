// Analytics: If any functionality in this file changes, update docs/analytics.md.
import posthog from "posthog-js";

if (process.env.NODE_ENV === "production") {
  // Leave missing tokens unset and leave the client uninitialized rather than passing an empty or placeholder key.
  const rawToken = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
  const token = rawToken?.trim();

  if (token) {
    posthog.init(token, {
      api_host: "/ingest",
      ui_host: process.env.NEXT_PUBLIC_POSTHOG_HOST?.includes("eu.")
        ? "https://eu.posthog.com"
        : "https://us.posthog.com", // The PostHog app for your region
      defaults: "2026-08-30",
      cookieless_mode: "always",
      person_profiles: "never",
      autocapture: true,
      capture_pageview: "history_change",
      capture_pageleave: "if_capture_pageview",
      capture_heatmaps: true,
      disable_session_recording: true,
      respect_dnt: true,
    });
  } else {
    console.error(
      "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN is required by PostHog but is not configured",
    );
  }
}
