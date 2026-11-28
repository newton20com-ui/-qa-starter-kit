# Recipes and lessons learned

## Authentication and permissions

Use `account('buyer')` (or the actual role) to produce unique fictitious credentials. Fill the real signup form using accessible labels and assert the correct destination. For special local admin fixtures, use `privilegedClient()` and `auth.admin.createUser`, then grant the role according to the target app's schema. Never embed the service key in a browser bundle. Test a normal user denied access and a real admin allowed access; a streamed not-found UI can have HTTP 200, so inspect actual content as well as status.

## CRUD and sharing

Use browser contexts for separate users; verify that a created record is readable, edited changes persist, and an archived/deleted record is not publicly visible. Check actual image decoding (`naturalWidth > 0`). To test copying a link, use clipboard permissions and inspect the copied URL. To test an external messaging link, intercept the destination before clicking so no real communication occurs. Adapt each selector to the application and avoid matching unrelated duplicated elements.

## Offline PWA

Only add this test when the application actually supports offline use. `disconnectableProxy()` creates a separate loopback origin. Navigate to it, wait for `navigator.serviceWorker.controller` and the expected offline resource in Cache Storage, disconnect the proxy, navigate to a new URL, assert `response.fromServiceWorker()` and the expected offline heading. Close the proxy in `finally`. This tests a genuine upstream failure rather than assuming browser offline emulation affects worker requests.

## Typical failures

| Symptom | Investigation / remedy |
| --- | --- |
| npm ci fails without lockfile | Generate and commit a lockfile; otherwise use npm install explicitly. |
| Chromium install unsupported on newer Ubuntu | Pin a supported runner image and compatible Playwright release. |
| Supabase fails during initialization | Read detailed local logs; verify CLI release, migrations, service versions. |
| Mail service cannot bind port | If unused, exclude it from the QA stack. If email flows are required, configure a free local port instead. |
| React hydration mismatch | Compare server and browser rendering inputs; make initial lists and formatting deterministic. |
| Playwright strict-mode violation | Inspect DOM and scope to the intended control; if duplicates are genuine UI bugs, fix the UI. |
| Admin route expected a different denial message | Inspect the actual server authorization boundary; verify access is denied and admin content absent. |

## Publication and maintenance

Keep this kit independent of any application. Store only generic code and synthetic examples. Review package versions and action pins, test on a clean runner, and consider pinning actions to reviewed full commit SHAs. Do not attach traces from real accounts, secret-bearing logs, environment files or production databases to public runs. GitHub Actions usage can incur charges depending on plan and limits.
