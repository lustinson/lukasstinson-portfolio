import { SmoothScrollLink } from "@/components/smooth-scroll-link";
import { BrandMark, SectionShell } from "@/components/ui";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-background py-11">
      <SectionShell className="grid gap-9 sm:grid-cols-[1.5fr_1fr_1fr_auto] sm:items-start lg:grid-cols-[minmax(0,1fr)_auto_auto_auto]">
        <div className="flex items-center gap-4">
          <BrandMark />
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            Software, automation, data systems, and consulting.
          </p>
        </div>
        <nav
          className="flex flex-wrap gap-x-5 gap-y-2.5 text-sm font-semibold lg:flex-nowrap"
          aria-label="Footer navigation"
        >
          <SmoothScrollLink href="/#work">Work</SmoothScrollLink>
          <SmoothScrollLink href="/#services">Services</SmoothScrollLink>
          <SmoothScrollLink href="/#support">Support</SmoothScrollLink>
          <SmoothScrollLink href="/#about">Approach</SmoothScrollLink>
          <SmoothScrollLink href="/#experience">Experience</SmoothScrollLink>
        </nav>
        <div className="flex flex-wrap gap-x-5 gap-y-2.5 text-sm font-semibold lg:flex-nowrap">
          <a href={`mailto:${site.email}`}>Email</a>
          <a href={site.linkedIn} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={site.gitHub} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
        <p className="m-0 text-xs text-muted">© 2026 Lukas Stinson</p>
        <p className="m-0 border-t border-line pt-5 text-xs leading-relaxed text-muted sm:col-span-4">
          This site uses Vercel Analytics and PostHog to measure visits and
          interactions. It does not record sessions or create advertising
          profiles.{" "}
          <a
            className="font-semibold text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground"
            href={`mailto:${site.email}?subject=Privacy%20question`}
          >
            Contact me with privacy questions.
          </a>
        </p>
      </SectionShell>
    </footer>
  );
}
