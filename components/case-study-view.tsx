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
const darkBulletItemClass =
  "relative pl-4.5 text-sm leading-relaxed text-zinc-300 before:absolute before:left-0 before:top-[0.72em] before:size-1.25 before:rounded-full before:bg-accent-lime";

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
              <dl className="grid grid-cols-2 gap-5 border-y border-line py-5 lg:border-y-0 lg:border-l lg:py-0 lg:pl-8">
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

            <div className="mt-14 sm:mt-18">
              <SectionLabel number="01" title="The project" />
              <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.65fr)] lg:items-start lg:gap-20">
                <p className="text-lg leading-relaxed tracking-tight text-muted sm:text-xl lg:text-2xl">
                  {caseStudy.lead}
                </p>
                <aside className="border-l-[3px] border-accent bg-surface-cobalt-soft px-5 py-4.5 sm:px-6">
                  <p className="text-xs font-semibold text-accent">
                    Business value
                  </p>
                  <p className="mt-3 text-base font-medium leading-relaxed">
                    {project.contributionSummary}
                  </p>
                </aside>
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

        <CaseStudySection number="02" title="The situation">
          <div className="grid gap-7 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-22">
            <p className="text-xl font-medium tracking-tight leading-relaxed sm:text-2xl">
              {caseStudy.background}
            </p>
            <p className={copyTextClass}>{caseStudy.problem}</p>
          </div>
        </CaseStudySection>

        <section className="bg-surface-cobalt-soft py-21 sm:py-26 lg:py-32">
          <SectionShell>
            <SectionLabel number="03" title="What needed to change" />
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

        <CaseStudySection number="04" title="What I worked on">
          <div className="grid gap-9 lg:grid-cols-[minmax(0,0.9fr)_minmax(20rem,1.1fr)] lg:items-start lg:gap-22">
            <p className="max-w-3xl text-xl font-medium tracking-tight leading-relaxed sm:text-2xl lg:text-3xl">
              My role was {project.role} from {project.dateLabel}. The
              following list identifies my direct responsibilities and
              contributions.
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
              number="05"
              title="How it works"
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
            <div className="mt-13 grid gap-10 lg:grid-cols-2 lg:gap-22">
              <div>
                <h3 className="text-xl font-semibold tracking-tight">
                  In the product
                </h3>
                <ul className="mt-6 grid gap-3.5">
                  {caseStudy.features.map((feature) => (
                    <li key={feature} className={darkBulletItemClass}>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold tracking-tight">
                  Implementation approach
                </h3>
                <ul className="mt-6 grid gap-3.5">
                  {caseStudy.decisions.map((decision) => (
                    <li key={decision} className={darkBulletItemClass}>
                      {decision}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SectionShell>
        </section>

        <CaseStudySection number="06" title="What this makes possible" largeGap>
          <ol className="grid sm:grid-cols-2">
            {caseStudy.outcomes.map((outcome, index) => (
              <li
                key={outcome}
                className="border-t border-line py-6 sm:px-7 sm:py-7 sm:odd:border-r"
              >
                <span className="text-xs font-bold text-accent">
                  0{index + 1}
                </span>
                <p className="mt-3 max-w-xl text-lg font-medium tracking-tight leading-relaxed sm:text-xl">
                  {outcome}
                </p>
              </li>
            ))}
          </ol>
        </CaseStudySection>

        <section className="bg-surface-soft py-18 sm:py-22">
          <SectionShell>
            <SectionLabel number="07" title="Technologies" />
            <ul
              className="mt-8 flex flex-wrap gap-3"
              aria-label={`${project.name} technologies`}
            >
              {project.technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-xl border border-line bg-background px-4 py-3 text-sm font-medium"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </SectionShell>
        </section>

        <section className="bg-foreground py-16 text-white">
          <SectionShell>
            <p className="text-xs font-semibold text-zinc-500">
              Next case study
            </p>
            <SmoothScrollLink
              className="group flex min-h-30 items-center justify-between gap-4 border-b border-white/20 sm:gap-6"
              href={`/work/${nextProject.slug}`}
            >
              <span className="min-w-0 text-2xl font-semibold tracking-[-0.06em] leading-none min-[360px]:text-3xl sm:text-6xl lg:text-7xl">
                {nextProject.name}
              </span>
              <ArrowRightIcon className="size-9 shrink-0 text-accent-lime transition-transform group-hover:translate-x-1 sm:size-11" />
            </SmoothScrollLink>
          </SectionShell>
        </section>

        <section className="border-t border-line bg-background py-18 sm:py-22">
          <SectionShell>
            <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
              <div>
                <h2 className="max-w-4xl text-4xl font-semibold tracking-[-0.055em] leading-none sm:text-5xl">
                  Have something similar in mind? Let&apos;s talk.
                </h2>
                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
                  For projects I deliver, optional monthly support can provide
                  continuity after launch, including agreed checks, issue
                  investigation and small improvements.{" "}
                  <SmoothScrollLink
                    className="font-semibold text-accent underline decoration-accent/35 underline-offset-4 hover:text-accent-dark"
                    href="/#support"
                  >
                    See how ongoing support works
                  </SmoothScrollLink>
                  .
                </p>
              </div>
              <ButtonLink href="/#contact">
                Start a conversation
                <ArrowRightIcon className={iconLinkClass} />
              </ButtonLink>
            </div>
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
        aria-label={`Section ${Number(number)} of 7`}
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
          /07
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
