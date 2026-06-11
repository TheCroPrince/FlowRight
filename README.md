# FlowRight Demo

I built FlowRight as a fictional Plumbing & HVAC website demo for the Armatir portfolio.

The goal is a polished local-service business website that still makes it clear FlowRight is not an operating company. Forms are simulated, service content is demo content, and the deployed subdomain is configured for `noindex, nofollow`.

## Stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- Framer Motion
- Leaflet maps
- Vitest

## Project Structure

- `app/` - routes, metadata, sitemap, robots, and dynamic social images.
- `components/sections/` - reusable page sections for service-business layouts.
- `components/ui/` - shared primitives.
- `data/` - service, location, testimonial, financing, and blog content.
- `lib/` - schema helpers, form validation, and utility functions.
- `public/brand/` - project media assets.

## Local Development

```bash
npm install
npm run dev
```

Useful checks:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Deployment

Target domain:

```txt
https://flowright.armatir.com
```

I intentionally block the standalone demo from search indexing:

- `app/robots.ts` disallows all crawlers.
- `app/sitemap.ts` returns an empty sitemap.
- Global metadata sets `noindex, nofollow`.

No environment variables are required for this build.
