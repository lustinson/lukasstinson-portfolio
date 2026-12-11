// Analytics: Update docs/analytics.md if this file's tracking behavior changes.
// SEO: See docs/seo.md; update it if this file's functionality changes.
"use client";

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BoltIcon,
  CodeIcon,
  DatabaseIcon,
  SparkIcon,
} from "@/components/icons";
import { ProjectPreview } from "@/components/project-preview";
import { SmoothScrollLink } from "@/components/smooth-scroll-link";
import {
  iconLinkClass,
  projectPreviewBackgroundClass,
} from "@/components/ui";
import { capturePostHogEvent } from "@/lib/posthog-client";
import type { Project } from "@/lib/projects";

interface ProjectShowcaseProps {
  projects: Project[];
}

const primaryButtonClass =
  "group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-accent bg-accent px-5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:border-accent-dark hover:bg-accent-dark";

const secondaryButtonClass =
  "group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-foreground/20 bg-card px-5 text-sm font-semibold text-foreground transition duration-200 hover:-translate-y-0.5 hover:border-foreground hover:bg-foreground hover:text-background";

export function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const [featuredProject, ...supportingProjects] = projects;

  if (!featuredProject) {
    return null;
  }

  return (
    <div className="mt-12 grid min-w-0 gap-7 lg:mt-16 lg:gap-8">
      <FeaturedProject project={featuredProject} />
      <div className="grid min-w-0 gap-7 lg:grid-cols-2 lg:gap-8">
        {supportingProjects.map((project) => (
          <SupportingProject key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="group grid min-w-0 overflow-hidden rounded-3xl border border-line bg-card transition duration-300 hover:-translate-y-1 hover:border-foreground/25 hover:shadow-xl lg:grid-cols-[minmax(0,1.18fr)_minmax(24rem,0.82fr)]">
      <ProjectImageLink
        project={project}
        className="min-h-92 sm:min-h-118 lg:min-h-136"
      />

      <div className="flex min-w-0 flex-col p-7 sm:p-10 lg:p-12">
        <ProjectContext project={project} featured />
        <h3 className="mt-7 text-5xl font-semibold tracking-[-0.06em] leading-none sm:text-6xl">
          {project.name}
        </h3>
        <p className="mt-5 text-xl font-medium tracking-tight leading-snug sm:text-2xl">
          {project.headline}
        </p>
        <p className="mt-4 text-base leading-relaxed text-muted">
          {project.summary}
        </p>

        <ProjectHighlights project={project} featured />
        <TechnologyList project={project} />

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-auto lg:pt-9">
          <SmoothScrollLink
            className={primaryButtonClass}
            href={`/work/${project.slug}`}
            onClick={() =>
              capturePostHogEvent("project_case_study_clicked", {
                project: project.slug,
                source: "homepage",
              })
            }
          >
            View Case Study
            <ArrowRightIcon
              className={`${iconLinkClass} group-hover:translate-x-1`}
            />
          </SmoothScrollLink>
          {project.liveUrl && (
            <a
              className={secondaryButtonClass}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                capturePostHogEvent("project_website_clicked", {
                  project: project.slug,
                  source: "homepage",
                })
              }
            >
              Visit Live Website
              <ArrowUpRightIcon className={iconLinkClass} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function SupportingProject({ project }: { project: Project }) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-line bg-card transition duration-300 hover:-translate-y-1 hover:border-foreground/25 hover:shadow-xl">
      <ProjectImageLink project={project} className="h-78 sm:h-94" />
      <div className="flex flex-1 flex-col p-7 sm:p-9">
        <ProjectContext project={project} />
        <h3 className="mt-7 text-4xl font-semibold tracking-[-0.055em] leading-none sm:text-5xl">
          {project.name}
        </h3>
        <p className="mt-4 text-xl font-medium tracking-tight leading-snug sm:text-2xl">
          {project.headline}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          {project.summary}
        </p>

        <ProjectHighlights project={project} />
        <TechnologyList project={project} />

        <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-auto sm:pt-8">
          <SmoothScrollLink
            className={primaryButtonClass}
            href={`/work/${project.slug}`}
            onClick={() =>
              capturePostHogEvent("project_case_study_clicked", {
                project: project.slug,
                source: "homepage",
              })
            }
          >
            View Case Study
            <ArrowRightIcon
              className={`${iconLinkClass} group-hover:translate-x-1`}
            />
          </SmoothScrollLink>
          {project.liveUrl && (
            <a
              className="inline-flex min-h-11 items-center gap-2 px-1 text-sm font-semibold text-muted transition-colors hover:text-foreground"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                capturePostHogEvent("project_website_clicked", {
                  project: project.slug,
                  source: "homepage",
                })
              }
            >
              Visit website
              <ArrowUpRightIcon className={iconLinkClass} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectContext({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  const Icon =
    project.category === "commerce"
      ? CodeIcon
      : project.category === "product"
      ? SparkIcon
      : project.category === "data"
        ? DatabaseIcon
        : BoltIcon;

  return (
    <div className="flex items-center gap-2.5 text-sm font-semibold text-accent">
      <span
        className="grid size-8 place-items-center rounded-lg bg-accent/10"
      >
        <Icon className="size-4.5" />
      </span>
      <span>{project.categoryLabel}</span>
      {featured && (
        <span className="ml-auto text-xs font-medium text-muted">
          Featured project
        </span>
      )}
    </div>
  );
}

function ProjectImageLink({
  project,
  className,
}: {
  project: Project;
  className: string;
}) {
  return (
    <SmoothScrollLink
      className={`relative grid min-w-0 overflow-hidden p-7 focus-visible:-outline-offset-4 sm:px-11 sm:py-9 ${
        projectPreviewBackgroundClass
      } ${className}`}
      href={`/work/${project.slug}`}
      aria-label={`View the ${project.name} case study`}
      onClick={() =>
        capturePostHogEvent("project_preview_clicked", {
          project: project.slug,
        })
      }
    >
      <ProjectPreview project={project} />
    </SmoothScrollLink>
  );
}

function ProjectHighlights({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <ul
      className={`mt-6 grid gap-4 border-y border-line py-5 ${
        featured ? "sm:grid-cols-3 sm:gap-5" : ""
      }`}
      aria-label={`${project.name} business benefits`}
    >
      {project.highlights.map((highlight, index) => (
        <li key={highlight.title} className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-accent">
              0{index + 1}
            </span>
            <strong className="text-sm font-semibold">
              {highlight.title}
            </strong>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            {highlight.description}
          </p>
        </li>
      ))}
    </ul>
  );
}

function TechnologyList({ project }: { project: Project }) {
  return (
    <div className="mt-5">
      <span className="text-xs font-semibold text-muted">Technology</span>
      <ul
        className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted"
        aria-label={`${project.name} technologies`}
      >
        {project.technologies.map((technology, index) => (
          <li key={technology} className="flex items-center gap-2.5">
            {index > 0 && (
              <span className="size-0.75 rounded-full bg-foreground/30" />
            )}
            <span>{technology}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
