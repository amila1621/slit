# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing website + lightweight CMS/admin for **Scandic Digital** (formerly Silt Digital; the folder, package and seeded admin `admin@connect.fi` still use the old "Connect" name), a digital agency targeting **Finnish small businesses**. Next.js 15 App Router, React 19, TypeScript, Tailwind v4, Prisma on SQLite, NextAuth v4 (credentials). There is no test suite.

## Commands

```bash
npm run dev          # dev server (Turbopack) on :3000
npm run build        # production build (Turbopack)
npm run start        # serve production build
npm run lint         # eslint

npx prisma generate              # regenerate client after editing prisma/schema.prisma
npx prisma db push               # sync schema to SQLite (no migrations dir exists)
SEED_ADMIN_PASSWORD='…' npx tsx prisma/seed.ts   # seed admin user (admin@connect.fi) + content types
ADMIN_NEW_PASSWORD='…' npx tsx scripts/rotate-admin-password.ts  # rotate admin password (ADMIN_EMAIL optional)
npx tsc --noEmit                 # type-check without a full build

docker compose up -d --build     # production container (needs .env.production.local)
docker compose run --rm tools npx tsx prisma/seed.ts   # admin scripts against the container's DB
```

Env (`.env.local`): `DATABASE_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`; `RESEND_API_KEY`, `NOTIFY_EMAIL_TO`, `NOTIFY_EMAIL_FROM` for form-submission email alerts (`src/lib/notify.ts`; skipped with a warning if unset); `SEED_ADMIN_PASSWORD` for seeding. See `.env.example`.

## Architecture

### Localized public site — `src/app/[lang]/`
- `/` redirects to `/${defaultLanguage}` (`fi` — Finnish is the primary language; write Finnish copy first, then EN/SV). Supported languages: `FI`, `EN`, `SV` (`src/types/database.ts`).
- Language codes in URLs are lowercase; internally they are uppercase (`getLanguageFromCode` in `src/lib/i18n.ts` normalizes and falls back to the default).
- Route folder names are **Finnish slugs** shared across all languages (`verkkosivut`, `brandi`, `hakukoneoptimointi`, `tekoaly`, `muut-palvelut`, `digitaalinen-konsultointi`, `it-tuki`, `metodimme`, `tarinat`, `tietoa`, `yhteystiedot`). `Navigation.tsx` and `Footer.tsx` build links from these; category → route mapping lives in `categoryRoutes` (`src/data/servicePackages.ts`).
- All UI strings live in one large dictionary in `src/lib/i18n.ts` (`translations[LANG][key]`, flat dotted keys). Server components call `t(key, language)`; client components use `useLanguage()` / `useTranslation()` from `src/contexts/LanguageContext.tsx`, provided by `[lang]/layout.tsx`. When adding a string, add it for all three languages. A missing key falls back to English, then renders the raw key — never rely on `t(...) || fallback`, since `t` never returns an empty string. The admin UI is English-only.
- **Positioning:** four core services (`coreCategoryIds`: websites, brand, local SEO, business AI), each with its own page and shown in `ServicesOverviewSection` on the homepage with a starting price from `getStartingPrice`. IT support, consulting, system design and apps are secondary and listed on `muut-palvelut`. Local SEO and AI pages are rendered by the shared `components/services/ServiceLandingPage.tsx` from `seo.*` / `ai.*` keys.
- Package `investment`/`timeline`/`ongoingOption` strings in `servicePackages.ts` are English and are localized at render time by `src/lib/formatPackage.ts` (e.g. `'€2,500 - €4,500'` → `2 500–4 500 €`). Keep new values in the same formats. Package names/descriptions/features come from `package.<id>.*` i18n keys.
- `[lang]/[slug]/page.tsx` is the catch-all for CMS content: looks up a `PUBLISHED` `Content` row by `(slug, language)` and renders via `components/content/ContentRenderer` (dispatches to Page/Blog/Service renderers by content type).

### CMS / admin — `src/app/admin/`
- Protected at the edge by `src/middleware.ts` (JWT role must be `ADMIN` or `EDITOR`); login page is `/admin/kirjaudu`. Admin pages also do client-side `useSession` redirects.
- Admin routes exist twice: English (`admin/content/{pages,blog,services}`) and Finnish (`admin/sisalto/{sivut,blogi,palvelut}`) — near-duplicate pages sharing `components/admin/*`. Changes usually need to be applied to both.
- `ContentEditor` only supports creating content: its `mode: 'edit'` / `contentId` props exist but nothing loads or updates an existing item yet.
- The editor form uses Zod 4 + react-hook-form; because `contentSchema` has defaults, `useForm` takes separate input/output types (`useForm<z.input<typeof contentSchema>, unknown, ContentFormData>`).
- Content API: `src/app/api/content` and `api/content/[id]` (session + role checks via `getServerSession(authOptions)`, Zod `contentSchema` from `src/lib/validations.ts`).

### Company details and honesty rules
- All company details (name, URL via `NEXT_PUBLIC_SITE_URL`, email, phone, Y-tunnus, social links, team) come from `src/config/site.ts`. Unknown values are `null` and simply are not rendered — **never put placeholder or invented values there or in copy.**
- Client case studies live in `src/data/caseStudies.ts`. Only real projects with client permission; while the list is empty, `/[lang]/tarinat` returns 404 and is hidden from nav/footer. Do not add testimonials, client counts or results that cannot be backed up.

### Data layer
- Prisma client singleton: `src/lib/database.ts` (`prisma`). Auth config: `src/lib/auth.ts` (`authOptions`, JWT sessions, bcrypt).
- SQLite has no enums or JSON: enum-like fields are plain strings (valid values are TS unions/constants in `src/types/database.ts`), and `Content.data` / `ContentType.fields` / `ContactSubmission.data` are JSON **strings** — `JSON.parse`/`JSON.stringify` at the boundary.
- Parsed `Content.data` is typed as `ContentFields` (`src/types/database.ts`): one interface covering page, blog and service fields, all optional because the JSON is admin-authored. Renderers must guard every field; add new CMS fields there rather than reaching for `any`.
- Use Prisma's generated types for dynamic queries (`Prisma.ContentWhereInput`, `Prisma.ContentUncheckedUpdateInput`), not `any`.
- `DATABASE_URL="file:./prisma/dev.db"` is resolved relative to `prisma/schema.prisma`, so the live DB is actually `prisma/prisma/dev.db` (the top-level `prisma/dev.db` is stale).
- Service packages are **static data** in `src/data/servicePackages.ts`, served by `api/service-packages`, not stored in the DB.

### Public form endpoints
- `api/contact` and `api/tourism-consultation` validate with inline Zod schemas and use `checkRateLimit` from `src/lib/rateLimit.ts` (in-memory, per-process). Zod is v4: validation errors are on `error.issues` (not `.errors`).
- Any CMS HTML rendered with `dangerouslySetInnerHTML` must go through `sanitizeHtml` (`src/lib/sanitize.ts`).

### Cross-cutting
- Security headers and CSP are set in `next.config.ts`; adding a new third-party script/origin requires updating the CSP there.
- CI (`.github/workflows/ci.yml`, GitHub Actions, Node 22) runs `npm ci`, `prisma generate`, lint, `tsc --noEmit` and `npm run build` on pushes to `main`/`amila` and on pull requests, with dummy env values and no `.env.local`, so the build must not depend on real secrets.
- `npm run build` runs ESLint and the type-checker and fails on errors, so keep `npm run lint` and `npx tsc --noEmit` clean before deploying. Lint currently passes with zero warnings; keep it that way.
- Use `next/image` for local/known images. The CMS renderers (`components/content/*`) intentionally keep `<img>` with an `eslint-disable-next-line @next/next/no-img-element` comment, because editors can enter image URLs from any host and `next/image` would need each host in `remotePatterns`.
- In JSX text, write quotes and apostrophes as `&quot;` / `&apos;` (`react/no-unescaped-entities` is an error).
- Image paths are case-sensitive in production (Linux), e.g. `/images/Create.png`.
- The privacy/terms/cookie pages use `legal.*` i18n keys (shared hero in `components/legal/LegalHero.tsx`) and the `it-tuki` page uses `itpage.*` keys; `{name}` in those strings is replaced with `site.name`.
- Cookie consent (`contexts/CookieConsentContext.tsx`, `components/cookies/*`) gates Google Analytics loading.
- Every page under `[lang]/` must set `alternates: localizedAlternates(lang, '<route>')` (`src/lib/seo.ts`) in its own `generateMetadata` (client-component pages do it in a sibling `layout.tsx`, see `metodimme`/`tietoa`). The `[lang]` layout deliberately sets no canonical: it cannot know the path, and a layout canonical would point every page at the home page. Titles get `| Scandic Digital` from the layout template, so don't add the site name to page titles.
- `src/app/robots.ts`, `src/app/sitemap.ts` and `src/app/llms.txt/route.ts` need `NEXT_PUBLIC_SITE_URL` for absolute URLs (the sitemap is empty without it). When adding a public route under `[lang]/`, add it to `staticRoutes` in `sitemap.ts` (and to `llms.txt` if it matters).
- Path alias `@/*` → `src/*`.

## Deployment

Production runs as a Docker container: `Dockerfile` (Next.js `output: 'standalone'`, Node 22, non-root, `docker/entrypoint.sh` runs `prisma db push` then `node server.js`) and `docker-compose.yml` (SQLite on the named volume `site-data` at `/app/data/app.db`, port bound to `127.0.0.1:3000` for nginx, `mem_limit: 384m`, runtime secrets from `.env.production.local`, a `tools` profile for seed/password scripts). `.github/workflows/docker.yml` publishes `ghcr.io/amila1621/slit` on pushes to `main`/tags; `NEXT_PUBLIC_*` values are build args (repo variables), so changing them needs a new image. **Pushing to `main` deploys to production**: the workflow's `deploy` job (GitHub environment `production`, secrets `DEPLOY_HOST`/`DEPLOY_SSH_KEY`/`DEPLOY_KNOWN_HOSTS`) SSHes as the `deploy` user, whose key is pinned to `/opt/scandic-digital/deploy.sh` (source: `docker/deploy.sh`, copied to the server by hand when it changes). That script backs up the DB with `VACUUM INTO` to `backups/`, pulls the image **by the digest the build job produced** using the job's `GITHUB_TOKEN`, writes `APP_IMAGE=ghcr.io/amila1621/slit@sha256:…` to `.env` (compose's `image:` reads it), health-checks, and rolls back to the previous image on failure; failure logs stay on the server, not in CI. The server is a shared Hetzner VPS (1 vCPU / 2 GB + 2 GB swap, other projects' containers on it), live at `https://scandicdigital.fi` since 2026-10-16; deploy rules are in `HANDOFF.md` §5. Only pull the published image there (never `--build`, `npm run build` or the `tools` builder image). Its ports 80/443 belong to another project's nginx container, reached through a server-only, gitignored `docker-compose.override.yml` that joins that container's network. **Never commit IP addresses, hostnames, server IDs, SSH details or credentials** to the repo, even though it is private. Never overwrite the live SQLite database when deploying: exclude `*.db`, `*.db-journal`, `.env*.local`, `node_modules`, `.next` when syncing, and back the database up first.

## Reference docs

`Docs/` holds planning documents (strategy, architecture, service packages). They describe the original plan (e.g. Next.js 14, Postgres) and are not authoritative about the current implementation.
