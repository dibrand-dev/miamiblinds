# Miami Blinds

Website for Miami Blinds: custom plantation shutters, roller shades, motorized shades and blinds in Miami-Dade, Broward and Palm Beach counties.

Project rules for contributors and for Claude are in [CLAUDE.md](./CLAUDE.md).

## Stack

Next.js (App Router, TypeScript strict), server-rendered, deployed on Vercel. Content panel backed by Supabase (to be added).

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

- `npm run typecheck`, `npm run lint`, `npm run build`
- `npm run test:redirects` checks every old URL (301) and the 22 public pages. Start the server first (`npm run build && npm start`) and run `BASE_URL=http://localhost:3000 npm run test:redirects`.

## Key points

- `trailingSlash: true`. Canonical host is `www`. The 22 URLs live in `src/config/routes.ts`; redirects from the old WordPress site in `src/config/redirects.ts`.
- Business data (phone, email, hours, social links) lives only in `src/config/site.ts`.
- The site is `noindex` until `SITE_INDEXABLE=true` (set at the cutover). Never set it on previews.
- Fonts are self-hosted in `src/fonts`.
