# PostgreSQL baseline

Drizzle owns the schema. The initial migration creates members, locations, categories, reports, images, claims, matches, notifications, flags and audit events. Catalog seeds are idempotent. Role setup is local to the first initialization of the Compose volume. The migrator applies the access script after SQL migrations.

- The owner account migrates and seeds. Runtime code uses the restricted web role. The matcher has SELECT on the eligible report view only.
- Report status and visibility are independent. The view excludes hidden, ineligible, expired and suspended-author reports.
- Claims have partial unique indexes for one approved or disputed reservation per found report and per linked loss. An active request cannot be duplicated by the same claimant.
- The claims feature must lock relevant rows, check item kinds and ownership, reject self-claims and update reservations atomically. Indexes alone cannot decide who owns an item.
- Images have up to three attachment positions. Keep the upload private until validation succeeds.
- Notifications are unique per recipient and deduplication key. Add a transactional publication routine before giving a worker any write access.

Add migrations with `pnpm db:generate`, review the SQL, apply with `pnpm db:migrate` and verify with `pnpm test:db`. Test against a fresh development database before release.
