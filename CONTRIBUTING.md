# Working together

Start from the shared foundation branch while review is pending. After approval, use the latest main. Agree on one small feature per branch, for example `feat/report-form`, `feat/mailbox-sign-in` or `feat/matcher-ranking`.

```sh
git status
git switch -c feat/report-form
```

Use a unique branch name. Finish and test your change before its first push. Changes to existing branches may require a pull request under this repository’s rules. When GitHub reports GH013, publish a new topic branch and open a pull request against the intended base. Never force-push over a teammate’s work.

1. Add tests for the behavior you own. Run `pnpm check` and the relevant integration or browser tests.
2. Coordinate migration order with contributor B. Generate a new migration for schema changes and include the Drizzle metadata. Never modify an applied migration.
3. Update the schema and fixtures in `contracts/matching` together with both consumers. Coordinate breaking changes with contributor C.
4. Commit only relevant files, push the branch and request review from a teammate. Include what you tested and any checks you could not run.
5. Keep credentials, personal information, real student images and real claims out of Git and CI output.

The root pnpm lockfile and the matcher uv lockfile belong in version control. Use pnpm and uv for dependency upgrades so every contributor installs the same versions.
