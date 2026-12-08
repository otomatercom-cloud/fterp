# Testing Report (only what was executed)

| Check | Command | Result |
|---|---|---|
| Type check | `npx tsc --noEmit` | clean |
| Unit tests | `npm test` | 9 pass / 0 fail |
| Build | `npm run build` | compiled successfully |
| Dependency audit | `npm audit --omit=dev` | 0 vulnerabilities (after Next 16.5.1) |
| Lint | `npm run lint` | 6 errors, 3 warnings (unchanged, LOW) |
| Python | `ast.parse` on edited files | OK (syntax only) |
| Odoo tests / runtime | – | **NOT RUN** |

## Required Odoo tests (to write; role matrix)
* SM direct `write({'otm_stage': 'completed'})` → AccessError (SEC-01). Manager same.
* Internal user (e.g. PM) `search_read` on `otm.ft.payslip`/`employee` → AccessError; Accounts/Manager allowed (SEC-02).
* Portal customer A cannot read customer B project/invoice (`otm_portal_lead`).
* Accounts `verify_payment` without registered payment → UserError.
* PM handover with open snag / progress < 100 → UserError.
* Two concurrent petty submissions cannot exceed balance.
* Meta webhook wrong secret → 401.
