# SVNIT Lost & Found

A campus noticeboard built with Next.js, TypeScript, CSS Modules and PostgreSQL. A separate Python process evaluates item descriptions with TF-IDF and cosine similarity.

**Phase 1 is a development foundation.** The home page searches and filters six fictional reports. It does not expose live student data. Authentication, persistent reporting, uploads, claim handover, automatic recommendations and moderation are scheduled for subsequent feature branches.

## Start from a fresh clone

Until the foundation merges, clone the reviewed feature branch using the branch selector on GitHub. After merge use `main`. Run the following in the repository root.

Install Node.js 26, pnpm 10.32.1, uv, and Docker with Compose v2. Start Docker Desktop in Linux container mode on Windows. Python 3.14 is pinned for the matcher and uv can provision it.

```sh
npm install --global pnpm@10.32.1
pnpm install --frozen-lockfile
pnpm run setup:local
pnpm dev
```

Open [localhost:3000](http://localhost:3000). To try just the sample board, skip the setup step. The readiness endpoint will report unavailable until the database is up and migrated.

The local setup command creates a private root `.env` from the example if absent, starts PostgreSQL, Mailpit and SeaweedFS, prepares a private bucket, syncs Python packages, runs migrations and seeds categories and locations. It preserves an existing `.env`. Use local credentials only. The checked-in Compose credentials are public test values.

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start Next.js with hot reload |
| `pnpm matcher` | Score the shared earphone fixture offline |
| `pnpm check` | Lint, type-check, run web and Python tests, then build Next.js |
| `pnpm test:db` | Verify seed data and PostgreSQL role isolation on a running database |
| `pnpm db:generate` | Generate migrations after an approved schema change |
| `pnpm db:migrate` and `pnpm db:seed` | Apply pending migrations, access grants and repeatable seed data |
| `pnpm services:down` and `pnpm services:up` | Stop or restart local services while keeping volumes |

For browser tests, stop the development server on port 3000, run `pnpm build`, then `pnpm --filter @svnit/web exec playwright install chromium` and `pnpm test:e2e`. Playwright starts the production server. The readiness test requires the database.

## Team starting points

| Area | Start here | First feature |
| --- | --- | --- |
| A · Reports and UI | [Reports](apps/web/src/features/reports), [CSS](apps/web/src/styles), [components](apps/web/src/components) | Replace fixtures with authorized report queries and add the report form |
| B · Identity and claims | [Server](apps/web/src/server), [auth](apps/web/src/features/auth), [claims](apps/web/src/features/claims) | Verify the test mailbox flow and enforce claim ownership |
| C · Matching and inbox | [Python](apps/matcher), [contract](contracts/matching), [notifications](apps/web/src/features/notifications) | Rank eligible reports in both directions and publish results safely |

Read the [contribution guide](CONTRIBUTING.md), [architecture](docs/architecture.md), [development runbook](docs/runbook.md) and [privacy boundaries](docs/privacy.md) before connecting real services.
