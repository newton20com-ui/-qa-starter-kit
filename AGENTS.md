# Using this repository

This repository is a reusable reference, not an application. Read README.md, docs/AGENT-GUIDE.md and docs/RECIPES.md before adapting it to a target project. Keep all credentials, real accounts, private source code and live database records out of this repository. Never run destructive tests against a hosted database. Adapt routes and selectors to the actual application and verify every claim against executed tests. Only report a passing result for the exact tested revision.

Run `node --test tests/helpers.test.cjs` to validate the generic helpers. The overlay's browser workflow must be executed in an actual target application with its own migrations and synthetic data.
