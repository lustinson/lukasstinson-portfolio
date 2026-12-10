import Image from "next/image";
import type { Project } from "@/lib/portfolio-data";

interface ProjectPreviewProps {
  project: Project;
  variant?: "card" | "case-study";
}

export function ProjectPreview({
  project,
  variant = "card",
}: ProjectPreviewProps) {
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
    <div
      className={`relative w-full self-center overflow-visible rounded-xl border border-foreground/15 bg-card shadow-2xl transition-transform duration-300 group-hover:rotate-0 group-hover:-translate-y-1 ${
        variant === "case-study"
          ? "mx-auto max-w-260 rotate-0"
          : "my-2.5 -rotate-1"
      }`}
    >
      <div
        className={`flex items-center gap-1.5 border-b border-foreground/10 px-2.5 ${
          variant === "case-study" ? "h-9" : "h-8"
        }`}
        aria-hidden="true"
      >
        <span className="size-1.5 rounded-full bg-zinc-400" />
        <span className="size-1.5 rounded-full bg-zinc-400" />
        <span className="size-1.5 rounded-full bg-zinc-400" />
        <p className="m-0 mx-auto ml-1.5 truncate text-xs text-muted">
          {project.liveUrl?.replace("https://", "")}
        </p>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-b-xl">
        <Image
          src={project.desktopPreview}
          alt={`${project.name} website preview`}
          fill
          sizes={
            variant === "case-study"
              ? "(max-width: 767px) calc(100vw - 72px), 1000px"
              : "(max-width: 767px) calc(100vw - 72px), (max-width: 1099px) 66vw, 760px"
          }
          className="object-cover object-top"
          priority={variant === "case-study"}
        />
      </div>
      {project.mobilePreview && (
        <div
          className={`absolute w-29.5 rounded-2xl border-2 border-[#252a31] bg-[#252a31] px-1.5 pb-2 pt-1.5 shadow-2xl sm:w-38.5 ${
            variant === "case-study"
              ? "-bottom-7 -right-[2%] rotate-3 sm:w-45 lg:-right-[5%] lg:-bottom-8 lg:w-50"
              : "-bottom-9 -right-1 rotate-4 sm:bottom-4 sm:right-[4%]"
          }`}
          aria-hidden="true"
        >
          <div className="mx-auto mb-1.5 h-0.75 w-7 rounded-full bg-zinc-500" />
          <div className="relative aspect-[393/821] overflow-hidden rounded-xl bg-[#fff7f3]">
            <Image
              src={project.mobilePreview}
              alt=""
              fill
              sizes={variant === "case-study" ? "220px" : "190px"}
              className="object-cover object-top"
            />
          </div>
        </div>
      )}
    </div>
  );
}
