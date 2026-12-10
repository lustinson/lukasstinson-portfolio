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

## Scripts

```bash
npm run dev    # Start the development server
npm run build  # Create a production build
npm start      # Run the production build
npm run lint   # Run ESLint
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
