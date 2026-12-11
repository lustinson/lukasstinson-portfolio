// Analytics: If any functionality in this file changes, update docs/analytics.md.
// SEO: See docs/seo.md; update it if this file's functionality changes.
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { CaseStudyProgressTracker } from "@/components/case-study-progress-tracker";
import { ProjectPreview } from "@/components/project-preview";
import { SmoothScrollLink } from "@/components/smooth-scroll-link";
import { SiteHeader } from "@/components/site-header";
import {
  ButtonLink,
  iconLinkClass,
  projectPreviewBackgroundClass,
  SectionShell,
  sectionKickerClass,
} from "@/components/ui";
import { getNextProject, type Project } from "@/lib/projects";

interface CaseStudyViewProps {
  project: Project;
}

const copyTextClass = "mt-4.5 text-base leading-relaxed text-muted";
const bulletItemClass =
  "relative pl-4.5 text-sm leading-relaxed text-muted before:absolute before:left-0 before:top-[0.72em] before:size-1.25 before:rounded-full before:bg-accent";

export function CaseStudyView({ project }: CaseStudyViewProps) {
  const { caseStudy } = project;
  const nextProject = getNextProject(project.slug);

  return (
    <>
      <SiteHeader />
      <CaseStudyProgressTracker project={project.slug}>
        <section
          className="border-b border-line bg-background py-10 sm:py-12 lg:py-16"
          aria-labelledby="case-study-title"
        >
          <SectionShell>
            <SmoothScrollLink
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted hover:text-foreground"
              href="/#work"
            >
              <ArrowRightIcon className="size-4 rotate-180" />
              All selected work
            </SmoothScrollLink>
            <div className="mt-10 grid gap-8.5 lg:grid-cols-[minmax(0,1.1fr)_minmax(20.625rem,0.9fr)] lg:items-end lg:gap-20">
              <div>
                <p className={sectionKickerClass}>{project.categoryLabel}</p>
                <h1
                  id="case-study-title"
                  className={`font-semibold tracking-[-0.075em] leading-[0.9] ${
                    project.slug === "dave"
                      ? "text-5xl sm:text-7xl lg:text-8xl"
                      : "text-6xl sm:text-8xl lg:text-9xl"
                  }`}
                >
                  {project.name}
                </h1>
              </div>
              <div>
                <p className="text-lg leading-relaxed tracking-tight text-muted sm:text-xl lg:text-2xl">
                  {caseStudy.lead}
                </p>
                <dl className="mt-7.5 grid grid-cols-2 gap-5 border-t border-line pt-5">
                  {[
                    ["My role", project.role],
                    ["Timeline", project.dateLabel],
                  ].map(([label, value]) => (
                    <div key={label} className="grid gap-1.5">
                      <dt className="text-xs font-semibold text-muted">
                        {label}
                      </dt>
                      <dd className="text-sm font-medium leading-relaxed">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div
              className={`relative mt-14 grid overflow-hidden rounded-3xl border border-foreground/10 p-5 sm:mt-18 sm:px-13 sm:py-14 lg:mt-20 lg:px-21 lg:py-18 ${projectPreviewBackgroundClass}`}
            >
              <ProjectPreview project={project} variant="case-study" />
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl && (
                <ButtonLink
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit live project
                  <ArrowUpRightIcon className={iconLinkClass} />
                </ButtonLink>
              )}
              {project.repositoryUrl && (
                <ButtonLink
                  variant="secondary"
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View repository
                  <ArrowUpRightIcon className={iconLinkClass} />
                </ButtonLink>
              )}
            </div>
          </SectionShell>
        </section>

        <CaseStudySection number="01" title="Background & business problem">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-22">
            <div>
              <h3 className="text-xl font-semibold tracking-tight">
                Project background
              </h3>
              <p className={copyTextClass}>{caseStudy.background}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">
                The problem
              </h3>
              <p className={copyTextClass}>{caseStudy.problem}</p>
            </div>
          </div>
        </CaseStudySection>

        <section className="bg-surface-cobalt-soft py-21 sm:py-26 lg:py-32">
          <SectionShell>
            <SectionLabel number="02" title="Objectives & requirements" />
            <ol className="mt-11 grid">
              {caseStudy.objectives.map((objective, index) => (
                <li
                  key={objective}
                  className="grid grid-cols-[2.625rem_1fr] items-start gap-4.5 border-b border-foreground/15 py-6 sm:grid-cols-[4.375rem_1fr]"
                >
                  <span className="text-xs font-bold text-accent">
                    0{index + 1}
                  </span>
                  <p className="max-w-4xl text-lg font-medium tracking-tight leading-relaxed sm:text-xl lg:text-2xl">
                    {objective}
                  </p>
                </li>
              ))}
            </ol>
          </SectionShell>
        </section>

        <CaseStudySection number="03" title="My role & contributions">
          <div className="grid gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.72fr)] lg:items-start lg:gap-22">
            <p className="max-w-3xl text-2xl font-medium tracking-tight leading-snug lg:text-4xl">
              {project.contributionSummary}
            </p>
            <ul className="grid gap-3.5">
              {caseStudy.contributions.map((contribution) => (
                <li key={contribution} className={bulletItemClass}>
                  {contribution}
                </li>
              ))}
            </ul>
          </div>
        </CaseStudySection>

        <section className="bg-foreground py-21 text-white sm:py-26 lg:py-32">
          <SectionShell>
            <SectionLabel
              number="04"
              title="Architecture & technical implementation"
              dark
            />
            <div className="mt-11 grid border-t border-white/20 lg:grid-cols-4">
              {caseStudy.architecture.map((item, index) => (
                <article
                  key={item.title}
                  className="relative border-b border-white/20 py-7 lg:min-h-80 lg:border-r lg:px-6 lg:py-8 first:lg:border-l"
                >
                  <span className="text-xs font-semibold text-accent-lime">
                    {item.label}
                  </span>
                  <small className="absolute right-0 top-7 text-xs text-zinc-500 lg:right-6 lg:top-8">
                    0{index + 1}
                  </small>
                  <h3 className="mt-7.5 text-2xl font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3.5 max-w-md text-sm leading-relaxed text-zinc-300">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
            {caseStudy.confidentialityNote && (
              <p className="mt-8.5 max-w-3xl rounded-xl border border-accent-lime/35 p-5 text-sm leading-relaxed text-zinc-300">
                {caseStudy.confidentialityNote}
              </p>
            )}
          </SectionShell>
        </section>

        <CaseStudySection
          number="05"
          title="Key features & technical decisions"
          largeGap
        >
          <div className="grid gap-13 lg:grid-cols-2 lg:gap-22">
            <div>
              <h3 className="text-xl font-semibold tracking-tight">
                Key features
              </h3>
              <ul className="mt-6 grid gap-3.5">
                {caseStudy.features.map((feature) => (
                  <li key={feature} className={bulletItemClass}>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">
                Technical decisions
              </h3>
              <ul className="mt-6 grid gap-3.5">
                {caseStudy.decisions.map((decision) => (
                  <li key={decision} className={bulletItemClass}>
                    {decision}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CaseStudySection>

        <section className="bg-foreground py-16 text-white">
          <SectionShell>
            <p className="text-xs font-semibold text-zinc-500">
              Next case study
            </p>
            <SmoothScrollLink
              className="group flex min-h-30 items-center justify-between gap-6 border-b border-white/20"
              href={`/work/${nextProject.slug}`}
            >
              <span className="text-4xl font-semibold tracking-[-0.06em] leading-none sm:text-6xl lg:text-7xl">
                {nextProject.name}
              </span>
              <ArrowRightIcon className="size-11 shrink-0 text-accent-lime transition-transform group-hover:translate-x-1" />
            </SmoothScrollLink>
          </SectionShell>
        </section>
      </CaseStudyProgressTracker>
    </>
  );
}

interface SectionLabelProps {
  number: string;
  title: string;
  dark?: boolean;
}

function SectionLabel({ number, title, dark = false }: SectionLabelProps) {
  return (
    <div
      className={`grid gap-3.5 border-b pb-7.5 lg:grid-cols-[6.875rem_1fr] lg:items-start lg:gap-6 ${
        dark ? "border-white/20" : "border-line"
      }`}
    >
      <span
        aria-label={`Section ${Number(number)} of 5`}
        className={`inline-flex items-baseline gap-1.5 self-start border-l-2 pl-3 font-mono text-xl font-medium tracking-tight ${
          dark
            ? "border-accent-lime text-accent-lime"
            : "border-accent text-accent"
        }`}
      >
        <span aria-hidden="true">{number}</span>
        <span
          aria-hidden="true"
          className={`text-sm ${dark ? "text-zinc-500" : "text-muted"}`}
        >
          /05
        </span>
      </span>
      <h2 className="max-w-4xl text-3xl font-semibold tracking-tight leading-none sm:text-5xl lg:text-6xl">
        {title}
      </h2>
    </div>
  );
}

interface CaseStudySectionProps {
  children: React.ReactNode;
  number: string;
  title: string;
  largeGap?: boolean;
}

function CaseStudySection({
  children,
  number,
  title,
  largeGap = false,
}: CaseStudySectionProps) {
  return (
    <section className="py-21 sm:py-26 lg:py-32">
      <SectionShell>
        <SectionLabel number={number} title={title} />
        <div className={largeGap ? "mt-13" : "mt-10.5"}>
          {children}
        </div>
      </SectionShell>
    </section>
  );
}
