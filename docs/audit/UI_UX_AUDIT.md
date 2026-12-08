# UI/UX Audit

Not exercised in a browser in this pass. Static findings: nav is role-filtered (`src/lib/permissions/nav.ts`) and every page re-checks `canSee` server-side (verified on projects, procurement pages); lint reports 6 rule errors (React compiler rules) that do not break the build. Recommend a Playwright smoke run for each role (see TESTING_REPORT).
