// Analytics: Update docs/analytics.md if this file's tracking behavior changes.
// SEO: See docs/seo.md; update it if this file's functionality changes.
import Image from "next/image";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BoltIcon,
  CodeIcon,
  DatabaseIcon,
  MailIcon,
  SparkIcon,
} from "@/components/icons";
import { ContactForm } from "@/components/contact-form";
import { ContactServiceLink } from "@/components/contact-service-link";
import { CredentialVerificationLink } from "@/components/credential-verification-link";
import { ProjectShowcase } from "@/components/project-showcase";
import { Reveal } from "@/components/reveal";
import { RevealEnhancer } from "@/components/reveal-enhancer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SmoothScrollLink } from "@/components/smooth-scroll-link";
import {
  ButtonLink,
  iconLinkClass,
  SectionShell,
  sectionKickerClass,
  sectionShellClass,
  textLinkStrongClass,
} from "@/components/ui";
import {
  certification,
  education,
  earlierExperience,
  featuredExperience,
  ongoingSupport,
  services,
  skillGroups,
  type ExperienceItem,
} from "@/lib/portfolio-data";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { victoriaConsulting } from "@/lib/victoria-consulting";

const serviceIcons = {
  automation: BoltIcon,
  applications: CodeIcon,
  data: DatabaseIcon,
  ai: SparkIcon,
} as const;

const capabilities = services.map(({ id, title }) => ({
  label: title,
  icon: serviceIcons[id],
}));

const formatExperienceDate = (date: string) =>
  new Date(`${date}-01T12:00:00`).toLocaleDateString("en-CA", {
    month: "short",
    year: "numeric",
  });

const sectionTitleClass =
  "max-w-4xl text-4xl font-semibold tracking-[-0.05em] leading-none sm:text-5xl lg:text-6xl";

const experienceTypeLabel = {
  employment: "Employment",
  contributor: "Part-time contributor",
  consulting: "Ongoing consulting",
} satisfies Record<ExperienceItem["type"], string>;

function ContactFallbacks({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <a
        className="flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-zinc-300 transition-colors hover:text-white"
        href={`mailto:${site.email}`}
      >
        <MailIcon className="size-4.5" />
        Prefer email? {site.email}
      </a>
      <a
        className="group mt-1 flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-zinc-300 hover:text-white"
        href={site.linkedIn}
        target="_blank"
        rel="noopener noreferrer"
      >
        Connect on LinkedIn
        <ArrowUpRightIcon className={iconLinkClass} />
      </a>
    </div>
  );
}

function ExperienceDate({ item }: { item: ExperienceItem }) {
  return (
    <div className="text-xs font-semibold text-muted">
      <time dateTime={item.startDate}>
        {formatExperienceDate(item.startDate)}
      </time>
      <span aria-hidden="true"> / </span>
      {item.endDate ? (
        <time dateTime={item.endDate}>{formatExperienceDate(item.endDate)}</time>
      ) : (
        <span>{item.endDateLabel ?? "Present"}</span>
      )}
    </div>
  );
}

function FeaturedExperience({
  item,
  index,
}: {
  item: ExperienceItem;
  index: number;
}) {
  return (
    <Reveal delay={index * 0.055}>
      <article className="relative pb-11 pl-8">
        <span
          className={`absolute left-0 top-2 size-3 rounded-full border-[3px] border-background ${
            item.type === "employment"
              ? "bg-accent ring-1 ring-accent"
              : "bg-accent-lime ring-1 ring-accent-lime/60"
          }`}
          aria-hidden="true"
        />
        <ExperienceDate item={item} />
        <div className="mt-4.5">
          <p className="mb-2 text-xs font-semibold text-accent">
            {experienceTypeLabel[item.type]}
          </p>
          <h4 className="text-2xl font-semibold tracking-tight leading-snug sm:text-3xl lg:text-4xl">
            {item.title}
          </h4>
          <strong className="mt-2 block text-sm font-semibold">
            {item.organization}
          </strong>
          {item.location && (
            <span className="mt-2 block text-sm text-muted">
              {item.location}
            </span>
          )}
        </div>
        <ul className="mt-5 grid gap-2.5 text-sm leading-relaxed text-muted">
          {item.description.map((description) => (
            <li
              key={description}
              className="relative pl-4 before:absolute before:left-0 before:top-[0.72em] before:size-1 before:rounded-full before:bg-accent"
            >
              {description}
            </li>
          ))}
        </ul>
        {item.highlight && (
          <p className="mt-5 border-l-[3px] border-accent-lime bg-accent-lime/15 px-5 py-4.5 text-sm font-medium leading-relaxed">
            {item.highlight}
          </p>
        )}
      </article>
    </Reveal>
  );
}

export default function PortfolioHome() {
  return (
    <>
      <RevealEnhancer />
      <SiteHeader />
      <main>
        <section
          id="top"
          className={`${sectionShellClass} py-14 sm:py-18 lg:relative lg:py-12`}
          aria-labelledby="hero-title"
        >
          <div className="flow-root lg:pr-80">
            <p className="mb-8 text-sm font-semibold text-muted">
              <span className="box-decoration-clone px-1 uppercase [background:linear-gradient(transparent_8%,var(--accent-lime)_8%,var(--accent-lime)_92%,transparent_92%)] [-webkit-box-decoration-break:clone]">
                Automation • Software • Consulting / Victoria, BC
              </span>
            </p>
            <h1
              id="hero-title"
              className="max-w-3xl text-5xl font-bold tracking-[-0.065em] leading-[0.95] sm:text-6xl lg:text-7xl"
            >
              Practical technology help for{" "}
              <span className="text-accent">
                Victoria small businesses.
              </span>
            </h1>
            <div className="mt-7 flow-root sm:flex sm:items-center sm:gap-4 lg:block">
              <figure className="group relative float-right ml-4 w-28 shrink-0 pb-2.5 pr-2.5 pt-2.5 sm:order-2 sm:float-none sm:ml-0 sm:w-48 sm:pb-3 sm:pr-3 sm:pt-3 lg:absolute lg:right-0 lg:top-12 lg:w-72 lg:pb-10">
                <div
                  className="absolute right-0 top-0 h-[calc(100%-0.625rem)] w-[calc(100%-1rem)] rounded-2xl border border-accent/30 bg-accent-lime lg:h-[calc(100%-1.625rem)] lg:w-[calc(100%-1.75rem)] lg:rounded-3xl"
                  aria-hidden="true"
                />
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-foreground/10 bg-[#c9d7e8] lg:rounded-3xl">
                  <Image
                    src={site.portrait.path}
                    alt={site.portrait.alt}
                    width={site.portrait.width}
                    height={site.portrait.height}
                    sizes="(max-width: 639px) 112px, (max-width: 1023px) 192px, 288px"
                    className="h-full w-full scale-[1.20] object-cover object-[50%_48%] transition-transform duration-700 ease-out group-hover:scale-[1.105]"
                    preload
                  />
                </div>
              </figure>
              <p className="min-w-0 flex-1 text-base leading-relaxed tracking-tight text-muted sm:text-xl lg:max-w-3xl">
                I&apos;m Lukas Stinson, an independent software and technology
                consultant based in Victoria, BC. I help small businesses
                connect their tools, automate repetitive work, improve their
                systems and build software that makes day-to-day operations
                easier.
              </p>
            </div>
            <div className="clear-both mt-6 grid grid-cols-2 gap-3 sm:flex sm:gap-3">
              <ButtonLink
                className="min-w-0 !gap-2 !px-2 !text-xs sm:w-auto sm:!gap-3.5 sm:!px-6 sm:!text-base"
                href="#work"
              >
                Explore my work
                <ArrowRightIcon className={iconLinkClass} />
              </ButtonLink>
              <ButtonLink
                className="min-w-0 !px-2 !text-xs sm:w-auto sm:!px-6 sm:!text-base"
                variant="secondary"
                href="#contact"
              >
                Get in touch
              </ButtonLink>
            </div>
          </div>
        </section>

        <section
          className={`${sectionShellClass} mb-14 mt-4 grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-card sm:grid-cols-4`}
          aria-label="Capabilities"
        >
          {capabilities.map(({ label, icon: Icon }, index) => (
            <div
              key={label}
              className={`flex min-h-14 items-center gap-3 px-4 py-3 text-sm font-semibold tracking-tight ${
                index % 2 === 0 ? "border-r border-line" : ""
              } ${index < 2 ? "border-b border-line sm:border-b-0" : ""} sm:justify-center sm:border-r sm:last:border-r-0`}
            >
              <Icon className="size-5 shrink-0 text-accent" />
              <span>{label}</span>
            </div>
          ))}
        </section>

        <section
          id="work"
          className="bg-surface-soft py-22 lg:py-28"
          aria-labelledby="work-title"
        >
          <SectionShell>
            <div className="lg:grid lg:grid-cols-[minmax(0,1.3fr)_minmax(18.75rem,0.7fr)] lg:items-end lg:gap-18">
              <div>
                <p className={sectionKickerClass}>SELECTED WORK</p>
                <h2 id="work-title" className={sectionTitleClass}>
                  A few things I&apos;ve built.
                </h2>
              </div>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted lg:mb-1 lg:mt-0 lg:text-lg">
                A few examples of how I&apos;ve used software, automation and
                data to simplify operations, connect systems and reduce manual
                work for growing businesses.
              </p>
            </div>
            <ProjectShowcase projects={projects} />
          </SectionShell>
        </section>

        <section
          id="services"
          className="bg-card py-22 lg:py-28"
          aria-labelledby="services-title"
        >
          <SectionShell>
            <Reveal>
              <div className="max-w-5xl">
                <p className={sectionKickerClass}>HOW I CAN HELP</p>
                <h2 id="services-title" className={sectionTitleClass}>
                  What I can take off your plate.
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                  I work with Victoria small businesses and independent
                  operators. We start with what is slowing the business down,
                  then build the simplest dependable system that solves it.
                </p>
                <SmoothScrollLink
                  className={`group mt-3 ${textLinkStrongClass}`}
                  href={victoriaConsulting.path}
                >
                  Software and technology consulting in Victoria
                  <ArrowRightIcon className={iconLinkClass} />
                </SmoothScrollLink>
              </div>
            </Reveal>

            <div className="mt-13 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service, index) => {
                const Icon = serviceIcons[service.id];
                return (
                  <Reveal key={service.id} delay={index * 0.07}>
                    <article className="flex min-h-96 h-full flex-col rounded-2xl border border-line bg-background p-7 transition duration-200 hover:-translate-y-1 hover:border-accent/45 lg:p-6">
                      <div className="flow-root">
                        <Icon className="float-right ml-4 size-8 text-accent" />
                        <h3 className="max-w-xs text-2xl font-semibold leading-snug tracking-tight lg:text-3xl">
                          {service.title}
                        </h3>
                      </div>
                      <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                        {service.description}
                      </p>
                      <details className="mt-5">
                        <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold">
                          How I approach it
                        </summary>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {service.detail}
                        </p>
                      </details>
                      <ContactServiceLink
                        className={`group mt-auto pt-6 ${textLinkStrongClass}`}
                        topic={service.id}
                      >
                        Discuss this service
                        <ArrowUpRightIcon className={iconLinkClass} />
                      </ContactServiceLink>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </SectionShell>
        </section>

        <section
          id="support"
          className="bg-background py-22 lg:py-28"
          aria-labelledby="support-title"
        >
          <SectionShell>
            <Reveal className="grid gap-14 lg:grid-cols-[minmax(0,0.82fr)_minmax(28rem,1.18fr)] lg:gap-24">
              <div>
                <h2 id="support-title" className={sectionTitleClass}>
                  {ongoingSupport.heading}
                </h2>
                <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
                  {ongoingSupport.description}
                </p>
                <ContactServiceLink
                  className="group mt-7"
                  topic={ongoingSupport.id}
                  aria-label={ongoingSupport.cta}
                >
                  <span className={textLinkStrongClass}>
                    {ongoingSupport.cta}
                    <ArrowUpRightIcon className={iconLinkClass} />
                  </span>
                </ContactServiceLink>
              </div>

              <ol className="border-t border-line">
                {ongoingSupport.inclusions.map((inclusion, index) => (
                  <li
                    key={inclusion.title}
                    className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-b border-line py-6 sm:grid-cols-[3.5rem_minmax(0,0.65fr)_minmax(0,1fr)] sm:gap-6"
                  >
                    <span className="font-mono text-sm font-semibold text-accent">
                      0{index + 1}
                    </span>
                    <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                      {inclusion.title}
                    </h3>
                    <p className="col-start-2 text-sm leading-relaxed text-muted sm:col-start-3 sm:text-base">
                      {inclusion.description}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal
              className="mt-13 grid gap-5 border-t border-foreground/20 pt-7 sm:grid-cols-2 lg:ml-[calc(41%+1.5rem)] lg:mt-10 lg:gap-10"
              delay={0.1}
            >
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                {ongoingSupport.scope}
              </p>
              <p className="border-l-[3px] border-accent-lime pl-5 text-sm leading-relaxed text-muted sm:text-base">
                {ongoingSupport.exclusions}
              </p>
            </Reveal>
          </SectionShell>
        </section>

        <section
          id="about"
          className="bg-foreground py-22 text-white lg:py-28"
          aria-labelledby="approach-title"
        >
          <SectionShell>
            <Reveal className="grid gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(18.75rem,0.85fr)] lg:gap-x-20">
              <div className="lg:col-span-2">
                <p className={`${sectionKickerClass} text-accent-lime`}>
                  MY APPROACH
                </p>
                <h2
                  id="approach-title"
                  className="max-w-5xl text-5xl font-semibold tracking-[-0.06em] leading-none sm:text-6xl lg:text-7xl"
                >
                  My goal is simple: give business owners fewer things to
                  manage.
                </h2>
              </div>
              <div className="max-w-3xl self-start text-lg leading-relaxed tracking-tight text-zinc-300 sm:text-xl">
                <p>
                  That starts with understanding the business workflow, not
                  choosing software first.
                </p>
                <p className="mt-6">
                  I build around how people already work, avoid tools that add
                  more overhead than they remove, and leave the business with a
                  maintainable system I can help keep running.
                </p>
              </div>
              <div
                className="border-t border-white/20"
                aria-label="How I work"
              >
                {[
                  [
                    "01",
                    "Start with the business workflow",
                    "Find the handoffs, repeated steps and decisions that actually slow the day down.",
                  ],
                  [
                    "02",
                    "Build around the people doing the work",
                    "Make the important path fit the way the business already operates.",
                  ],
                  [
                    "03",
                    "Avoid unnecessary software",
                    "Use the smallest dependable combination of tools and custom work that solves the problem.",
                  ],
                  [
                    "04",
                    "Keep the system running",
                    "Build it to be maintained and take responsibility for the technical handoff and operation.",
                  ],
                ].map(([number, title, description]) => (
                  <div
                    key={number}
                    className="grid gap-2 border-b border-white/20 py-6 lg:grid-cols-[2.375rem_0.85fr_1fr] lg:items-start lg:gap-4"
                  >
                    <span className="text-xs font-semibold text-accent-lime">
                      {number}
                    </span>
                    <strong className="text-lg font-semibold">{title}</strong>
                    <p className="m-0 text-sm leading-relaxed text-zinc-400">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </SectionShell>
        </section>

        <section
          id="experience"
          className="bg-background py-22 lg:py-28"
          aria-labelledby="experience-title"
        >
          <SectionShell>
            <div className="lg:grid lg:grid-cols-[minmax(0,1.3fr)_minmax(18.75rem,0.7fr)] lg:items-end lg:gap-18">
              <div>
                <p className={sectionKickerClass}>
                  EXPERIENCE & QUALIFICATIONS
                </p>
                <h2 id="experience-title" className={sectionTitleClass}>
                  Where I&apos;ve worked and what I&apos;ve learned.
                </h2>
              </div>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted lg:mb-1 lg:mt-0 lg:text-lg">
                A concise view of recent client work, contributor projects,
                employment, education, and certifications.
              </p>
            </div>

            <div className="mt-16 grid gap-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(19.375rem,0.65fr)] lg:gap-22">
              <div aria-label="Professional experience">
                <h3 className="text-xl font-semibold tracking-tight">
                  Recent and relevant work
                </h3>
                <div className="relative mt-8 before:absolute before:bottom-2.5 before:left-1.25 before:top-2 before:w-px before:bg-foreground/20">
                  {featuredExperience.map((item, index) => (
                    <FeaturedExperience
                      key={item.id}
                      item={item}
                      index={index}
                    />
                  ))}
                </div>

                <div className="mt-4 border-t border-line pt-9">
                  <h3 className="text-xl font-semibold tracking-tight">
                    Earlier experience
                  </h3>
                  <div className="mt-5 grid gap-x-8 sm:grid-cols-2">
                    {earlierExperience.map((item) => (
                      <article
                        key={item.id}
                        className="border-b border-line py-6"
                      >
                        <ExperienceDate item={item} />
                        <p className="mt-3 text-xs font-semibold text-accent">
                          {experienceTypeLabel[item.type]}
                        </p>
                        <h4 className="mt-2 text-lg font-semibold tracking-tight leading-snug">
                          {item.title}
                        </h4>
                        <strong className="mt-2 block text-sm font-semibold">
                          {item.organization}
                        </strong>
                        {item.location && (
                          <span className="mt-2 block text-sm text-muted">
                            {item.location}
                          </span>
                        )}
                        <ul className="mt-4 grid gap-2 text-sm leading-relaxed text-muted">
                          {item.description.map((description) => (
                            <li key={description}>{description}</li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                </div>
              </div>

              <aside className="grid gap-4.5 self-start lg:sticky lg:top-[110px]">
                <Reveal>
                  <div className="rounded-2xl border border-line bg-card p-7">
                    <span className="block text-xs font-semibold text-muted">
                      Education
                    </span>
                    <h3 className="mt-6 text-2xl font-semibold tracking-tight leading-snug">
                      {education.degree}
                    </h3>
                    <p className="mt-3 text-sm font-semibold text-accent">
                      {education.institution}
                    </p>
                    <small className="mt-2 block text-xs leading-relaxed text-muted">
                      {education.location} · {education.start} to {education.end}
                    </small>
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {education.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-full border border-line px-2.5 py-2 text-xs"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
                <Reveal>
                  <div className="rounded-2xl border border-line bg-surface-certification p-7">
                    <CredentialVerificationLink
                      badgePath={certification.badgePath}
                      credential={certification.id}
                      name={certification.name}
                      verificationUrl={certification.verificationUrl}
                    />
                    <span className="block text-xs font-semibold text-muted">
                      Certification · {certification.issued}
                    </span>
                    <h3 className="mt-6 text-2xl font-semibold tracking-tight leading-snug">
                      {certification.name}
                    </h3>
                    <p className="mt-3 text-sm font-semibold text-accent">
                      {certification.issuer}
                    </p>
                  </div>
                </Reveal>
              </aside>
            </div>
          </SectionShell>
        </section>

        <section
          id="skills"
          className="bg-surface-soft py-22 lg:py-28"
          aria-labelledby="skills-title"
        >
          <SectionShell>
            <div className="lg:grid lg:grid-cols-[minmax(0,1.3fr)_minmax(18.75rem,0.7fr)] lg:items-end lg:gap-18">
              <div>
                <p className={sectionKickerClass}>TECHNICAL SKILLS</p>
                <h2 id="skills-title" className={sectionTitleClass}>
                  The tools I work with.
                </h2>
              </div>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted lg:mb-1 lg:mt-0 lg:text-lg">
                Every technology is visible below. Open a category when you
                want the context behind the stack.
              </p>
            </div>

            <div className="mt-14 grid border-t border-line sm:grid-cols-2">
              {skillGroups.map((group, index) => (
                <Reveal key={group.name} delay={index * 0.045}>
                  <article
                    className={`grid min-h-65 grid-cols-10 gap-4 border-b border-line py-7 sm:px-7 ${
                      index % 2 === 0 ? "sm:border-r" : ""
                    }`}
                  >
                    <div className="pt-1 text-xs font-semibold text-accent">
                      0{index + 1}
                    </div>
                    <div className="col-span-9">
                      <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
                        {group.name}
                      </h3>
                      <ul
                        className="mt-6 flex flex-wrap gap-2"
                        aria-label={`${group.name} technologies`}
                      >
                        {group.skills.map((skill) => (
                          <li
                            key={skill}
                            className="rounded-lg border border-foreground/12 bg-white/55 px-3 py-2 text-xs font-medium text-muted"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                      <details className="mt-3 max-w-lg">
                        <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold">
                          How I use this
                        </summary>
                        <p className="mt-0.5 text-sm leading-relaxed text-muted">
                          {group.summary}
                        </p>
                      </details>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </SectionShell>
        </section>

        <section
          id="contact"
          className="bg-card py-18"
          aria-labelledby="contact-title"
        >
          <SectionShell>
            <Reveal className="grid gap-10 rounded-3xl bg-foreground p-7 text-white sm:p-13 lg:grid-cols-[minmax(0,0.85fr)_minmax(24rem,1.15fr)] lg:items-start lg:gap-20 lg:p-16">
              <div>
                <p className={`${sectionKickerClass} text-accent-lime`}>
                  GET IN TOUCH
                </p>
                <h2
                  id="contact-title"
                  className="max-w-3xl text-4xl font-semibold tracking-[-0.06em] leading-none sm:text-5xl lg:text-6xl"
                >
                  Have something in mind?
                </h2>
                <ContactFallbacks className="mt-8 hidden lg:block" />
              </div>
              <div>
                <p className="mb-6 max-w-md text-base leading-relaxed text-zinc-300">
                  Tell me what&apos;s taking too much time, or what you&apos;d
                  like to improve. We can figure out a practical next step.
                </p>
                <ContactForm />
                <ContactFallbacks className="mt-4 lg:hidden" />
              </div>
            </Reveal>
          </SectionShell>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
