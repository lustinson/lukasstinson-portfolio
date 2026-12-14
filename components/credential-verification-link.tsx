// Analytics: Update docs/analytics.md if this file's tracking behavior changes.
"use client";

import Image from "next/image";
import { capturePostHogEvent } from "@/lib/posthog-client";

interface CredentialVerificationLinkProps {
  badgePath: string;
  credential: string;
  name: string;
  verificationUrl: string;
}

export function CredentialVerificationLink({
  badgePath,
  credential,
  name,
  verificationUrl,
}: CredentialVerificationLinkProps) {
  return (
    <div className="relative mx-auto mb-6 grid size-37.5 place-items-center">
      <Image
        src={badgePath}
        alt={`${name} badge`}
        width={160}
        height={160}
        sizes="160px"
        className="h-auto w-37.5 object-contain"
      />
      <a
        className="absolute inset-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        href={verificationUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          capturePostHogEvent("credential_verification_clicked", {
            credential,
            source: "homepage",
          })
        }
      >
        <span className="sr-only">Verify the {name} credential on Credly</span>
      </a>
    </div>
  );
}
