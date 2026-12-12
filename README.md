# Real_Roem Creator Portfolio

![Front page of realroem.com](docs/front-page.webp)

A portfolio for [@Roem](https://www.youtube.com/@Roem), built with React, TypeScript,
Tailwind CSS, Vite, and framer-motion.

## Scripts

- `npm run dev` starts Vite locally.
- `npm run build` type-checks and builds the production bundle.
- `npm run lint` runs ESLint with strict TypeScript rules.
- `npm test` runs unit and component tests (`npm run test:e2e` for Playwright).
- `npm run format` formats the project with Prettier.

## Where things live

- `src/content/` — all text, numbers and links shown on the page.
- `src/sections/` — one file per page section.
- `src/components/` — reusable building blocks.
- `deploy/` — Dockerfile, Nginx config and the server's docker-compose reference.

## Search and AI discoverability

`npm run build` prerenders the page to static HTML (`scripts/prerender.mjs`) and generates
JSON-LD structured data and `/llms.txt` from `src/content` (see `src/seo.ts`).
`public/robots.txt` allows search and AI crawlers, and `public/sitemap.xml` lists the pages.
Update numbers in `channelStats` (`src/content/page.ts`) and everything else follows.

## Deployment

Production deployment notes live in [docs/deployment.md](docs/deployment.md).
