"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { ProjectPreview } from "@/components/project-preview";
import {
  iconLinkClass,
  textLinkClass,
  textLinkStrongClass,
} from "@/components/ui";
import { projectFilters, type Project, type ProjectCategory } from "@/lib/portfolio-data";
import { capturePostHogEvent } from "@/lib/posthog-client";

interface ProjectShowcaseProps {
  projects: Project[];
}

type ProjectFilter = "all" | ProjectCategory;

export function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const visibleProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  const updateFilter = (nextFilter: ProjectFilter) => {
    capturePostHogEvent("project_filter_changed", {
      filter: nextFilter,
      previous_filter: filter,
    });
    setFilter(nextFilter);
  };

  return (
    <>
      <div
        className="mt-11 flex gap-1.5 overflow-x-auto pb-1.25"
        aria-label="Filter selected work"
      >
        {projectFilters.map((projectFilter) => (
          <button
            key={projectFilter.id}
            type="button"
            className="min-h-11 shrink-0 rounded-full border border-line bg-transparent px-4 text-xs font-semibold transition-colors hover:border-foreground aria-pressed:border-foreground aria-pressed:bg-foreground aria-pressed:text-white"
            aria-pressed={filter === projectFilter.id}
            onClick={() => updateFilter(projectFilter.id)}
          >
            {projectFilter.label}
          </button>
        ))}
      </div>

      <div
        className="mt-6 grid min-w-0 gap-7 lg:grid-cols-12 lg:gap-8"
        aria-live="polite"
      >
        {visibleProjects.map((project, index) => (
          <article
            key={project.slug}
            className={`group grid min-w-0 max-w-full overflow-hidden rounded-3xl border border-line bg-card transition duration-200 hover:-translate-y-0.5 hover:border-foreground/30 hover:shadow-2xl ${
              index === 0
                ? "lg:col-span-12 lg:grid-cols-[minmax(19.375rem,0.72fr)_minmax(0,1.28fr)]"
                : index === 1
                  ? "lg:col-span-7"
                  : "lg:col-span-5"
            }`}
          >
            <div
              className={`flex min-w-0 flex-col p-7 sm:p-10 ${
                index === 0 ? "lg:p-13" : "lg:min-h-108"
              }`}
            >
              <div className="flex flex-wrap justify-between gap-x-4.5 gap-y-2 text-xs font-semibold text-muted">
                <span className="text-accent">{project.categoryLabel}</span>
                <span>{project.dateLabel}</span>
              </div>
              <h3
                className={`mt-9 break-words text-4xl font-semibold tracking-[-0.065em] leading-none sm:text-5xl lg:text-6xl ${
                  index === 0 ? "lg:mt-14" : ""
                }`}
              >
                {project.name}
              </h3>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted lg:text-lg">
                {project.summary}
              </p>
              <div className="mt-7 border-t border-line pt-5">
                <span className="text-xs font-semibold text-muted">
                  My contribution
                </span>
                <p className="mt-2 text-sm leading-relaxed">
                  {project.contributionSummary}
                </p>
              </div>
              <ul
                className="mt-6 flex flex-wrap gap-2"
                aria-label={`${project.name} technologies`}
              >
                {project.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-full border border-line px-2.5 py-2 text-xs font-semibold text-muted"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  className={`group/link ${textLinkStrongClass}`}
                  href={`/work/${project.slug}`}
                  onClick={() =>
                    capturePostHogEvent("project_case_study_clicked", {
                      project: project.slug,
                      source: "homepage",
                    })
                  }
                >
                  View case study
                  <ArrowRightIcon
                    className={`${iconLinkClass} group-hover/link:translate-x-1`}
                  />
                </Link>
                {project.liveUrl && (
                  <a
                    className={`group/link ${textLinkClass}`}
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

            <Link
              className={`relative grid min-h-90 min-w-0 overflow-hidden p-7 focus-visible:-outline-offset-4 sm:min-h-115 sm:px-13 sm:py-11 ${
                project.previewTone === "navy"
                  ? "bg-foreground"
                  : project.previewTone === "lime"
                    ? "bg-accent-lime/45"
                    : "bg-accent/10"
              } ${index === 0 ? "lg:min-h-152" : "lg:min-h-90 lg:p-8"}`}
              href={`/work/${project.slug}`}
              aria-label={`View the ${project.name} case study`}
              onClick={() =>
                capturePostHogEvent("project_preview_clicked", {
                  project: project.slug,
                })
              }
            >
              <ProjectPreview project={project} />
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
