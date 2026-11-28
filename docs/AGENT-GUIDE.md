# Agent workflow

Read the target repository first. Identify the framework, package manager, database, migrations, authentication, user roles, actual routes and controls. Do not assume that an application has the same selectors as the reference project.

1. Establish a disposable local database from migrations and synthetic seeds. Refuse privileged fixture calls unless the endpoint is verified as loopback. Do not link the CLI to production, copy live data, disable production confirmation or modify real accounts. Keep external payments, notifications and messaging intercepted or use documented sandbox providers.
2. Start with compilation, lint and type checking, then responsive smoke checks. For each supported role, create an actual test account through the UI, log in, reload, navigate, log out and log back in. Use an approved local administrative API only to prepare special-role fixtures where necessary; exercise the admin UI with ordinary session credentials.
3. Exercise the actual business lifecycle: create, read, edit, share and delete or archive records as the product permits. Assert persisted state, public visibility, image decoding, and denial of other users' private actions. Do not call archive a permanent delete.
4. Test mobile navigation, slow network, and offline behavior where supported. Intercept outgoing external communications.
5. Read the exact failed job logs and error context. Fix the cause in application code or in the test when the assertion genuinely contradicts the specified behavior. Never weaken a meaningful assertion just to get a green check. Re-run and verify the exact commit; use a test branch before releasing.
6. Report each test's actual status and any scenarios not implemented or run. After merging, verify CI on main and compare the live deployment SHA. A local green suite does not prove hosted auth configuration or every real device works.

Suggested prompt for another coding agent:

> Use this kit as a reference, not as application requirements. Inspect my repository, adapt the disposable test environment and write real tests for every user role and major user journey. Execute them, inspect failures, repair and rerun. Use only fictional fixtures. Never touch production data or bypass access controls. Verify results against the exact commit and report remaining gaps. Do not claim unexecuted tests have passed.
