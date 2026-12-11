// SEO: See docs/seo.md; update it if this file's functionality changes.
"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import type { Project } from "@/lib/projects";

interface ProjectPreviewProps {
  project: Project;
  variant?: "card" | "case-study";
}

export function ProjectPreview({
  project,
  variant = "card",
}: ProjectPreviewProps) {
  if (!project.desktopPreview) {
    return null;
  }

  return (
    <DevicePreview
      project={project}
      desktopPreview={project.desktopPreview}
      variant={variant}
    />
  );
}

function DevicePreview({
  project,
  desktopPreview,
  variant,
}: {
  project: Project;
  desktopPreview: string;
  variant: "card" | "case-study";
}) {
  const screenAspectClass =
    project.desktopPreviewAspect === "16/9"
      ? "aspect-[16/9]"
      : "aspect-[16/10]";

  return (
    <DeviceFrame
      variant={variant}
      screenAspectClass={screenAspectClass}
      mobilePreview={project.mobilePreview}
    >
      <Image
        src={desktopPreview}
        alt={`${project.name} ${
          project.category === "product"
            ? "application"
            : project.category === "data"
              ? "reporting dashboard"
              : "website"
        } screenshot on a laptop`}
        fill
        sizes={
          variant === "case-study"
            ? "(max-width: 767px) calc(100vw - 92px), 960px"
            : "(max-width: 767px) calc(100vw - 92px), (max-width: 1099px) 62vw, 680px"
        }
        className="object-cover object-top"
        preload={variant === "case-study"}
        unoptimized={project.category === "data" && variant === "case-study"}
      />
    </DeviceFrame>
  );
}

function DeviceFrame({
  children,
  mobilePreview,
  screenAspectClass,
  variant,
  "aria-label": ariaLabel,
}: {
  children: ReactNode;
  mobilePreview?: string;
  screenAspectClass: string;
  variant: "card" | "case-study";
  "aria-label"?: string;
}) {
  return (
    <div
      role={ariaLabel ? "figure" : undefined}
      aria-label={ariaLabel}
      className={`relative isolate mx-auto w-full self-center ${
        variant === "case-study"
          ? "max-w-260 py-3"
          : "pb-11 pt-2 sm:pb-13"
      }`}
    >
      <div className="relative mx-auto w-[94%] sm:w-[91%]">
        <div
          className="relative overflow-hidden rounded-[0.8rem] bg-zinc-900 p-1.5 pb-2 shadow-2xl sm:rounded-2xl sm:p-2 sm:pb-2.5"
        >
          <div
            className={`relative overflow-hidden rounded-[0.45rem] bg-zinc-900 sm:rounded-lg ${screenAspectClass}`}
          >
            {children}
          </div>
        </div>
        <div
          className="relative -left-[4%] h-2.5 w-[108%] rounded-b-xl bg-zinc-700 shadow-[0_14px_18px_-12px_rgba(0,0,0,0.65)] sm:h-3.5"
          aria-hidden="true"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-zinc-400" />
          <div className="mx-auto h-1.5 w-[14%] rounded-b-lg bg-zinc-500 sm:h-2" />
        </div>
      </div>

      {mobilePreview && (
        <div
          className={`absolute z-10 origin-bottom transform-gpu transition-transform duration-150 ease-out will-change-transform ${
            variant === "case-study"
              ? "-bottom-1 right-0 w-25 sm:w-36 lg:-right-1 lg:w-42"
              : "bottom-1 right-0 w-22 sm:bottom-2 sm:right-1 sm:w-31 lg:right-0 lg:w-33"
          }`}
          style={{
            transform: "rotate(4deg)",
          }}
          aria-hidden="true"
        >
          <div className="rounded-[1.35rem] bg-foreground p-1.5 pb-1 shadow-2xl sm:rounded-[1.8rem] sm:p-2 sm:pb-1.5">
            <div className="relative aspect-[393/821] overflow-hidden rounded-[0.95rem] bg-[#fff7f3] sm:rounded-[1.2rem]">
              <Image
                src={mobilePreview}
                alt=""
                fill
                sizes={variant === "case-study" ? "168px" : "132px"}
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
