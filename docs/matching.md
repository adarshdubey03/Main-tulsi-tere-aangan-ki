# Matcher handoff

Run `pnpm matcher` from the root after setup. The CLI loads the shared input, checks the closed JSON schema, scores the first lost item against eligible finds and validates the result. It does not write to PostgreSQL.

The regression fixture has one loss and seven finds. Contextual aliases normalize Bluetooth, earbuds and an earphone box. A lunch box keeps its original noun. Fit a shared TF-IDF model across the eligible descriptions and take cosine similarity. The highest-ranked result should be the black Bluetooth earbuds box near the library, with a rounded score of 0.867253.

This single example tests reproducibility. Evaluate precision and recall separately on labeled items before enabling alerts. Future work includes two-sided ranking, revision validation, deterministic publication, dismissals and retries. Do not use a text similarity score to authorize a claim.
