# Miami Blinds — project rules for Claude

This repository is the website for **Miami Blinds** (custom shutters and shades, South Florida). The company name is "Miami Blinds" (never "Miami Blinds Window Treatments"). The site is in English.

## Isolation rules (highest priority)

1. **Pushes to `main` for the Miami Blinds project go only to `dibrand-dev/miamiblinds`.** Nothing from this project is ever pushed to any other repository, and nothing from any other project is ever pushed here.
2. **Never mix projects.** Do not copy code, migrations, environment variables, secrets, data or configuration between this project and any other Dibrand project (including KLIA and its landing).
3. Before every `git push`, run `git remote -v` and confirm the remote is `dibrand-dev/miamiblinds`. If it is not, stop and tell the user.
4. Push directly to `main`. Do not create preview or feature branches unless the user asks.
5. Only these external resources belong to this project:
   - GitHub: `dibrand-dev/miamiblinds`
   - Vercel: project `miamiblinds` (team `miamiblindsdev-4737`)
   - Supabase: project ref `gjaeikjhsolilhjeleur`
   Before any write to Vercel or Supabase (deploys, environment variables, migrations, SQL), verify the target is one of the above. If the target is anything else, stop and ask.
6. Never commit secrets. Keys and tokens are loaded by the user directly into Vercel or Supabase, and live in `.env.local` (gitignored) for local work.

## Project notes

- Stack: Next.js (server-rendered), deployed on Vercel, content panel backed by Supabase.
- Every page must be server-rendered and readable by search engines and AI assistants: one H1 per page, real text (not in images), JSON-LD, sitemap, canonicals.
- Design source: the Claude Design project (Homepage and internal pages). Follow the design pixel-perfect; do not invent UI decisions.
