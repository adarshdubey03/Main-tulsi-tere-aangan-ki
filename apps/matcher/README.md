# Matcher workspace

From the repository root, run `uv sync --project apps/matcher --frozen` and `pnpm matcher`. Run `pnpm test:ml` to verify the shared fixtures.

The smoke test scores a single synthetic loss. It has no database access. The next slice adds snapshot reads, two-sided top-five results, revision guards and a restricted publication routine. Never give this worker owner or web credentials.
