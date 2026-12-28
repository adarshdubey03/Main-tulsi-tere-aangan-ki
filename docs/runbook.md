# Local runbook

| Service | Local endpoint | Check |
| --- | --- | --- |
| Web | http://localhost:3000 | The sample board renders without external credentials |
| Liveness | http://localhost:3000/api/health/live | Returns HTTP 200 |
| Readiness | http://localhost:3000/api/health/ready | Returns HTTP 200 after migration or 503 when the database is unavailable |
| PostgreSQL | 127.0.0.1:55432 | Run `pnpm test:db` |
| Mailpit | http://127.0.0.1:18025 | Local mailbox, SMTP on port 11025 |
| SeaweedFS | http://127.0.0.1:19000 | S3 API with the private bucket portal-dev. Anonymous listings should return 403 |

Run `docker compose config -q` to validate configuration and `docker compose ps` to inspect services. If Docker is unreachable, start the Linux engine and wait for it to finish starting. For local port collisions update host mappings and corresponding root environment values together.

Use `pnpm run setup:local` for initial configuration. The pnpm built-in setup command configures pnpm itself. Re-running the project setup preserves existing environment values and seeds only missing slugs. If migration credentials are missing, check the root environment against `.env.example` without posting credentials.

Use `pnpm services:down` to stop services. Volumes persist. The role initialization script runs only on the first database initialization. Back up local data before replacing a volume. Never use this Compose stack for production.
