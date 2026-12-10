"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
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
  if (project.category === "data") {
    const isCard = variant === "card";

    return (
      <DeviceFrame
        variant={variant}
        screenAspectClass="aspect-[4/3] sm:aspect-[16/9]"
        aria-label="8Twelve Mortgage reporting workspace"
      >
        <div className="flex h-full overflow-hidden bg-[#f8fafc]">
          <div
            className={`hidden shrink-0 flex-col bg-foreground text-white sm:flex ${
              isCard ? "w-24 p-2" : "w-28 p-4"
            }`}
            aria-hidden="true"
          >
            <span className="truncate text-sm font-semibold">8Twelve</span>
            <div
              className={`grid min-w-0 gap-2 overflow-hidden ${
                isCard ? "mt-4" : "mt-7"
              }`}
            >
              <span className="truncate rounded-md bg-white/12 px-1.5 py-1 text-xs font-medium">
                Overview
              </span>
              <span className="truncate px-1.5 py-1 text-xs text-white/60">
                Reports
              </span>
              <span className="truncate px-1.5 py-1 text-xs text-white/60">
                Renewals
              </span>
            </div>
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <div
              className={`flex shrink-0 items-center gap-1.5 border-b border-foreground/10 bg-white ${
                isCard ? "h-8 px-2" : "h-10 px-3"
              }`}
            >
              <span className="hidden size-1.5 rounded-full bg-zinc-300 sm:block" />
              <span className="hidden size-1.5 rounded-full bg-zinc-300 sm:block" />
              <span className="hidden size-1.5 rounded-full bg-zinc-300 sm:block" />
              <span className="min-w-0 truncate text-xs font-medium text-muted sm:ml-2">
                Mortgage operations
              </span>
            </div>
            <div
              className={`grid min-h-0 flex-1 grid-cols-1 bg-[#f4f6fb] sm:grid-cols-2 ${
                isCard
                  ? "gap-2 p-2 sm:grid-cols-[1.25fr_0.75fr]"
                  : "gap-3 p-4"
              }`}
            >
              <div
                className={`grid min-h-0 grid-rows-[auto_minmax(0,1fr)] ${
                  isCard ? "gap-2" : "gap-3"
                }`}
              >
                <div
                  className={`grid grid-cols-1 sm:grid-cols-2 ${
                    isCard ? "gap-2" : "gap-3"
                  }`}
                >
                  <div
                    className={`hidden min-w-0 rounded-lg border border-line bg-white sm:block ${
                      isCard ? "p-2" : "p-2.5"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold">
                        Pipeline
                      </span>
                      <span className="size-2 rounded-full bg-accent-lime" />
                    </div>
                    <div
                      className={`flex items-end gap-1 ${
                        isCard ? "mt-2 h-4" : "mt-3 h-5"
                      }`}
                      aria-hidden="true"
                    >
                      {[30, 55, 40, 72, 62, 90].map((height, index) => (
                        <span
                          key={`${height}-${index}`}
                          className="flex-1 rounded-t-sm bg-accent/70"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                  </div>
                  <div
                    className={`min-w-0 rounded-lg border border-line bg-white ${
                      isCard ? "p-2" : "p-2.5"
                    }`}
                  >
                    <span className="text-xs font-semibold">Reports</span>
                    <div
                      className={`flex items-center ${
                        isCard ? "mt-2 gap-1.5" : "mt-3 gap-2"
                      }`}
                    >
                      <div
                        className={`grid shrink-0 place-items-center rounded-full border-accent border-r-accent-lime ${
                          isCard ? "size-6 border-4" : "size-7 border-[5px]"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="text-xs leading-tight text-muted">
                        Ready for review
                      </span>
                    </div>
                  </div>
                </div>
                <div
                  className={`hidden min-h-0 flex-col overflow-hidden rounded-lg border border-line bg-white sm:flex ${
                    isCard ? "p-2" : "p-3"
                  }`}
                >
                  <span className="text-xs font-semibold">Activity</span>
                  <svg
                    className={`min-h-0 w-full flex-1 ${
                      isCard ? "mt-1" : "mt-2"
                    }`}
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
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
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
              <div
                className={`hidden min-h-0 rounded-lg border border-line bg-white sm:block ${
                  isCard ? "overflow-hidden p-2" : "p-3"
                }`}
              >
                <span className="block truncate text-xs font-semibold">
                  Renewal workflow
                </span>
                <div className={`grid ${isCard ? "mt-2 gap-2" : "mt-3 gap-3"}`}>
                  {["Review", "Notify agent", "Follow up"].map(
                    (label, index) => (
                      <div
                        key={label}
                        className={`grid grid-cols-[auto_minmax(0,1fr)] ${
                          isCard ? "gap-1.5" : "gap-2"
                        }`}
                      >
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
                          <span className="block text-xs font-medium leading-tight">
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
      </DeviceFrame>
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
  const sceneRef = useRef<HTMLDivElement>(null);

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
      role={ariaLabel ? "figure" : undefined}
      aria-label={ariaLabel}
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
            transform:
              "translateY(var(--device-lift, 0px)) rotate(var(--phone-rotate, 4deg))",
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
