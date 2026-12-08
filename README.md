# Lukas Stinson Portfolio

Personal portfolio for Lukas Stinson, covering work experience, projects, education, certifications, and contact links.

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

## SEO

Production SEO defaults and the shared identity configuration live in `lib/site.ts`.
The homepage owns its canonical URL, page-specific metadata, social card metadata,
and JSON-LD in `app/page.tsx`. Update `app/sitemap.ts` when adding an indexable
route, and keep `app/robots.ts` pointed at the production sitemap without blocking
required Next.js assets.

## Contact

- [Email](mailto:stinser01@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/lukasstinson422/)
- [GitHub](https://github.com/lustinson)
