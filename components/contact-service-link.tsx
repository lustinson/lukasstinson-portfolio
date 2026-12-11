// Analytics: If any functionality in this file changes, update docs/analytics.md.
"use client";

import type { ComponentProps } from "react";
import { SmoothScrollLink } from "@/components/smooth-scroll-link";
import {
  contactTopicSelectionEvent,
  type ContactTopic,
} from "@/lib/contact-config";

type ContactServiceLinkProps = Omit<
  ComponentProps<typeof SmoothScrollLink>,
  "href"
> & {
  topic: ContactTopic;
};

export function ContactServiceLink({
  topic,
  onClick,
  ...props
}: ContactServiceLinkProps) {
  return (
    <SmoothScrollLink
      {...props}
      href="#contact"
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        window.dispatchEvent(
          new CustomEvent<ContactTopic>(contactTopicSelectionEvent, {
            detail: topic,
          }),
        );
      }}
    />
  );
}
