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
import { ProjectShowcase } from "@/components/project-showcase";
import { Reveal } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";
import {
  BrandMark,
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
  experience,
  projects,
  services,
  skillGroups,
} from "@/lib/portfolio-data";
import { site } from "@/lib/site";

const capabilities = [
  { label: "Full-stack development", icon: CodeIcon },
  { label: "Data & integrations", icon: DatabaseIcon },
  { label: "Automation", icon: BoltIcon },
  { label: "Practical AI", icon: SparkIcon },
];

const serviceIcons = [BoltIcon, CodeIcon, DatabaseIcon, SparkIcon];

const formatExperienceDate = (date: string) =>
  new Date(`${date}-01T12:00:00`).toLocaleDateString("en-CA", {
    month: "short",
    year: "numeric",
  });

const sectionTitleClass =
  "max-w-4xl text-4xl font-semibold tracking-[-0.05em] leading-none sm:text-5xl lg:text-6xl";

export default function PortfolioHome() {
  return (
    <>
      <SiteHeader />
      <main>
        <section
          id="top"
          className={`${sectionShellClass} py-14 sm:py-18 lg:relative lg:py-12`}
          aria-labelledby="hero-title"
        >
          <div className="flow-root lg:pr-80">
            <p className="mb-8 flex items-center gap-2.5 text-sm font-semibold text-muted">
              <span
                className="size-2.5 rounded-full bg-accent-lime shadow-[0_0_0_5px_rgb(199_243_107/0.24)]"
                aria-hidden="true"
              />
              Software / Automation / Consulting
            </p>
            <h1
              id="hero-title"
              className="max-w-3xl text-5xl font-semibold tracking-[-0.065em] leading-[0.95] sm:text-6xl lg:text-7xl"
            >
              I build software that helps small businesses{" "}
              <span className="text-accent">work smarter.</span>
            </h1>
            <div className="mt-7 flex items-center gap-4 lg:block">
              <p className="min-w-0 flex-1 text-lg leading-relaxed tracking-tight text-muted sm:text-xl lg:max-w-xl">
                Custom applications, thoughtful integrations, data systems, and
                practical automation.
              </p>
              <figure className="group relative m-0 w-36 shrink-0 pb-2.5 pr-2.5 pt-2.5 sm:w-48 sm:pb-3 sm:pr-3 sm:pt-3 lg:absolute lg:right-0 lg:top-12 lg:mt-0 lg:w-72 lg:pb-10">
                <div
                  className="absolute right-0 top-0 h-[calc(100%-0.625rem)] w-[calc(100%-1rem)] rounded-2xl border border-accent/30 bg-accent-lime lg:h-[calc(100%-1.625rem)] lg:w-[calc(100%-1.75rem)] lg:rounded-3xl"
                  aria-hidden="true"
                />
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-foreground/10 bg-[#c9d7e8] lg:rounded-3xl">
                  <Image
                    src="/intro-headshot.jpeg"
                    alt="Lukas Stinson in the mountains in British Columbia"
                    width={1536}
                    height={2048}
                    sizes="(max-width: 639px) 144px, (max-width: 1023px) 192px, 288px"
                    className="h-full w-full object-cover object-[50%_48%] transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    priority
                  />
                </div>
              </figure>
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
                href={`mailto:${site.email}`}
              >
                Get in touch
              </ButtonLink>
            </div>
            <dl className="mt-10 grid grid-cols-2 gap-5 border-t border-line pt-5">
              <div className="grid gap-1">
                <dt className="text-xs font-semibold text-muted">Based in</dt>
                <dd className="m-0 text-sm font-semibold tracking-tight">
                  Victoria, BC
                </dd>
              </div>
              <div className="grid gap-1">
                <dt className="text-xs font-semibold text-muted">
                  Working across
                </dt>
                <dd className="m-0 text-sm font-semibold tracking-tight">
                  Software, data & cloud
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section
          className={`${sectionShellClass} mb-14 mt-4 grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-card sm:grid-cols-4`}
          aria-label="Capabilities"
        >
          {capabilities.map(({ label, icon: Icon }, index) => (
            <div
              key={label}
              className={`flex min-h-22 items-center gap-3 p-4 text-sm font-semibold tracking-tight ${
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
          className="scroll-mt-[82px] bg-surface-soft py-22 lg:py-28"
          aria-labelledby="work-title"
        >
          <SectionShell>
            <div className="lg:grid lg:grid-cols-[minmax(0,1.3fr)_minmax(18.75rem,0.7fr)] lg:items-end lg:gap-18">
              <div>
                <p className={sectionKickerClass}>Selected work</p>
                <h2 id="work-title" className={sectionTitleClass}>
                  Software built around the{" "}
                  <span className="text-accent">real work.</span>
                </h2>
              </div>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted lg:mb-1 lg:mt-0 lg:text-lg">
                A focused set of commerce, product, data, and cloud projects
                where thoughtful engineering helps a business move forward.
              </p>
            </div>
            <ProjectShowcase projects={projects} />
          </SectionShell>
        </section>

        <section
          id="services"
          className="scroll-mt-[82px] bg-card py-22 lg:py-28"
          aria-labelledby="services-title"
        >
          <SectionShell>
            <Reveal>
              <div className="max-w-5xl">
                <p className={sectionKickerClass}>How I can help</p>
                <h2 id="services-title" className={sectionTitleClass}>
                  Practical technology for the way your{" "}
                  <span className="text-accent">business actually works.</span>
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                  Start with the operational problem, then choose the lightest
                  dependable system that solves it.
                </p>
              </div>
            </Reveal>

            <div className="mt-13 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service, index) => {
                const Icon = serviceIcons[index];
                return (
                  <Reveal key={service.id} delay={index * 70}>
                    <article className="flex min-h-96 h-full flex-col rounded-2xl border border-line bg-background p-7 transition duration-200 hover:-translate-y-1 hover:border-accent/45 lg:p-6">
                      <div className="flex items-center justify-between text-xs font-semibold text-muted">
                        <span>{service.number}</span>
                        <Icon className="size-8 text-accent" />
                      </div>
                      <h3 className="mt-11 max-w-xs text-2xl font-semibold tracking-tight leading-snug lg:text-3xl">
                        {service.title}
                      </h3>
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
                      <a
                        className={`group mt-auto pt-6 ${textLinkStrongClass}`}
                        href={`mailto:${site.email}?subject=${encodeURIComponent(service.title)}`}
                      >
                        Discuss this service
                        <ArrowUpRightIcon className={iconLinkClass} />
                      </a>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </SectionShell>
        </section>

        <section
          id="about"
          className="scroll-mt-[82px] bg-foreground py-22 text-white lg:py-28"
          aria-labelledby="about-title"
        >
          <SectionShell>
            <Reveal className="grid gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(18.75rem,0.85fr)] lg:gap-x-20">
              <div className="lg:col-span-2">
                <p className={`${sectionKickerClass} text-accent-lime`}>
                  A clear point of view
                </p>
                <h2
                  id="about-title"
                  className="max-w-5xl text-5xl font-semibold tracking-[-0.06em] leading-none sm:text-6xl lg:text-7xl"
                >
                  Good software removes friction. It does not add ceremony.
                </h2>
              </div>
              <div className="max-w-3xl self-start text-lg leading-relaxed tracking-tight text-zinc-300 sm:text-xl">
                <p>
                  I&apos;m a software developer who enjoys the point where
                  operations, data, and a real user problem meet.
                </p>
                <p className="mt-6">
                  My work spans customer-facing products, internal tools, cloud
                  infrastructure, integrations, and data pipelines. I&apos;m
                  comfortable moving from requirements to implementation and
                  deployment, with the people using the system kept in view.
                </p>
                <p className="mt-6">
                  The goal is practical: leave the business with software that
                  is understandable, maintainable, and useful in day-to-day
                  work.
                </p>
              </div>
              <div
                className="border-t border-white/20"
                aria-label="How I work"
              >
                {[
                  [
                    "01",
                    "Start with the workflow",
                    "Understand the handoffs, constraints, and actual point of friction.",
                  ],
                  [
                    "02",
                    "Build for the operator",
                    "Make the important path clear, dependable, and pleasant to use.",
                  ],
                  [
                    "03",
                    "Leave a maintainable system",
                    "Use proven tools, explicit decisions, and a deployment the team can own.",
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
          className="scroll-mt-[82px] bg-background py-22 lg:py-28"
          aria-labelledby="experience-title"
        >
          <SectionShell>
            <div className="lg:grid lg:grid-cols-[minmax(0,1.3fr)_minmax(18.75rem,0.7fr)] lg:items-end lg:gap-18">
              <div>
                <p className={sectionKickerClass}>
                  Experience & qualifications
                </p>
                <h2 id="experience-title" className={sectionTitleClass}>
                  A track record across product, data, and{" "}
                  <span className="text-accent">cloud.</span>
                </h2>
              </div>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted lg:mb-1 lg:mt-0 lg:text-lg">
                Full-stack delivery, data engineering, integrations, and
                infrastructure work across startups, established businesses,
                and team environments.
              </p>
            </div>

            <div className="mt-16 grid gap-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(19.375rem,0.65fr)] lg:gap-22">
              <div
                className="relative before:absolute before:bottom-2.5 before:left-1.25 before:top-2 before:w-px before:bg-foreground/20"
                aria-label="Professional experience"
              >
                {experience.map((item, index) => (
                  <Reveal key={item.id} delay={index * 55}>
                    <article className="relative pb-14 pl-8">
                      <span
                        className={`absolute left-0 top-2 size-3 rounded-full border-[3px] border-background ${
                          item.type === "contributor"
                            ? "bg-accent-lime ring-1 ring-accent-lime/60"
                            : "bg-accent ring-1 ring-accent"
                        }`}
                        aria-hidden="true"
                      />
                      <div className="text-xs font-semibold text-muted">
                        <time dateTime={item.startDate}>
                          {formatExperienceDate(item.startDate)}
                        </time>
                        <span aria-hidden="true"> / </span>
                        {item.endDate ? (
                          <time dateTime={item.endDate}>
                            {formatExperienceDate(item.endDate)}
                          </time>
                        ) : (
                          <span>{item.endDateLabel ?? "Present"}</span>
                        )}
                      </div>
                      <div className="mt-4.5">
                        <p className="mb-2 text-xs font-semibold text-accent">
                          {item.type === "contributor"
                            ? "Contributor role"
                            : "Employment"}
                        </p>
                        <h3 className="text-2xl font-semibold tracking-tight leading-snug sm:text-3xl lg:text-4xl">
                          {item.title}
                        </h3>
                        <strong className="mt-2 block text-sm font-semibold">
                          {item.organization}
                        </strong>
                        {item.location && (
                          <span className="mt-2 block text-sm text-muted">
                            {item.location}
                          </span>
                        )}
                      </div>
                      <ul className="mt-6 grid gap-2.5 text-sm leading-relaxed text-muted">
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
                        <p className="mt-6 border-l-[3px] border-accent-lime bg-accent-lime/15 px-5 py-4.5 text-sm font-medium leading-relaxed">
                          {item.highlight}
                        </p>
                      )}
                    </article>
                  </Reveal>
                ))}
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
                    <a
                      href={certification.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mb-6 grid size-37.5 place-items-center"
                      aria-label={`Verify ${certification.name}`}
                    >
                      <Image
                        src={certification.badgePath}
                        alt={`${certification.name} badge`}
                        width={160}
                        height={160}
                        sizes="160px"
                        className="h-auto w-37.5 object-contain"
                      />
                    </a>
                    <span className="block text-xs font-semibold text-muted">
                      Certification · {certification.issued}
                    </span>
                    <h3 className="mt-6 text-2xl font-semibold tracking-tight leading-snug">
                      {certification.name}
                    </h3>
                    <p className="mt-3 text-sm font-semibold text-accent">
                      {certification.issuer}
                    </p>
                    <a
                      className={`group mt-3 ${textLinkStrongClass}`}
                      href={certification.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Verify credential
                      <ArrowUpRightIcon className={iconLinkClass} />
                    </a>
                  </div>
                </Reveal>
              </aside>
            </div>
          </SectionShell>
        </section>

        <section
          id="skills"
          className="scroll-mt-[82px] bg-surface-soft py-22 lg:py-28"
          aria-labelledby="skills-title"
        >
          <SectionShell>
            <div className="lg:grid lg:grid-cols-[minmax(0,1.3fr)_minmax(18.75rem,0.7fr)] lg:items-end lg:gap-18">
              <div>
                <p className={sectionKickerClass}>Technical skills</p>
                <h2 id="skills-title" className={sectionTitleClass}>
                  Broad enough to connect the system.{" "}
                  <span className="text-accent">Focused enough to ship.</span>
                </h2>
              </div>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted lg:mb-1 lg:mt-0 lg:text-lg">
                Every technology is visible below. Open a category when you
                want the context behind the stack.
              </p>
            </div>

            <div className="mt-14 grid border-t border-line sm:grid-cols-2">
              {skillGroups.map((group, index) => (
                <Reveal key={group.name} delay={index * 45}>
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
          className="scroll-mt-[82px] bg-card py-18"
          aria-labelledby="contact-title"
        >
          <SectionShell>
            <Reveal className="grid gap-10 rounded-3xl bg-foreground p-7 text-white sm:p-13 lg:grid-cols-[minmax(0,1.25fr)_minmax(18.75rem,0.75fr)] lg:items-end lg:gap-20 lg:p-16">
              <div>
                <p className={`${sectionKickerClass} text-accent-lime`}>
                  Let&apos;s make the next system simpler
                </p>
                <h2
                  id="contact-title"
                  className="max-w-3xl text-4xl font-semibold tracking-[-0.06em] leading-none sm:text-5xl lg:text-6xl"
                >
                  Have a process, product, or data problem worth solving?
                </h2>
              </div>
              <div>
                <p className="mb-6 max-w-md text-base leading-relaxed text-zinc-300">
                  Tell me what is slowing the team down. I&apos;ll help you
                  identify a practical next step.
                </p>
                <ButtonLink variant="lime" href={`mailto:${site.email}`}>
                  <MailIcon className="size-4.5" />
                  Start a conversation
                </ButtonLink>
                <a
                  className="group mt-4 flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-zinc-300 hover:text-white"
                  href={site.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Connect on LinkedIn
                  <ArrowUpRightIcon className={iconLinkClass} />
                </a>
              </div>
            </Reveal>
          </SectionShell>
        </section>
      </main>

      <footer className="border-t border-line bg-background py-11">
        <SectionShell className="grid gap-9 sm:grid-cols-[1.5fr_1fr_1fr_auto] sm:items-start">
          <div className="flex items-center gap-4">
            <BrandMark />
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              Software, automation, data systems, and consulting.
            </p>
          </div>
          <nav
            className="flex flex-wrap gap-x-5 gap-y-2.5 text-sm font-semibold"
            aria-label="Footer navigation"
          >
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
          </nav>
          <div className="flex flex-wrap gap-x-5 gap-y-2.5 text-sm font-semibold">
            <a href={`mailto:${site.email}`}>Email</a>
            <a href={site.linkedIn} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={site.gitHub} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
          <p className="m-0 text-xs text-muted">© 2026 Lukas Stinson</p>
        </SectionShell>
      </footer>
    </>
  );
}
