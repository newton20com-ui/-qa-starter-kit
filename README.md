# QA Starter Kit

A reusable blueprint for automated web application testing using GitHub Actions, Playwright, and an isolated local Supabase stack. Designed for developers and coding agents. No production credentials or application data are included.

## Start here

This repository is a reference kit, not a deployed application. The overlay in `templates/next-supabase/` targets an existing Next.js application with Supabase and npm scripts `build` and `start`.

1. Copy the overlay's workflow and tests into the target repository. Review collisions instead of overwriting existing files.
2. If the target has no Supabase config, adapt the example. Use the target application's real versioned schema migrations and synthetic seeds, never a production dump.
3. Match local auth behavior to the scenario. The example disables email confirmation only in local QA. If confirmation is required, keep a local mail catcher on an unused port and test its links instead.
4. Replace the public routes in the smoke tests with the actual application routes. Implement authenticated scenarios using real labels, paths, permissions and data model. See [agent guide](docs/AGENT-GUIDE.md) and [recipes](docs/RECIPES.md).
5. Push a test branch, inspect GitHub Actions and verify the exact commit before release.

## Reusable components

- Disposable Supabase and browser setup with versioned migrations and synthetic seeds.
- Mobile/desktop checks, JavaScript errors, slow connections, PWA offline tests.
- Fictional account fixtures and loopback-only guards for privileged test clients.
- An evidence-driven diagnosis and repair cycle for coding agents.

The originating project's CI passed seven end-to-end scenarios and 25 public page/viewport combinations. This generalized kit is a separate deliverable; its own helper checks do not establish that another application's authenticated flows work. Each adopter must implement and run its own scenarios. Versions are a working reference starting point, not a promise of perpetual compatibility.

The kit contains no private application source, real accounts, production URLs or service credentials.
