# Handoff — Scandic Digital website (`connect`)

Status as of 2026-10-16. Read `CLAUDE.md` first for commands and architecture; this file covers **where the work stands and what is left**.

---

## 1. Where things stand

| Item | State |
|---|---|
| Branch | `amila`, pushed to `origin/amila`; pull request open into `main` |
| Remote | `origin` → `https://github.com/amila1621/slit.git` |
| Working tree | clean |
| Checks | `npm run lint`, `npx tsc --noEmit`, `npm run build` all pass (build now fails on lint/type errors) |
| Live server | **none configured** — new server details to be added (see §5) |
| Known limitation | The in-memory rate limiter cannot both resist lock-out and resist bypass once 10,000 clients are tracked. Add nginx `limit_req` (or Redis) for real protection — see §5 |

### Commits from this round of work
| Commit | Summary |
|---|---|
| `c7be2462` | Earlier uncommitted July work: admin `middleware.ts`, `scripts/rotate-admin-password.ts`, tourism-consultation API, brand colour palette |
| `53284bcb` | Rebrand to **Scandic Digital**, Finnish-first copy, 4 core services, trust cleanup, all lint/type fixes |
| `1ab18f40` | Form rate limiting uses the trusted client IP; limiter memory capped |
| `0ecb7ed3` | Rate limiter groups IPv6 by /64 and never evicts active entries |
| `5001bc13` | When the limiter is full, evict non-blocking entries and let new clients through (replaces the shared overflow bucket) |
| `09067b26` | Mobile menu redesign, brand colour cleanup, GA CSP fix, About page "Two locations" section removed, service hero icons removed (see §2a) |

---

## 2. What changed (summary)

**Positioning.** Target client is **Finnish small businesses**. Four core services, each with its own page:

| Service | Route | Category id |
|---|---|---|
| Websites | `/[lang]/verkkosivut` | `website-development` |
| Brand & story | `/[lang]/brandi` | `brand-positioning` |
| Local SEO | `/[lang]/hakukoneoptimointi` (new) | `seo-optimization` |
| Business AI | `/[lang]/tekoaly` (new) | `ai-integration` |

IT support, consulting, system design and apps are secondary, listed on `/[lang]/muut-palvelut` (new). `it-tuki` and `digitaalinen-konsultointi` still exist but are out of the main nav.

**Trust.** All invented testimonials, case studies, metrics and "50+ businesses" claims were removed. Placeholder phone numbers, dead social links and the dead newsletter are gone. The admin login page no longer shows test credentials.

**Key files to know.**
- `src/config/site.ts` — every company detail (name, URL, email, phone, Y-tunnus, social, team). `null` = not shown. **Never put placeholder values here.**
- `src/data/caseStudies.ts` — real client stories only. Empty ⇒ `/tarinat` returns 404 and is hidden; adding one entry brings it back.
- `src/lib/i18n.ts` — all copy, FI/EN/SV. Finnish is the default (`/` → `/fi`). Missing keys fall back to English.
- `src/data/servicePackages.ts` — packages, `coreCategoryIds`, `categoryRoutes`, `getStartingPrice`.
- `src/lib/formatPackage.ts` — localizes package prices/timelines (`2 500–4 500 €`, `3–4 viikkoa`).
- `src/components/services/ServiceLandingPage.tsx` — shared layout for the SEO and AI pages (`seo.*` / `ai.*` keys).

### 2a. Latest round (`09067b26`)

- **About page (`/tietoa`):** the "Two locations, one team" section (Finland / Sri Lanka cards) was removed because it read as untrustworthy; all `about.locations.*` keys are gone. The 3-question FAQ below it stays. Its answers still mention "the development team" and data processing outside the EU — honest and GDPR-relevant, but reword if the owner wants no hint of it.
- **Colour rules** (keep new code to these):
  - Primary button: `bg-brand-600 hover:bg-brand-700 text-white`. No inline `style={{backgroundColor}}` (it silently disables Tailwind hover).
  - Page hero: `bg-gradient-to-br from-brand-50 to-brand-100`. Closing CTA: `bg-gray-900` or `bg-gradient-to-r from-brand-600 to-brand-800` with a white `text-brand-600` button.
  - **Do not use brand-900 (`#0327CD`)** — the owner rejected it as the wrong colour. brand-800 (`#053FD0`) is close to it and still used in ~40 places (text, gradient ends); the owner has not yet decided whether to replace it too.
  - No Tailwind `blue-*` / hard-coded non-brand hex on the public site (admin still uses blue/purple/orange status colours — fine).
- **Google Analytics:** CSP `connect-src` now allows `*.google-analytics.com`, `*.analytics.google.com`, `*.googletagmanager.com` (GA4 regional endpoints). `GoogleAnalytics.tsx` does not load at all while `NEXT_PUBLIC_GA_MEASUREMENT_ID` is missing or the `G-XXXXXXXXXX` placeholder.
- **Mobile menu (`Navigation.tsx`):** full-height sheet under the header; large links with active state; Services opens as a two-column card grid with Heroicons (`icon` field on `serviceItems`; the 5th card spans both columns); pinned contact button + FI/EN/SV pill switcher; animated hamburger; scroll lock, Escape and resize-to-desktop close it. New i18n keys: `nav.menu.open`, `nav.menu.close`, `nav.language`. Desktop nav unchanged.
- **Service page heroes** (Websites, Brand, Consulting, SEO/AI landing): the icon beside the H1 was removed. Icons remain in the package section headers, homepage service cards, `/muut-palvelut`, and the `/it-tuki` hero badge.
- **Dev tip:** after structural JSX changes Turbopack's dev server sometimes keeps serving old SSR HTML ("Hydration failed" in console). Restart `npm run dev`.

### 2b. Launch prep

- **Email alerts:** `src/lib/notify.ts` emails each new contact / tourism-consultation submission via the Resend API (reply-to = the visitor). Needs `RESEND_API_KEY`, `NOTIFY_EMAIL_TO`, `NOTIFY_EMAIL_FROM` (sender on a Resend-verified domain); without them alerts are skipped with a warning and submissions are still saved.
- **SEO files:** `/robots.txt` (`src/app/robots.ts`), `/sitemap.xml` (`src/app/sitemap.ts`, FI/EN/SV with hreflang + published CMS content, revalidated hourly) and `/llms.txt` (`src/app/llms.txt/route.ts`, built from i18n + service data + `site.ts`). All need `NEXT_PUBLIC_SITE_URL` at build time; the sitemap is empty without it.
- **Dependencies:** `npm audit fix` (Next 15.5.28, next-auth 4.24.15, patched sharp/dompurify/undici etc.); unused `@auth/prisma-adapter` removed. Remaining production advisories: next-auth's bundled `@auth/core` (email-provider and v5 token code, not used here), `prisma` CLI (needs v7 major upgrade), `cookie` (low). Run `npm ci` on the server after syncing.

---

## 3. Owner TODOs before launch (blocking)

These are deliberately left empty or unconfirmed — **do not invent them**.

1. **Fill in `src/config/site.ts`:** domain is `scandicdigital.fi` (set `NEXT_PUBLIC_SITE_URL=https://scandicdigital.fi` on the server); still missing: email, phone, **Y-tunnus** (legally required on a Finnish business site), social URLs (optional), team names + photos.
2. **Confirm these promises in the new copy are true** (or edit them in `src/lib/i18n.ts`):
   - written fixed price before work starts
   - one contact person based in Finland
   - client owns the site and content
   - reply within one business day
   - sites and client data hosted in the EU
   - data processing agreement offered, and **EU standard contractual clauses** used for data handled in Sri Lanka
3. **Confirm AI package prices:** €1,500–3,500 (customer service assistant) and €3,500–8,000 (automation).
4. **Native-speaker proofread** of the Finnish and Swedish copy (drafted, not reviewed).
5. **GA4 measurement ID:** set the real `NEXT_PUBLIC_GA_MEASUREMENT_ID` in `.env.local` (dev) and on the server, then rebuild — it is baked in at build time. Until then analytics is off.
6. **Resend:** verify the domain in Resend and set `RESEND_API_KEY`, `NOTIFY_EMAIL_TO`, `NOTIFY_EMAIL_FROM` on the server, or nobody is notified of new inquiries (see §2b).

---

## 4. Known gaps (not blocking, not yet done)

- **Legal pages** (`privacy`, `terms`, `cookies`) are English-only hard-coded text and need review + Finnish/Swedish versions.
- **`/it-tuki`** body is English-only hard-coded text and promises a "Seasonal Readiness Guarantee", 24/7 support and a 30-minute response. Keep only if actually offered. The `it_support.*` i18n keys are unused.
- **Swedish IT-support packages** have no translations (37 keys); they fall back to English.
- **`?service=` query param** on contact links is ignored by the contact form (pre-existing).
- **`ContentEditor`** (admin) can only create content; edit mode is not implemented.
- **`src/components/forms/TourismConsultationForm.tsx`** is not rendered anywhere (its API route exists).
- Seeded admin account is still `admin@connect.fi` (changing it would lock out the live admin). Optional follow-up.
- If the admin password was ever `admin123` on the live server, **rotate it** (`scripts/rotate-admin-password.ts`).

---

## 5. Deploying to the live server

**Server: a shared Hetzner VPS (chosen, not yet deployed to).** Checked on 2026-10-16. **Never commit IP addresses, hostnames, server IDs, SSH details, private keys, tokens or `.env*.local` files** (even though the repo is private). The server's address and access details are kept outside the repo; ask the owner.

| | |
|---|---|
| Size | Hetzner `cpx12`: 1 vCPU, 2 GB RAM, 40 GB disk (~25 GB free), 2 GB swap (`/swapfile`, in `/etc/fstab`, `vm.swappiness=10`, added 2026-10-16) |
| OS / runtime | Ubuntu, kernel 6.8, Docker 29.8 with compose |
| App directory | `/opt/scandic-digital` (created, empty) |
| Reverse proxy | **shared:** another project's nginx container owns ports 80/443; host nginx is inactive |

The server is **shared with other projects** (9 containers, two Postgres databases, Redis). At the check about 1.1 GB RAM was used and ~740 MB available, CPU near idle. Port 3000 is free.

Capacity verdict: **enough to run the site, not to build it.** The standalone Next.js server needs roughly 150–250 MB and SQLite adds no extra container. `docker compose up --build` and the `tools` service (builder image) need 1.5–2 GB+ and would likely run out of memory and take other projects' containers down. Rules for this server:

- Only `docker compose pull && docker compose up -d`; never `--build` and never `npm run build` on the server.
- Swap (2 GB) is in place; keep it. `docker-compose.yml` caps the `app` service at `mem_limit: 384m`.
- Run seed/password scripts locally against a copy of the DB, or only with swap enabled.
- HTTPS and the domain go through the existing nginx container: add a server block for `scandicdigital.fi` plus a certificate. A proxy inside a container cannot reach the compose file's `127.0.0.1:3000` binding (the host's loopback), and binding the Docker bridge address would let every container on it bypass nginx and spoof `X-Forwarded-For`. Instead, on the server only, create a `docker-compose.override.yml` next to `docker-compose.yml` (gitignored; compose loads it automatically) that joins `app` to the nginx container's network under an alias, then `proxy_pass http://scandic-digital:3000`:

  ```yaml
  services:
    app:
      networks:
        default: {}
        proxy:
          aliases: [scandic-digital]
  networks:
    proxy:
      external: true
      name: <the nginx container's network>   # docker inspect <nginx container>
  ```

  Keep the `X-Forwarded-For` header below. That nginx belongs to another project, so test its config (`nginx -t`) before reloading — a mistake takes that project offline too.
- Upgrade (e.g. to a 4 GB type) if traffic grows or available RAM stays under ~300 MB.

**Deployment status (2026-10-16): first deploy is manual, then CD.** Every update after the first deploy is meant to go through a CD job in `docker.yml`. That job backs up the DB, pulls the image by digest, restarts it, and runs a health check with automatic rollback (see the CD item below). It would use a dedicated deploy user and key, a GitHub `production` environment, and the workflow's `GITHUB_TOKEN` for the GHCR login on each run.

- [x] 2 GB swap added; `/opt/scandic-digital` created (empty).
- [x] `docker-compose.yml`: `mem_limit: 384m`, port on `127.0.0.1:3000`.
- [x] **GHCR login on the server (2026-10-16).** The `ghcr.io/amila1621/slit` package is **private**. The server is logged in with a **classic** PAT named `scandic-server-ghcr-pull` (`read:packages` only, 90-day expiry, so it expires around 2027-01-14), stored in `/root/.docker/config.json`. `docker pull ghcr.io/amila1621/slit:latest` works. It was logged in from the owner's Mac without showing the token: `pbpaste | ssh <server> 'docker login ghcr.io -u amila1621 --password-stdin'`. Once CD logs in per run with `GITHUB_TOKEN`, revoke this token on GitHub and run `docker logout ghcr.io` on the server.
- [x] `/opt/scandic-digital/` has `docker-compose.yml` and `.env.production.local` (mode 600). `NEXTAUTH_URL` is set, and `NEXTAUTH_SECRET` was generated on the server and has never left it.
- [ ] Fill `RESEND_API_KEY`, `NOTIFY_EMAIL_TO` and `NOTIFY_EMAIL_FROM` in that env file (owner, see §3.6). The sender domain must be verified in Resend. Until then form submissions are still saved, but no email alert is sent.
- [x] The server-only `docker-compose.override.yml` joins the shared nginx network with the alias `scandic-digital`. First `docker compose up -d app` done on 2026-10-16: the container is healthy, `/fi` returns 200 from inside the nginx container (`http://scandic-digital:3000`), and it uses about 135 MB of RAM.
- [ ] Create the admin user. The owner types the password, and it never goes in chat or the repo.
- [x] **Live on 2026-10-16.** DNS is at Zoner: the A records for `@` and `www` now point to the server, and MX/SPF are unchanged (mail stays at Zoner). Blocks marked `# BEGIN/END scandicdigital.fi` were added to the shared `nginx.conf`. They proxy to `http://scandic-digital:3000` through a variable with `resolver 127.0.0.11`, so nginx still starts when our container is down. Backups are saved as `nginx.conf.bak-scandic-*`. The Let's Encrypt certificate is ECDSA (webroot `/var/www/certbot`) and renews through the host's `certbot.timer`, with a reload hook. HSTS is currently sent twice (app and nginx); drop the nginx `add_header` next time that file is edited.
- [x] **CD set up on 2026-10-16.** Pushes to `main` build the image and then run the `deploy` job (`docker.yml`). That job runs in the GitHub environment `production`, which allows only the `main` branch, with secrets `DEPLOY_HOST`, `DEPLOY_SSH_KEY` and `DEPLOY_KNOWN_HOSTS`.
  - It connects to the server as user `deploy`, which is in the `docker` group, has its password locked, and whose key is in `authorized_keys` as `restrict,command="/opt/scandic-digital/deploy.sh"`. So the key can only run that script.
  - `docker/deploy.sh` takes `sha256:<digest> <actor>`, where the digest is the build job's `steps.build.outputs.digest`, so the server runs exactly the image CI built. It also takes the job's `GITHUB_TOKEN` on stdin. It backs up the DB with `VACUUM INTO` to `/opt/scandic-digital/backups/` (keeps the last 14), logs in to GHCR, pulls `ghcr.io/amila1621/slit@sha256:…`, logs out, and writes `APP_IMAGE=<that reference>` to `.env`. The `image:` line in `docker-compose.yml` reads it. Then it runs `up -d` and health-checks `/robots.txt` and `/fi`, both directly and through nginx. On failure it saves the last 100 app log lines to `backups/deploy-failure-*.log` on the server (only the path goes to CI, since logs can hold form data), restarts the previous image (tagged `:rollback`), and exits non-zero. The DB is not restored automatically; the backup path is printed in the log.
  - `/opt/scandic-digital` is root-owned. `deploy` owns only `.env`, `.env.production.local`, `.deploy.lock` and `backups/`.
  - **When `docker/deploy.sh` changes, copy it to the server by hand** (`scp` it, then `chown root:root` and `chmod 755`). CD does not update the script it runs.
  - **Manual deploy or rollback** as root in `/opt/scandic-digital`: set `APP_IMAGE=ghcr.io/amila1621/slit@sha256:<digest>` (or `:sha-<commit>`, `:rollback`) in `.env`, then run `docker compose pull app && docker compose up -d app`. The digest of each run is printed in the Actions log.
- [ ] After the first successful CD run, revoke the `scandic-server-ghcr-pull` PAT on GitHub and run `docker logout ghcr.io` as root on the server.

**Docker (recommended).** The image is built by GitHub Actions (`.github/workflows/docker.yml`) on every push to `main` and published as `ghcr.io/amila1621/slit:latest` (plus a `sha-…` tag per commit), so the server never builds. On the server (Docker + compose plugin, nginx in front):

```bash
# once: copy docker-compose.yml to the server, create .env.production.local next to it with
#   NEXTAUTH_URL=https://scandicdigital.fi
#   NEXTAUTH_SECRET=<openssl rand -base64 32>
#   RESEND_API_KEY=...  NOTIFY_EMAIL_TO=...  NOTIFY_EMAIL_FROM=...
# and log in to the registry if the package is private:
#   echo <token with read:packages> | docker login ghcr.io -u <github-user> --password-stdin

docker compose pull && docker compose up -d          # deploy / update
docker compose logs -f app                           # logs
# first deploy only - create the admin (tools image is built on the server, or run the seed locally against a copied DB):
docker compose run --rm -e SEED_ADMIN_PASSWORD='...' tools npx tsx prisma/seed.ts
# back up the database (do this before every update)
docker compose cp app:/app/data/app.db ./app.db.backup-$(date +%F)
# roll back: APP_IMAGE=ghcr.io/amila1621/slit:sha-<commit> docker compose up -d
```

The database lives in the `site-data` volume, so redeploys never touch it. On start the container runs `prisma db push`; a schema change that would lose data makes it stop instead (back up, then resolve by hand). The `tools` service builds the full builder image, which needs ~2 GB RAM, so on a 1 GB server prefer running admin scripts elsewhere or add swap first. To move the existing data in, copy the old `dev.db` into the volume: `docker compose cp ./dev.db app:/app/data/app.db && docker compose restart app`.

`NEXT_PUBLIC_SITE_URL` / `NEXT_PUBLIC_GA_MEASUREMENT_ID` are baked into the image: set them as GitHub repository **variables** (Settings → Secrets and variables → Actions → Variables) and re-run the workflow when they change.

Requirements and lessons that apply to any server:

- **Node 22**, a reverse proxy (e.g. nginx) in front of `npm run start`, and a process manager or container so the app restarts on reboot.
- **Never overwrite the live SQLite database.** When syncing code, exclude `*.db`, `*.db-journal`, `.env`, `.env*.local`, `node_modules/`, `.next/`, `.git/`. A blind `rsync --delete` would replace the live `prisma/prisma/dev.db` (real contact submissions and the admin account) with the local copy.
- **Back up the live database first** (copy `prisma/prisma/dev.db` with a date suffix).
- Build steps on the server: `npm ci`, `npx prisma generate`, `npm run build` (fails on lint/type errors by design), then restart the app.
- On a small instance (1 GB RAM) build with `NODE_OPTIONS="--max-old-space-size=1536"` and swap enabled, or build elsewhere (e.g. in CI) and ship the result.
- Env on the server: everything in `.env.example`, plus `NEXTAUTH_SECRET` (`openssl rand -base64 32`), `NEXTAUTH_URL=https://scandicdigital.fi` and `NEXT_PUBLIC_SITE_URL=https://scandicdigital.fi`, set **before** the build.
- Use a static IP before pointing DNS at the server, and add HTTPS (e.g. certbot).

**Reverse proxy requirement:** form rate limiting relies on the proxy appending the real client IP. With nginx the site config must contain:

```nginx
proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
```

Without it the limit can be bypassed.

The limiter (`src/lib/rateLimit.ts`) is in-memory and per-process: 5 requests/minute per IPv4 address or IPv6 /64, capped at 10,000 tracked clients. When the store is full, the oldest entries that are not blocking anyone are dropped (blocked clients stay blocked); if every tracked client is blocked, new visitors are let through untracked rather than locked out. This is best-effort: someone with thousands of addresses can get past it. For real protection add an nginx limit in front of the form endpoints, for example `limit_req_zone $binary_remote_addr zone=forms:10m rate=10r/m;` and `location ~ ^/api/(contact|tourism-consultation) { limit_req zone=forms burst=5 nodelay; proxy_pass http://scandic-digital:3000; ... }`, or move the limiter to a shared store such as Redis.

---

## 6. Verifying a change

```bash
npm run lint && npx tsc --noEmit && npm run build
npx next start -p 3005     # then open http://localhost:3005
```

Expected: `/` → `/fi`; nav shows Websites, Brand, Local SEO, Business AI, Other services; `/fi/tarinat` is 404 (until a case study is added); no "Silt Digital", `connect.fi` or `123 4567` anywhere in rendered pages; prices render as `alkaen 2 500 €` on `/fi`.

---

## 7. Suggested next steps

1. Owner fills in §3 items.
2. Review and merge the open PR (`amila` → `main`).
3. Set up the new server, record its details in §5, and deploy (back up the database and check the proxy config first).
4. Translate and review the legal pages; decide what to keep on `/it-tuki`.
5. Add the first real case study to `src/data/caseStudies.ts` when a client agrees.
