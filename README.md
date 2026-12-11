# Lukas Stinson Portfolio

Personal software consultancy portfolio for Lukas Stinson, covering custom software, integrations, automation, data systems, practical AI, selected work, experience, and qualifications.

Live site: [lukasstinson.com](https://lukasstinson.com)

## Requirements

- Node.js 26.14.0
- npm 11.21.3

The required versions are defined in [`.nvmrc`](.nvmrc) and [`package.json`](package.json).

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Copy `.env.example` to `.env.local` before testing the contact form and provide
the server-side Resend configuration described under [Contact](#contact).

## Scripts

```bash
npm run dev           # Start the development server
npm run build         # Create a production build
npm start             # Run the production build
npm run lint          # Run ESLint
npm run test:contact  # Run contact route and protection tests
```

## Stack

- Next.js 16.5.1
- React 19.2.3
- TypeScript
- Tailwind CSS 4
- Vercel Analytics

## Styling

- Tailwind CSS 4 utilities are the primary styling layer.
- `app/globals.css` contains theme tokens, document-level base behavior, reveal
  state, and reduced-motion handling. Component layout does not belong there.
- Shared presentation primitives and classes live in `components/ui.tsx`.
- Use Space Grotesk through Tailwind's `font-sans` token and the standard
  Tailwind monospace stack through `font-mono`. `text-xs` (12px) is the minimum
  supported visible text size.
- Prefer standard Tailwind spacing and breakpoint values. Reserve arbitrary
  values for intrinsic dimensions and composition-specific proportions.

## SEO

Production SEO defaults and the shared identity configuration live in `lib/site.ts`.
The homepage owns its canonical URL, page-specific metadata, social card metadata,
and JSON-LD in `app/page.tsx`. Static case studies are generated from shared
project and case-study content and have route-specific metadata in
`app/work/[slug]/page.tsx`. Update `app/sitemap.ts` when adding an indexable route,
and keep `app/robots.ts` pointed at the production sitemap without blocking
required Next.js assets.

## Contact

- [Email](mailto:stinser01@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/lukasstinson422/)
- [GitHub](https://github.com/lustinson)

The website contact form posts to a Next.js Route Handler and delivers inquiries
through Resend. Complete these steps before testing delivery:

1. Add and verify `lukasstinson.com` in Resend using the DNS records provided by
   Resend.
2. Create a Resend API key with sending permission.
3. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`.
4. Confirm `CONTACT_FROM_EMAIL=contact@lukasstinson.com` and
   `CONTACT_TO_EMAIL=stinser01@gmail.com`.
5. Add the same three variables to the Vercel Preview and Production
   environments.

All three variables are server-only. Never give them a `NEXT_PUBLIC_` prefix or
commit a real API key.

The route applies an 8 KB streamed body limit, field validation, a honeypot, and
four requests per trusted client IP per 60 seconds. The limiter is intentionally
in memory and is best-effort on Vercel because serverless instances do not share
memory. Add shared storage and/or CAPTCHA protection if abuse becomes material.
