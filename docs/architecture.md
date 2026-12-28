# Runtime boundaries

The browser accesses Next.js. Server-side services own authentication, authorization, database writes, mail and private images. PostgreSQL holds the durable state. The matcher consumes a limited view of public report details. The current home page deliberately uses only local fixtures.

| Location | Responsibility |
| --- | --- |
| `apps/web/src/app` | App Router entry points, health checks and future auth and campus route groups |
| `apps/web/src/features` | Domain-specific UI, policies, input schemas and tests |
| `apps/web/src/server` | Private configuration, database connections, schema and seed |
| `apps/web/drizzle` | Versioned SQL and snapshot metadata |
| `apps/matcher/src/matcher` | Offline ranking, normalization and contract validation |
| `infra` | PostgreSQL role creation and grants, storage lifecycle example |
| `contracts/matching` | Cross-language input and output fixtures and schema |

## Next integration boundaries

The verified identity adapter must add a user foreign key for members. Load roles from the database, authorize every operation and use server-only projections. The first campus routes need a guarded layout and independent authorization on their queries and commands.

The [schema baseline](data-model.md) reserves fields and indexes for core workflows. The Python CLI proves the [matching contract](matching.md) against synthetic data. A polling worker, generation guards and notification publication need a separate feature PR. The web app must stay usable during matching delays.
