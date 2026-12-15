// Analytics: Update docs/analytics.md if this file's tracking behavior changes.
"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { SmoothScrollLink } from "@/components/smooth-scroll-link";
import { capturePostHogEvent } from "@/lib/posthog-client";
import { ArrowRightIcon, CloseIcon, MenuIcon } from "@/components/icons";
import {
  BrandMark,
  ButtonLink,
  iconLinkClass,
  SectionShell,
} from "@/components/ui";

const navigation = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Support", href: "/#support" },
  { label: "Approach", href: "/#about" },
  { label: "Experience", href: "/#experience" },
];

const activeSectionLine = 120;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const scrollProgressRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let animationFrame = 0;

    const updateScrollProgress = () => {
      animationFrame = 0;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollable > 0
          ? Math.min(Math.max(window.scrollY / scrollable, 0), 1)
          : 0;

      scrollProgressRef.current?.style.setProperty(
        "--scroll-progress",
        progress.toString(),
      );
    };

    const scheduleScrollProgress = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(updateScrollProgress);
    };

    scheduleScrollProgress();
    window.addEventListener("scroll", scheduleScrollProgress, {
      passive: true,
    });
    window.addEventListener("resize", scheduleScrollProgress, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", scheduleScrollProgress);
      window.removeEventListener("resize", scheduleScrollProgress);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    const sections = navigation
      .map((item) => {
        const hash = item.href.slice(item.href.indexOf("#"));
        return document.querySelector<HTMLElement>(hash);
      })
      .filter((section): section is HTMLElement => Boolean(section));
    const intersectingSections = new Set<string>();
    let observer: IntersectionObserver | undefined;

    if (!sections.length || !("IntersectionObserver" in window)) {
      const resetFrame = window.requestAnimationFrame(() =>
        setActiveSection(""),
      );
      return () => window.cancelAnimationFrame(resetFrame);
    }

    const observeActiveSection = () => {
      observer?.disconnect();
      intersectingSections.clear();

      const bottomMargin = Math.max(
        window.innerHeight - activeSectionLine - 1,
        0,
      );
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              intersectingSections.add(entry.target.id);
            } else {
              intersectingSections.delete(entry.target.id);
            }
          }

          const current = sections
            .filter((section) => intersectingSections.has(section.id))
            .at(-1);

          setActiveSection((previous) =>
            previous === (current?.id ?? "")
              ? previous
              : (current?.id ?? ""),
          );
        },
        {
          rootMargin: `-${activeSectionLine}px 0px -${bottomMargin}px 0px`,
          threshold: 0,
        },
      );

      for (const section of sections) {
        observer.observe(section);
      }
    };

    observeActiveSection();
    window.addEventListener("resize", observeActiveSection, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observeActiveSection);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const navigation = mobileNavRef.current;
    if (!navigation) return;

    const getFocusable = () =>
      Array.from(
        navigation.querySelectorAll<HTMLElement>(
          'a[tabindex="0"], a:not([tabindex]), button:not([disabled])',
        ),
      );

    const focusTimer = window.setTimeout(() => {
      getFocusable()[0]?.focus({ preventScroll: true });
    }, 40);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        menuButtonRef.current?.focus({ preventScroll: true });
        setMenuOpen(false);
      }

      const focusable = getFocusable();
      const first = focusable[0];
      const last = focusable.at(-1);
      if (event.key !== "Tab" || !first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    flushSync(() => setMenuOpen(false));
    document.body.classList.remove("menu-open");
  };

  return (
    <header className="sticky top-0 z-50 h-[82px] border-b border-foreground/10 bg-background/90 backdrop-blur-xl">
      <div
        ref={scrollProgressRef}
        className="absolute -bottom-px left-0 h-0.5 w-full origin-left transform-gpu bg-accent will-change-transform"
        style={{ transform: "scaleX(var(--scroll-progress, 0))" }}
        aria-hidden="true"
      />
      <SectionShell className="flex h-full items-center justify-between gap-6">
        <SmoothScrollLink
          href="/#top"
          className="inline-flex min-h-11 items-center gap-3 text-base font-semibold tracking-tight"
          aria-label="Lukas Stinson, home"
        >
          <BrandMark />
          <span className="text-base min-[1100px]:text-lg">Lukas Stinson</span>
        </SmoothScrollLink>

        <nav
          className="hidden items-center gap-8 text-sm font-semibold min-[860px]:inline-flex"
          aria-label="Primary navigation"
        >
          {navigation.map((item) => (
            <SmoothScrollLink
              key={item.href}
              href={item.href}
              className="relative grid min-h-11 place-items-center after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:origin-right after:scale-x-0 after:bg-accent after:transition-transform after:duration-200 hover:after:origin-left hover:after:scale-x-100 aria-[current=location]:after:origin-left aria-[current=location]:after:scale-x-100"
              aria-current={
                activeSection === item.href.slice(item.href.indexOf("#") + 1)
                  ? "location"
                  : undefined
              }
            >
              {item.label}
            </SmoothScrollLink>
          ))}
        </nav>

        <div className="hidden min-[860px]:block">
          <ButtonLink
            size="small"
            href="/#contact"
            onClick={() =>
              capturePostHogEvent("contact_link_clicked", {
                link_type: "form",
                source: "header",
              })
            }
          >
            Contact
            <ArrowRightIcon className={iconLinkClass} />
          </ButtonLink>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="grid size-11 place-items-center rounded-xl border border-line bg-card min-[860px]:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <CloseIcon className="size-5.5" />
          ) : (
            <MenuIcon className="size-5.5" />
          )}
        </button>
      </SectionShell>

      <nav
        ref={mobileNavRef}
        id="mobile-navigation"
        className={`fixed inset-x-0 top-[82px] h-[calc(100dvh-82px)] bg-foreground text-background transition duration-200 min-[860px]:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0"
        }`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <SectionShell className="grid py-8">
          {navigation.map((item, index) => (
            <SmoothScrollLink
              key={item.href}
              href={item.href}
              className="flex min-h-[74px] items-center gap-5 border-b border-white/15 text-3xl font-semibold tracking-tight"
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              aria-current={
                activeSection === item.href.slice(item.href.indexOf("#") + 1)
                  ? "location"
                  : undefined
              }
            >
              <span className="text-xs font-semibold text-accent-lime">
                0{index + 1}
              </span>
              {item.label}
            </SmoothScrollLink>
          ))}
          <ButtonLink
            className="mt-7 w-full"
            href="/#contact"
            onClick={() => {
              closeMenu();
              capturePostHogEvent("contact_link_clicked", {
                link_type: "form",
                source: "mobile_navigation",
              });
            }}
            tabIndex={menuOpen ? 0 : -1}
          >
            Start a project
            <ArrowRightIcon className={iconLinkClass} />
          </ButtonLink>
        </SectionShell>
      </nav>
    </header>
  );
}
