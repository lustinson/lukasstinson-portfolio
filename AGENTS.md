# AGENTS.md

## Project direction

This application should feel distinctive, intentional, and appropriate to its audience. It should not resemble a generic SaaS, dashboard, or e-commerce template.

Define:

- Primary audience: Small-business owners and operators, particularly owner-operated teams of 1-5 people with no dedicated technical staff.
- Primary audience needs: Technology that reduces administrative work without creating another complicated tool or system to manage.
- Secondary audience: Technical collaborators, development partners, recruiters, and prospective employers.
- Core user goal: Quickly understand how Lukas can take technical responsibility for systems that simplify day-to-day business operations.
- Positioning: Lukas helps small businesses build, connect, and maintain practical software systems. The value is not just writing code or installing software; it is reducing the amount of technology business owners have to manage.
- Visual personality: Technical, confident, practical, and chronological, with a warm neutral portfolio presentation, dark contrast sections, restrained motion, and clear evidence over decoration.
- Content tone: First-person, approachable, concise, confident but understated, clear and conversational, business-focused, and reassuring rather than salesy.
- Avoid: AI hype, excessive marketing language, unnecessary jargon, exaggerated promises, repeated value propositions, and developer-focused copy that assumes technical knowledge.
- Critical conversion or user action: Contact Lukas to discuss a practical next step, then continue evaluation through relevant project, LinkedIn, GitHub, or credential verification links.

## Build rules

- **Reuse before creating.** Check `components/` and existing utilities before adding markup or behavior.
- Extend an existing component when its responsibility fits. Only create a new component when no appropriate abstraction exists.
- Keep shared content and configuration in `lib/`, `data/`, or the project's established data layer. Do not duplicate the same content across pages.
- Keep configuration separate from presentation. Do not hardcode feature flags, business rules, dates, rates, or repeated content in components.
- Follow the existing folder structure and naming conventions.
- Never edit generated files by hand. Update the source or generator documented for that file.
- Keep Server Components as the default in Next.js. Add `"use client"` only for browser APIs, state, events, or other client-only behavior.
- Keep client boundaries small. Pass serializable data across them.
- Style components with Tailwind utilities first. Use the standard Tailwind scale for typography, spacing, radii, and breakpoints before introducing arbitrary values.
- Keep `app/globals.css` limited to Tailwind imports, theme tokens, base document behavior, reusable state classes, and effects that utilities cannot express clearly.
- Keep repeated visual primitives in `components/ui.tsx` or a focused shared component. Do not create large component-specific selector blocks in `globals.css`.
- Prefer utility classes on semantic markup over BEM-style component classes. Use CSS modules only for genuinely isolated and unusually complex visual behavior.
- Preserve Space Grotesk as the site's `font-sans` brand face. Do not add or replace a web font without an explicit brand decision.
- Use `text-xs` as the minimum text size. Do not use smaller font sizes, including in previews, metadata, badges, charts, or mobile layouts.
- Validate external input at API and system boundaries.
- Do not expose secrets or server-only values through client components, props, or `NEXT_PUBLIC_` environment variables.
- Handle errors explicitly using the project's established logging, notification, and fallback patterns.
- Do not silently convert invalid input or failed operations into successful results.
- Avoid unrelated refactors while completing a task.

## Content and imagery

- Keep copy concise, specific, and appropriate to the product's voice.
- Remove filler, vague claims, and repetitive marketing language.
- Avoid em dashes.
- Let headings carry the hierarchy. Do not add tiny uppercase labels or unnecessary pill-shaped eyebrows above headings.
- Do not box every section. Avoid cards inside cards when spacing, typography, and imagery can establish hierarchy.
- Use Next.js `Image` for local and remote images, with accurate dimensions or sizing.
- Prioritize important above-the-fold images and lazy-load noncritical images.
- Provide meaningful `alt` text for informative images. Use `alt=""` only for decorative images.
- Use descriptive visible captions or nearby text when images communicate essential information.
- Avoid overly rounded photography. Reserve strong rounding for controls, avatars, and compact UI elements.
- Keep raster imagery separate from logos. Prefer SVG for logos and simple brand marks.
- Preserve transparent backgrounds for logos and brand artwork.
- Use descriptive image file names where practical.
- Never invent customer quotes, statistics, availability, ratings, addresses, event details, or other factual content.

## Brand system

- The brand is Lukas Stinson's personal software consulting portfolio. Preserve a practical, professional technical identity rather than introducing a separate product brand.
- Colors must come from Tailwind theme utilities, the project's CSS tokens, or the established zinc scale. Do not introduce unrelated arbitrary colors.
- Use `bg-background` and `text-foreground` for page-level light surfaces. Use `bg-foreground` with light text for intentional dark sections.
- Preserve the established cobalt accent and lime highlight. Use orange-toned surfaces for certification context without recoloring the original AWS badge.
- Use Space Grotesk through Tailwind's `font-sans` token and the standard Tailwind monospace stack for `font-mono`.
- Keep font families centralized in `app/layout.tsx` and the `@theme` font tokens in `app/globals.css`.
- Use `text-xs` (12px) as the minimum visible text size. Prefer `text-sm` or larger for content and `text-xs` only for compact metadata.
- Spacing, borders, shadows, and radii should use Tailwind's standard scale. Arbitrary values are reserved for intrinsic dimensions or composition-specific proportions.
- Prefer compact radii, subtle token or zinc borders, translucent surfaces, and rules. Keep the timeline readable without turning the site into a dashboard.
- Brand assets must come from the approved asset directory.
- Do not substitute generic stock imagery when approved brand imagery or illustration is available.
- Treat files in `public/` as the approved asset directory. The AWS certification badge is a factual credential asset and must retain its original appearance and transparent background.
- Check the existing layout, component, and styling patterns before introducing a new visual language.

## Design direction

- Give each page one clear visual idea.
- Use typography, photography, spacing, and negative space to create hierarchy.
- Avoid template-like page composition and decorative effects without purpose.
- Prefer texture, rules, grids, and strong composition over glassmorphism, soft gradients, and generic drop shadows.
- Crop photography deliberately. Do not repeat the same hero or card treatment across every page.
- Use motion to explain hierarchy, movement, progress, or state.
- Respect `prefers-reduced-motion`.
- Animate primarily with `transform` and `opacity`.
- Avoid motion that traps scrolling, delays interaction, or makes static content difficult to read.
- Use the project's shared reveal, transition, or storytelling components when appropriate.

## Accessibility

- Use semantic HTML before adding ARIA.
- Maintain a logical heading order with one `h1` per page.
- Ensure controls have accessible names and visible focus states.
- Do not rely on color alone to communicate status or meaning.
- Keep tap and pointer targets at least 44 by 44 pixels where practical.
- Do not make functionality depend on hover.
- Use real links for navigation and buttons for actions.
- Keep dialogs, menus, forms, and custom controls keyboard accessible.
- Associate form errors with their fields and announce important state changes.
- Preserve browser zoom and do not restrict user scaling.
- Test keyboard navigation and common screen-reader semantics.

## SEO

SEO requirements apply to every public route.

- The production origin is `https://lukasstinson.com`.
- Search content should establish Lukas Stinson as a software consultant who builds, connects, and maintains practical systems for small businesses, supported by relevant automation, integration, cloud, data, and AWS experience.
- Every indexable page must export unique `metadata` or `generateMetadata`.
- Titles should clearly identify the page and product or service.
- Descriptions should be approximately 120-160 characters and written as useful search snippets.
- Configure a production `metadataBase`.
- Add a self-canonical URL to every indexable route.
- Keep route-specific canonical and Open Graph metadata out of the root layout.
- Public pages should be indexable by default.
- Use `noindex` only for intentional non-search pages and document each exception.
- Never block CSS, JavaScript, images, or required Next.js assets in `robots.txt`.
- Add indexable pages to `app/sitemap.ts` and remove deleted or noindexed routes.
- Ensure `app/robots.ts` points to the production sitemap.
- Render key headings, summaries, product information, FAQs, and article content as real server-rendered HTML.
- Do not place essential copy only in images, canvas, client-side state, dialogs, or post-interaction UI.
- Use `next/link` or a real `<a href>`. Do not use click-only navigation or `href="#"`.
- Use descriptive link text.
- Use `data-nosnippet` only for decorative, repetitive, or UI-heavy content that should not appear in search snippets.
- Place the strongest visible summary early in the page body.
- Add accurate JSON-LD when applicable, such as `Organization`, `Product`, `Article`, `BreadcrumbList`, `LocalBusiness`, or `Place`.
- Structured data must match visible content. Do not fabricate ratings, reviews, prices, or availability.
- Provide social sharing images for important public pages.
- Use `notFound()` for missing records and pages.
- Use permanent redirects for moved content.
- Avoid duplicate content and soft 404 responses.

After changing a public page, verify the rendered HTML contains:

- The expected title and description
- A self-canonical URL
- One `h1`
- The primary visible content
- A sitemap entry when indexable

## Responsive and browser support

- Support the current Chrome, Safari, Firefox, and Edge releases.
- Support iOS Safari, Chrome for Android, Samsung Internet, and common in-app browsers.
- Test from 320px through wide desktop layouts, plus portrait and landscape orientations.
- Build mobile-first and add larger breakpoint enhancements progressively.
- Build responsive composition with Tailwind breakpoint utilities. Add a global custom property only when a value is shared by behavior and presentation, such as a sticky-header offset.
- Nothing should overflow horizontally, get clipped, or require pinch zoom.
- Use `dvh` or `svh` for full-height layouts where supported.
- Account for safe-area insets near device edges.
- Use pointer events instead of mouse-only event handlers.
- Do not use an unsupported browser feature without a verified fallback.
- Respect touch scrolling, momentum scrolling, and native zoom.
- Do not trap page scrolling in embedded widgets or overlays.
- Keep mobile performance in mind: optimize images, minimize client JavaScript, and avoid layout shift.

## Testing and verification

Run the narrowest checks that cover the change, then expand when necessary.

- Run TypeScript validation with `npx tsc --noEmit`.
- Run ESLint with `npm run lint`, narrowing to changed files when practical.
- Run `npm run build` for release-level Next.js and metadata validation.
- Audit changed components for text sizes below `text-xs`, unapproved font changes, and new global component-selector blocks.
- Add focused tests for new behavior and edge cases.
- Run relevant unit, integration, and end-to-end tests.
- Validate changed pages in real browsers at 320px, 390px, 768px, and 1280px.
- Check both Chrome and Safari.
- Test keyboard navigation, forms, loading states, empty states, and error states.
- Verify mobile image sizing, LCP behavior, layout stability, and horizontal overflow.
- If generated Next.js types are stale after a route change, clear the build cache and restart Next.js before trusting type errors.
- Update directly related documentation when configuration or integrations change.
- Treat top-of-file comments that link to documentation as maintenance requirements. Before changing the corresponding feature, read the linked documentation; update it in the same change whenever behavior, configuration, events, or integration details change.
- When a feature has maintained documentation, add a concise top-of-file documentation link to each primary implementation entry point so future changes are routed back to that documentation.