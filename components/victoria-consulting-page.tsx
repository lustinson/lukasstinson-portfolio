// SEO: See docs/seo.md; update it if this file's content changes.
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
} from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { RevealEnhancer } from "@/components/reveal-enhancer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SmoothScrollLink } from "@/components/smooth-scroll-link";
import {
  ButtonLink,
  iconLinkClass,
  SectionShell,
  sectionShellClass,
} from "@/components/ui";
import { projects } from "@/lib/projects";
import {
  consultingApproach,
  consultingFaqs,
  digitalBarriers,
  localBusinessFacts,
} from "@/lib/victoria-consulting";

const sectionTitleClass =
  "max-w-4xl text-4xl font-semibold tracking-[-0.05em] leading-none sm:text-5xl lg:text-6xl";

export function VictoriaConsultingPage() {
  return (
    <>
      <RevealEnhancer />
      <SiteHeader />
      <main>
        <section
          id="consulting-top"
          className={`${sectionShellClass} py-16 sm:py-22 lg:py-20`}
          aria-labelledby="consulting-title"
        >
          <Reveal className="max-w-6xl">
            <h1
              id="consulting-title"
              className="text-5xl font-bold tracking-[-0.065em] leading-[0.98] sm:text-7xl"
            >
              Software and automation consulting for{" "}
              <span className="text-accent">
                Victoria small businesses.
              </span>
            </h1>
            <div className="mt-9 grid gap-8 border-t border-line pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.65fr)] lg:items-center lg:gap-20">
              <p className="max-w-3xl text-lg leading-relaxed tracking-tight text-muted sm:text-xl">
                I&apos;m an independent software and technology consultant
                based in Victoria, BC. I help small teams connect their
                software, automate repetitive work and build practical systems
                around the way they already operate.
              </p>
              <div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <ButtonLink
                    className="whitespace-nowrap !px-4"
                    href="/#contact"
                  >
                    Start a conversation
                    <ArrowRightIcon className={iconLinkClass} />
                  </ButtonLink>
                  <ButtonLink
                    className="whitespace-nowrap !px-4"
                    variant="secondary"
                    href="#relevant-work"
                  >
                    See my work
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="bg-foreground py-18 text-white sm:py-22">
          <SectionShell>
            <Reveal>
              <h2 className="max-w-4xl text-4xl font-semibold tracking-[-0.05em] leading-none sm:text-5xl">
                A small city with a broad business economy.
              </h2>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-zinc-300">
                Victoria combines technology, government and professional
                services with tourism, trades, retail and a growing community
                of independent businesses. The useful technology for a
                contractor, hospitality operator and professional firm is not
                the same, but each needs systems that fit the work and are
                realistic for the size of the team.
              </p>
            </Reveal>

            <div className="mt-14 grid border-y border-white/20 sm:grid-cols-3">
              {localBusinessFacts.map((fact, index) => (
                <Reveal
                  key={fact.value}
                  className={`py-8 sm:px-7 ${
                    index > 0
                      ? "border-t border-white/20 sm:border-l sm:border-t-0"
                      : ""
                  } ${index === 0 ? "sm:pl-0" : ""}`}
                  delay={index * 0.05}
                >
                  <p className="text-4xl font-semibold tracking-[-0.05em] text-accent-lime sm:text-5xl">
                    {fact.value}
                  </p>
                  <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-300">
                    {fact.label}
                  </p>
                  <p className="mt-2 text-xs text-zinc-500">{fact.source}</p>
                </Reveal>
              ))}
            </div>
          </SectionShell>
        </section>

        <section
          className="bg-background py-20 sm:py-26 lg:py-30"
          aria-labelledby="research-title"
        >
          <SectionShell>
            <Reveal className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.65fr)] lg:items-end lg:gap-20">
              <div>
                <h2 id="research-title" className={sectionTitleClass}>
                  The software exists. The time and support often do not.
                </h2>
              </div>
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                A 2025 CFIB survey of 1,374 Canadian SMEs found that 92% used
                some digital tools, while only 10% were fully digitalized.
                These are national findings, not Victoria-specific
                measurements, but the barriers are directly relevant to small
                operators.
              </p>
            </Reveal>

            <div className="mt-14 grid border-y border-line md:grid-cols-2">
              <Reveal className="border-b border-line py-9 md:border-b-0 md:border-r md:pr-10">
                <p className="text-6xl font-semibold tracking-[-0.07em] text-accent sm:text-7xl">
                  92%
                </p>
                <p className="mt-4 max-w-md text-xl font-semibold tracking-tight">
                  are already using digital tools.
                </p>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                  The issue is usually not that a small business has avoided
                  technology. It is that the tools are only partly connected to
                  the day-to-day operation.
                </p>
              </Reveal>
              <Reveal className="py-9 md:pl-10" delay={0.05}>
                <p className="text-6xl font-semibold tracking-[-0.07em] text-accent sm:text-7xl">
                  10%
                </p>
                <p className="mt-4 max-w-md text-xl font-semibold tracking-tight">
                  had fully integrated digital operations.
                </p>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                  My work focuses on the gap: the forms, handoffs, reporting
                  and follow-up that still depend on someone moving information
                  by hand.
                </p>
              </Reveal>
            </div>

            <div className="mt-16">
              {digitalBarriers.map((barrier, index) => (
                <Reveal
                  key={barrier.value}
                  className="grid gap-6 border-t border-line py-9 lg:grid-cols-[9rem_minmax(0,1fr)_minmax(20rem,1fr)] lg:gap-12"
                  delay={index * 0.04}
                >
                  <p className="text-4xl font-semibold tracking-[-0.05em] text-accent sm:text-5xl">
                    {barrier.value}
                  </p>
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight">
                      {barrier.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                      {barrier.finding}
                    </p>
                  </div>
                  <div className="border-l-2 border-accent-lime pl-5">
                    <p className="text-sm font-semibold">
                      How I help with that
                    </p>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                      {barrier.response}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <p className="border-t border-line pt-6 text-xs leading-relaxed text-muted">
              The CFIB report also noted that businesses in British Columbia
              and Alberta reported more difficulty finding technology suited to
              their needs. That makes workflow fit, integration and clear
              implementation support especially important.
            </p>
          </SectionShell>
        </section>

        <section
          className="bg-background py-20 sm:py-26 lg:py-30"
          aria-labelledby="approach-title"
        >
          <SectionShell>
            <Reveal className="max-w-4xl">
              <h2 id="approach-title" className={sectionTitleClass}>
                Start with the least disruptive answer.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                You do not need to arrive with a technical brief. You need a
                process that is taking too much time or a system that is not
                doing its job.
              </p>
            </Reveal>

            <ol className="mt-14 grid gap-0 sm:grid-cols-3">
              {consultingApproach.map((step, index) => (
                <li
                  key={step.number}
                  className={`border-t border-line py-8 sm:px-7 ${
                    index > 0 ? "sm:border-l" : ""
                  } ${index === 0 ? "sm:pl-0" : ""} ${
                    index === consultingApproach.length - 1 ? "sm:pr-0" : ""
                  }`}
                >
                  <Reveal delay={index * 0.05}>
                    <span className="font-mono text-sm font-semibold text-accent">
                      {step.number}
                    </span>
                    <h3 className="mt-6 text-2xl font-semibold tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                      {step.description}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </SectionShell>
        </section>

        <section
          id="relevant-work"
          className="border-y border-line bg-card py-20 sm:py-26"
          aria-labelledby="case-studies-title"
        >
          <SectionShell>
            <Reveal>
              <h2 id="case-studies-title" className={sectionTitleClass}>
                Examples of the work behind the approach.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                Ecommerce integrations, custom business workflows and data
                systems, with the full context available in each case study.
              </p>
            </Reveal>

            <div className="mt-14">
              {projects.map((project, index) => (
                <Reveal
                  key={project.slug}
                  className="grid gap-5 border-t border-line py-8 sm:grid-cols-[3rem_minmax(0,0.7fr)_minmax(0,1fr)_auto] sm:items-start sm:gap-8"
                  delay={index * 0.04}
                >
                  <span className="font-mono text-sm font-semibold text-accent">
                    0{index + 1}
                  </span>
                  <div>
                    <p className="text-xs text-muted">{project.categoryLabel}</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                      {project.name}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted sm:text-base">
                    {project.summary}
                  </p>
                  <SmoothScrollLink
                    className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark sm:justify-self-end"
                    href={`/work/${project.slug}`}
                  >
                    View case study
                    <ArrowUpRightIcon className={iconLinkClass} />
                  </SmoothScrollLink>
                </Reveal>
              ))}
            </div>
          </SectionShell>
        </section>

        <section
          className="bg-background py-20 sm:py-26 lg:py-30"
          aria-labelledby="faq-title"
        >
          <SectionShell className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
            <Reveal>
              <h2 id="faq-title" className={sectionTitleClass}>
                A few practical questions.
              </h2>
            </Reveal>
            <div className="border-t border-line">
              {consultingFaqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group border-b border-line"
                >
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-5 text-left text-lg font-semibold tracking-tight marker:hidden sm:min-h-20 sm:text-xl">
                    <span>{faq.question}</span>
                    <span
                      className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-accent transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-7 pr-12 text-sm leading-relaxed text-muted sm:text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </SectionShell>
        </section>

        <section className="bg-foreground py-18 text-white sm:py-24">
          <SectionShell>
            <Reveal className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
              <div>
                <h2 className="max-w-4xl text-4xl font-semibold tracking-[-0.055em] leading-none sm:text-6xl">
                  Start with the work that is slowing you down.
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                  Tell me what is taking too much time, what is not connecting
                  or what you would like to improve. We can find a practical
                  next step.
                </p>
              </div>
              <ButtonLink variant="lime" href="/#contact">
                Get in touch
                <ArrowRightIcon className={iconLinkClass} />
              </ButtonLink>
            </Reveal>
          </SectionShell>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
