"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Project } from "@/lib/projects";

interface ProjectPreviewProps {
  project: Project;
  variant?: "card" | "case-study";
}

export function ProjectPreview({
  project,
  variant = "card",
}: ProjectPreviewProps) {
  if (project.category === "data" && variant === "card") {
    return (
      <figure
        className="m-0 aspect-[4/3] w-full self-center sm:aspect-[16/9]"
        aria-label="8Twelve Mortgage reporting workspace"
      >
        <div className="flex h-full overflow-hidden rounded-xl border border-white/20 bg-[#f8fafc] shadow-2xl transition-transform duration-300 group-hover:-translate-y-1">
          <div
            className="hidden w-24 shrink-0 flex-col bg-foreground p-4 text-white sm:flex"
            aria-hidden="true"
          >
            <span className="text-sm font-semibold">8Twelve</span>
            <div className="mt-7 grid gap-2">
              <span className="rounded-md bg-white/12 px-2 py-1.5 text-xs font-medium">
                Overview
              </span>
              <span className="px-2 py-1.5 text-xs text-white/60">
                Reports
              </span>
              <span className="px-2 py-1.5 text-xs text-white/60">
                Renewals
              </span>
            </div>
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex h-10 shrink-0 items-center gap-1.5 border-b border-foreground/10 bg-white px-3">
              <span className="size-1.5 rounded-full bg-zinc-300" />
              <span className="size-1.5 rounded-full bg-zinc-300" />
              <span className="size-1.5 rounded-full bg-zinc-300" />
              <span className="ml-2 text-xs font-medium text-muted">
                Mortgage operations
              </span>
            </div>
            <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 bg-[#f4f6fb] p-3 sm:grid-cols-[1.35fr_0.65fr] sm:gap-3 sm:p-4">
              <div className="grid min-h-0 grid-rows-[auto_1fr] gap-2.5 sm:gap-3">
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  <div className="rounded-lg border border-line bg-white p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold">
                        Pipeline
                      </span>
                      <span className="size-2 rounded-full bg-accent-lime" />
                    </div>
                    <div className="mt-3 flex h-5 items-end gap-1" aria-hidden="true">
                      {[30, 55, 40, 72, 62, 90].map((height, index) => (
                        <span
                          key={`${height}-${index}`}
                          className="flex-1 rounded-t-sm bg-accent/70"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="rounded-lg border border-line bg-white p-2.5">
                    <span className="text-xs font-semibold">Reports</span>
                    <div className="mt-3 flex items-center gap-2">
                      <div
                        className="grid size-7 place-items-center rounded-full border-[5px] border-accent border-r-accent-lime"
                        aria-hidden="true"
                      />
                      <span className="text-xs leading-tight text-muted">
                        Ready for review
                      </span>
                    </div>
                  </div>
                </div>
                <div className="min-h-0 rounded-lg border border-line bg-white p-2.5 sm:p-3">
                  <span className="text-xs font-semibold">Activity</span>
                  <svg
                    className="mt-2 h-[calc(100%-1.75rem)] min-h-12 w-full"
                    viewBox="0 0 260 90"
                    fill="none"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0 72H260M0 42H260M0 12H260"
                      stroke="currentColor"
                      className="text-foreground/8"
                    />
                    <path
                      d="M0 72C24 68 30 52 54 55C78 58 86 28 110 34C134 40 142 18 166 25C190 32 198 48 220 30C236 17 244 20 260 10"
                      stroke="currentColor"
                      strokeWidth="4"
                      className="text-accent"
                    />
                    <path
                      d="M0 72C24 68 30 52 54 55C78 58 86 28 110 34C134 40 142 18 166 25C190 32 198 48 220 30C236 17 244 20 260 10V90H0Z"
                      fill="currentColor"
                      className="text-accent/8"
                    />
                  </svg>
                </div>
              </div>
              <div className="hidden min-h-0 rounded-lg border border-line bg-white p-2.5 sm:block sm:p-3">
                <span className="text-xs font-semibold">Renewal workflow</span>
                <div className="mt-3 grid gap-3">
                  {["Review", "Notify agent", "Follow up"].map(
                    (label, index) => (
                      <div key={label} className="grid grid-cols-[auto_1fr] gap-2">
                        <span
                          className={`mt-0.5 grid size-4 place-items-center rounded-full text-xs font-bold ${
                            index === 2
                              ? "bg-accent-lime text-foreground"
                              : "bg-accent/10 text-accent"
                          }`}
                          aria-hidden="true"
                        >
                          {index + 1}
                        </span>
                        <div>
                          <span className="block text-xs font-medium">
                            {label}
                          </span>
                          <span className="mt-1 block h-1 w-full rounded-full bg-zinc-100">
                            <span
                              className="block h-full rounded-full bg-accent/50"
                              style={{ width: `${76 - index * 18}%` }}
                            />
                          </span>
                        </div>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </figure>
    );
  }

  if (project.category === "data") {
    return (
      <div
        className={`w-full self-center overflow-hidden rounded-2xl border border-white/20 bg-[#182133] text-white shadow-2xl ${
          variant === "case-study" ? "mx-auto max-w-260" : ""
        }`}
        aria-label="AWS data pipeline overview"
      >
        <div className="flex h-9 items-center gap-1.5 border-b border-white/10 px-3">
          <span className="size-1.5 rounded-full bg-zinc-400" />
          <span className="size-1.5 rounded-full bg-zinc-400" />
          <span className="size-1.5 rounded-full bg-zinc-400" />
          <p className="mx-auto ml-2 text-xs text-zinc-400">
            reporting-system / architecture
          </p>
        </div>
        <div
          className={`grid gap-2 p-6 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch lg:gap-2 lg:p-8 ${
            variant === "case-study" ? "sm:p-11" : ""
          }`}
        >
          <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 rounded-xl border border-white/15 bg-white/5 p-3.5 lg:grid-cols-1 lg:content-start">
            <span className="row-span-2 text-xs font-bold text-accent-lime lg:row-auto">
              01
            </span>
            <strong className="text-sm">Source systems</strong>
            <small className="text-xs text-zinc-400">
              CRM & operational data
            </small>
          </div>
          <div className="ml-5 h-3 w-px bg-accent-lime/55 lg:mx-0 lg:my-auto lg:h-px lg:w-4" />
          <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 rounded-xl border border-white/15 bg-white/5 p-3.5 lg:grid-cols-1 lg:content-start">
            <span className="row-span-2 text-xs font-bold text-accent-lime lg:row-auto">
              02
            </span>
            <strong className="text-sm">AWS Glue + Lambda</strong>
            <small className="text-xs text-zinc-400">
              Transform & automate
            </small>
          </div>
          <div className="ml-5 h-3 w-px bg-accent-lime/55 lg:mx-0 lg:my-auto lg:h-px lg:w-4" />
          <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 rounded-xl border border-white/15 bg-white/5 p-3.5 lg:grid-cols-1 lg:content-start">
            <span className="row-span-2 text-xs font-bold text-accent-lime lg:row-auto">
              03
            </span>
            <strong className="text-sm">QuickSight</strong>
            <small className="text-xs text-zinc-400">
              Reporting & insight
            </small>
          </div>
        </div>
      </div>
    );
  }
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
  const sceneRef = useRef<HTMLDivElement>(null);
  const screenAspectClass =
    project.desktopPreviewAspect === "16/9"
      ? "aspect-[16/9]"
      : "aspect-[16/10]";

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame: number | null = null;

    const updateTilt = () => {
      frame = null;

      if (reducedMotion.matches) {
        scene.style.setProperty("--laptop-rotate-x", "-1deg");
        scene.style.setProperty("--laptop-rotate-y", "0deg");
        scene.style.setProperty("--device-lift", "0px");
        scene.style.setProperty("--phone-rotate", "4deg");
        return;
      }

      const rect = scene.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) {
        return;
      }

      const travel = window.innerHeight / 2 + rect.height / 2;
      const progress = Math.max(
        -1,
        Math.min(
          1,
          (rect.top + rect.height / 2 - window.innerHeight / 2) / travel,
        ),
      );

      scene.style.setProperty("--laptop-rotate-x", `${progress * 3}deg`);
      scene.style.setProperty("--laptop-rotate-y", `${progress * -2}deg`);
      scene.style.setProperty(
        "--device-lift",
        `${Math.max(0, 1 - Math.abs(progress)) * -4}px`,
      );
      scene.style.setProperty(
        "--phone-rotate",
        `${4 + progress * -2.5}deg`,
      );
    };

    const queueTilt = () => {
      if (frame === null) {
        frame = window.requestAnimationFrame(updateTilt);
      }
    };

    updateTilt();
    window.addEventListener("scroll", queueTilt, { passive: true });
    window.addEventListener("resize", queueTilt);
    reducedMotion.addEventListener("change", queueTilt);

    return () => {
      window.removeEventListener("scroll", queueTilt);
      window.removeEventListener("resize", queueTilt);
      reducedMotion.removeEventListener("change", queueTilt);
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <div
      ref={sceneRef}
      className={`relative isolate mx-auto w-full self-center [perspective:1200px] ${
        variant === "case-study"
          ? "max-w-260 pb-12 pt-3 sm:pb-16"
          : "pb-11 pt-2 sm:pb-13"
      }`}
    >
      <div
        className="relative mx-auto w-[94%] origin-[50%_90%] transform-gpu transition-transform duration-150 ease-out will-change-transform sm:w-[91%]"
        style={{
          transform:
            "translateY(var(--device-lift, 0px)) rotateX(var(--laptop-rotate-x, -1deg)) rotateY(var(--laptop-rotate-y, 0deg))",
        }}
      >
        <div
          className="relative overflow-hidden rounded-[0.8rem] bg-zinc-900 p-1.5 pb-2 shadow-2xl sm:rounded-2xl sm:p-2 sm:pb-2.5"
        >
          <div
            className={`relative overflow-hidden rounded-[0.45rem] bg-white sm:rounded-lg ${screenAspectClass}`}
          >
            <Image
              src={desktopPreview}
              alt={`${project.name} ${
                project.category === "product" ? "application" : "website"
              } screenshot on a laptop`}
              fill
              sizes={
                variant === "case-study"
                  ? "(max-width: 767px) calc(100vw - 92px), 960px"
                  : "(max-width: 767px) calc(100vw - 92px), (max-width: 1099px) 62vw, 680px"
              }
              className="object-cover object-top"
              preload={variant === "case-study"}
            />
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

      {project.mobilePreview && (
        <div
          className={`absolute z-10 origin-bottom transform-gpu transition-transform duration-150 ease-out will-change-transform ${
            variant === "case-study"
              ? "-bottom-1 right-0 w-25 sm:w-36 lg:-right-1 lg:w-42"
              : "bottom-1 right-0 w-22 sm:bottom-2 sm:right-1 sm:w-31 lg:right-0 lg:w-33"
          }`}
          style={{
            transform:
              "translateY(var(--device-lift, 0px)) rotate(var(--phone-rotate, 4deg))",
          }}
          aria-hidden="true"
        >
          <div className="rounded-[1.35rem] bg-foreground p-1.5 pb-1 shadow-2xl sm:rounded-[1.8rem] sm:p-2 sm:pb-1.5">
            <div className="relative aspect-[393/821] overflow-hidden rounded-[0.95rem] bg-[#fff7f3] sm:rounded-[1.2rem]">
              <Image
                src={project.mobilePreview}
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
