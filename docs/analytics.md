# Analytics

This document is the source of truth for analytics in this project. Read it
before adding, changing, or removing an analytics event.

The portfolio currently uses two analytics products:

- **PostHog** for page activity, autocaptured interactions, heatmaps, and
  explicitly named product events.
- **Vercel Analytics** for traffic and page-view reporting through the Vercel
  integration.

Neither integration should be extended with personally identifying form data.
The goal is to understand portfolio engagement and contact intent without
creating advertising profiles or recording visitors' inquiries.

## PostHog architecture

### Initialization

PostHog is initialized from the root-level
`instrumentation-client.ts` file:

- It imports `posthog-js` on the client.
- Initialization runs only when `NODE_ENV === "production"`.
- A missing or blank
  `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` leaves PostHog uninitialized and writes an
  explicit browser-console error.
- The token is a public PostHog project token, not a server secret.
- The client sends data through the same-origin `/ingest` path.

All named application events must use
`capturePostHogEvent()` from `lib/posthog-client.ts`. Do not import
`posthog-js` directly into components. The helper:

- Prevents custom events from firing in development and test builds.
- Provides one place to change production gating or event delivery.
- Calls `posthog.capture()` with the supplied event and properties.

Any server-side event implementation should be designed separately and
documented before it is added. The current implementation is client-only.

### Environment variables

Configuration templates live in `.env.example`.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` | Yes in production | Identifies the PostHog project receiving events |
| `NEXT_PUBLIC_POSTHOG_HOST` | Yes | Selects the PostHog ingestion region, normally `https://us.i.posthog.com` or `https://eu.i.posthog.com` |

Keep production values in the deployment environment. Do not commit real
environment files. The PostHog token is intentionally public to browser code;
server credentials must never be added with a `NEXT_PUBLIC_` prefix.

Preview deployments run with `NODE_ENV === "production"`. If a preview
environment has the same PostHog variables as production, it sends events to
that project. Use a separate preview project or intentionally omit the token
when preview traffic should not be included.

### Same-origin ingestion proxy

`next.config.ts` derives API and asset hostnames from
`NEXT_PUBLIC_POSTHOG_HOST` and rewrites:

- `/ingest/static/:path*` to the regional PostHog asset host
- `/ingest/array/:path*` to the regional array host
- `/ingest/:path*` to the regional PostHog API host

These rewrites exist only in production. `skipTrailingSlashRedirect` is also
production-only because PostHog makes trailing-slash API requests.

If the region host changes, update the environment value rather than adding
another hardcoded provider URL. The UI host used for PostHog links is selected
separately in `instrumentation-client.ts` from the US or EU hostname.

## PostHog automatic behavior

The client is initialized with the following behavior:

| Setting | Value | Meaning |
| --- | --- | --- |
| `cookieless_mode` | `always` | Avoid persistent cookie-based visitor tracking |
| `person_profiles` | `never` | Do not create individual person profiles |
| `respect_dnt` | `true` | Respect the browser's Do Not Track signal |
| `defaults` | `2026-08-30` | Pin the PostHog client defaults version used by this site |
| `disable_session_recording` | `true` | Do not record or replay browser sessions |
| `autocapture` | `true` | Capture supported click and interaction events automatically |
| `capture_pageview` | `history_change` | Capture the initial view and client-side history changes |
| `capture_pageleave` | `if_capture_pageview` | Capture leave events after a captured pageview |
| `capture_heatmaps` | `true` | Collect heatmap interaction data |

PostHog's automatic page and interaction events supplement the named events
below. Do not rely on autocapture alone for a business funnel. Use a named event
when a workflow, conversion, or reporting question is important enough to
remain stable across copy and markup changes.

### Contact-form exclusion

`components/contact-form.tsx` applies PostHog's `ph-no-capture` class to the
whole form. This deliberately prevents automatic capture inside the form,
including typed values and normal field/button interaction.

Only privacy-safe named events are emitted from the form. Keep this class if
the form is moved, split, or restyled. Removing it can expose form interaction
details through autocapture.

## Named PostHog events

Event names and property names are a public analytics contract. Preserve them
unless there is a dashboard, historical-data, and migration reason to make a
breaking change. Use snake case for event and property names.

### `contact_link_clicked`

Purpose: Measures clicks on the two intentional contact calls to action in the
site header.

Implementation: `components/site-header.tsx`

Properties:

| Property | Type | Values |
| --- | --- | --- |
| `link_type` | string | `form` |
| `source` | string | `header`, `mobile_navigation` |

This event does not cover every email, LinkedIn, hero, service, or footer link.
If those paths become part of a formal funnel, extend their named tracking with
additional source values instead of relying only on autocapture.

### `contact_form_started`

Purpose: Counts the first meaningful interaction with the contact form.

Implementation: `components/contact-form.tsx`

Properties: None

Trigger:

- The first pointer interaction inside the form.
- The first focus event captured by a field or control inside the form.
- Only once per mounted form visit, enforced with `hasStartedRef`.

The event is not a pageview and is not a submission attempt. Keyboard and
pointer users should produce equivalent starts.

### `contact_form_topic_selected`

Purpose: Identifies the inquiry category visitors choose without sending
message content.

Implementation:

- Manual selection in `components/contact-form.tsx`
- Service-card preselection dispatched through
  `components/contact-service-link.tsx`

Properties:

| Property | Type | Values |
| --- | --- | --- |
| `topic` | string | `general`, `automation`, `data`, `applications`, `ai`, `support` |
| `source` | string | `form`, `service_link` |

Manual form selection emits an event only when the selected value changes.
A service or ongoing-support link emits when the form receives a valid
`portfolio:contact-topic` custom event. The topic is copied from
`lib/contact-config.ts`; do not send the display label if the stable value is
available.

### `contact_form_submission`

Purpose: Measures completed form delivery attempts and outcomes.

Implementation: `components/contact-form.tsx`

Properties:

| Property | Type | Values |
| --- | --- | --- |
| `outcome` | string | `success`, `failure` |
| `status` | number | HTTP response status, or `0` for a network failure before a response |

The event fires after the `/api/contact` request receives a response. It also
fires with `status: 0` when `fetch` throws.

Current behavior intentionally does not emit a named event for browser-side
validation failures. Add such an event only if a privacy-safe field-level
reporting requirement is approved.

Never add these to this or another contact event:

- Name
- Email
- Organization
- Message
- Raw request body
- Honeypot value
- Server error details

The event may report an HTTP status but not response error text. The current
test suite asserts that form payload values are not directly added to
analytics properties.

### `project_case_study_clicked`

Purpose: Measures case-study entry from a portfolio project card.

Implementation:

- Static project markup: `components/project-showcase.tsx`
- Named click capture: `components/project-analytics-link.tsx`

Properties:

| Property | Type | Values |
| --- | --- | --- |
| `project` | string | Project slug, such as `dontbonk`, `dave`, or `8twelve-mortgage` |
| `source` | string | `homepage` |

Use the project's stable slug rather than its display name.

### `project_preview_clicked`

Purpose: Measures clicks on the large preview/image treatment that opens a
case study.

Implementation:

- Static project preview markup: `components/project-showcase.tsx`
- Named click capture: `components/project-analytics-link.tsx`

Properties:

| Property | Type | Values |
| --- | --- | --- |
| `project` | string | Project slug |

This is intentionally separate from
`project_case_study_clicked` so card presentation and call-to-action text can
be compared.

### `project_website_clicked`

Purpose: Measures outbound visits to a project's live website from the
homepage.

Implementation:

- Static project markup: `components/project-showcase.tsx`
- Named click capture: `components/project-analytics-link.tsx`

Properties:

| Property | Type | Values |
| --- | --- | --- |
| `project` | string | Project slug |
| `source` | string | `homepage` |

The case-study page's live-project and repository links do not yet emit named
events. If they are added later, use source values that distinguish `homepage`
from `case_study`.

### `case_study_progressed`

Purpose: Measures how far visitors move through each individual case study.

Implementation:

- Calculation and capture:
  `components/case-study-progress-tracker.tsx`
- Tracker placement: `components/case-study-view.tsx`
- Route scroll coordination:
  `components/smooth-scroll-link.tsx` and `lib/route-scroll.ts`

Properties:

| Property | Type | Values |
| --- | --- | --- |
| `project` | string | Project slug |
| `progress` | number | `25`, `50`, `75`, `100` |

Progress is calculated from the content area:

```text
visible_bottom = window.scrollY + window.innerHeight
read_progress = (visible_bottom - main_top) / main_height * 100
```

The result is clamped between 0 and 100. A scheduled `requestAnimationFrame`
avoids running the measurement for every raw scroll event. Checks run on:

- Component mount
- Scroll
- Resize
- Completion of a controlled route scroll reset

Each milestone is stored in a per-mount `Set`, so the same milestone is emitted
only once during that case-study view. Navigating away and reopening the case
study creates a new tracker and a new milestone set.

#### Route-transition safeguard

Same-page hash links retain their anchor URL and browser history while a
controlled `requestAnimationFrame` transition uses the document's scroll
padding. Modified clicks and links without a valid same-page target retain
normal browser behavior. For route changes, `SmoothScrollLink` uses
`router.push(..., { scroll: false })` and then animates the previous scroll
position toward the top. Without coordination, the newly mounted case study can
briefly calculate its progress at the old page's bottom position and falsely
emit its later milestones.

For a same-origin route change without a hash:

1. `smooth-scroll-link.tsx` sets
   `data-route-scroll-pending` on `document.documentElement`.
2. The case-study tracker sees that attribute and skips progress capture.
3. Scroll animations continue as before.
4. After the route reaches the top, the marker is removed.
5. `portfolio:route-scroll-complete` is dispatched.
6. The tracker rechecks the real starting position.

Preserve this coordination when changing custom navigation, route animation,
the tracker, or Next.js scroll behavior. Do not solve this with a fixed delay
without testing, because route and image timing can vary.

Route changes that already start at `scrollY = 0` clear the marker immediately
after the first route-ready check. Reduced-motion navigation uses the same
completion behavior without the scroll animation. A three-second transition
timeout also clears the marker so analytics cannot remain permanently blocked
after an interrupted route update.

The tracker measures viewport reach, not active reading time. A large viewport
or fast scroll can satisfy multiple milestones in a single update. That is
intentional; the event answers how far the case study became visible, not how
long a visitor spent reading.

### `credential_verification_clicked`

Purpose: Measures clicks that open the AWS credential verification page.

Implementation: `components/credential-verification-link.tsx`

Properties:

| Property | Type | Values |
| --- | --- | --- |
| `credential` | string | Stable credential ID, currently `aws-saa` |
| `source` | string | `homepage` |

The transparent link is positioned over the AWS badge and opens the Credly
URL from `lib/portfolio-data.ts` in a new tab. Preserve the original badge
appearance, meaningful image alt text, visible focus state, and accessible link
name.

## Vercel Analytics

Vercel Analytics is mounted once in `app/layout.tsx` with:

```tsx
<Analytics />
```

It provides Vercel's traffic and page-view reporting. The project does not
currently emit custom Vercel Analytics events. Do not duplicate the same named
business events into Vercel unless there is a reporting requirement that
cannot be served by PostHog.

The package is `@vercel/analytics`.

## Privacy and data rules

Analytics must never contain:

- Contact-form values or message text
- Names, email addresses, phone numbers, or free-form input
- Authentication or authorization data
- Environment values, tokens, or secrets
- IP addresses added manually
- Server exception messages
- User-entered URLs

Use stable identifiers and categorical values:

- Project slug instead of arbitrary project text
- Contact topic ID instead of a user message
- Credential ID instead of a display description
- HTTP status category/value without the response body

Do not disable cookieless mode, add person profiles, or enable session replay
without a privacy decision and updated user-facing disclosure. The footer in
`components/portfolio-home.tsx` currently tells visitors that PostHog and
Vercel Analytics measure visits and interactions and that sessions are not
recorded.

## Adding or changing an event

1. Confirm the user question the event will answer.
2. Search this document and the codebase for an existing event before creating
   one.
3. Capture the event from the smallest client boundary that owns the
   interaction.
4. Call `capturePostHogEvent()` from `lib/posthog-client.ts`; do not import
   `posthog-js` into presentation components.
5. Use a lowercase snake-case event name and stable primitive properties.
6. Send IDs/slugs and categories, not labels copied from arbitrary content.
7. Keep interaction data outside sensitive DOM regions marked
   `ph-no-capture`.
8. Avoid duplicate events for one user action. If autocapture is sufficient,
   prefer no custom event.
9. Add source properties when the same event can be triggered from multiple
   placements.
10. Update this event catalog, including trigger, properties, allowed values,
    and source file.
11. Add focused tests for privacy boundaries or edge conditions that can be
    validated statically or behaviorally.
12. Run the checks listed below.

Renaming an event loses continuity in existing PostHog queries. When renaming
is necessary, prefer a planned compatibility period or document the exact
historical boundary.

## Testing and verification

Named PostHog capture is production-gated, so interaction testing in the normal
development server will not send custom events through this helper.

Use:

```bash
npm run test:contact
npx tsc --noEmit
npm run lint
npm run build
```

For a production-mode interaction check:

```bash
npm run build
npm start
```

Then verify in browser developer tools or a non-production PostHog project:

- The first contact pointer or focus interaction sends one
  `contact_form_started`.
- Selecting a topic sends the stable topic and the correct source.
- Submission sends only `outcome` and `status`.
- Contact form field values never appear in request payloads sent to
  `/ingest`.
- Project interactions use the correct slug and source.
- Case-study milestones arrive once each in increasing reach order.
- Navigating with "Next case study" does not emit late milestones for the new
  page while the route is still scrolling to the top.
- The badge click sends `credential_verification_clicked` and opens the
  expected Credly URL.

Responsive verification for analytics changes should include 320px, 390px,
768px, and 1280px because large viewport height affects progress calculations.

## Known intentional gaps

These behaviors are currently covered only by generic page/autocapture data and
do not have named PostHog events:

- Hero and footer contact links
- Email and LinkedIn fallback links
- Service-detail and skill-detail expansions
- Live-project and repository links on case-study pages
- "Next case study" navigation
- Mobile-menu open/close interactions
- Case-study active reading time

Do not add these merely for coverage. Add a named event only when there is a
concrete reporting question and a stable property schema.
