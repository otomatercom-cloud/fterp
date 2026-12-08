# FT ERP – Executive Summary (audit of commit b89da9f, 8 Dec 2026)

**Status: CONDITIONALLY READY** (not PRODUCTION READY – Odoo-side code has never been executed in an automated test run).

## Scope actually examined
Next.js app (198 files), Odoo addon `otm_ft_pipeline` (4.5k lines Python, 59 ACL rows, 1 record rule, 1 controller, 2 cron records). Executed here: `tsc` (clean), `npm test` (9/9 pass), `next build` (OK), `npm audit`, `eslint`. **Not executed:** any Odoo runtime (no Odoo instance available in this session) – Python was only syntax-checked.

## Verified findings fixed in this pass
| ID | Severity | Fix |
|---|---|---|
| SEC-01 | HIGH | `crm.lead` create/write now reject workflow fields (`otm_stage`, amounts, invoice, PM) unless called by server-side transition code |
| SEC-02 | HIGH | Salary/payslip/attendance/leave/petty/vendor-price/message-log models no longer readable by every internal user |
| SEC-03 | MED | Logout now destroys the Odoo session |
| SEC-04 | MED | Login throttling (8 failures / 15 min per login+IP) |
| SEC-05 | MED | Security headers added (frame, nosniff, referrer, HSTS, permissions) |
| SEC-06 | MED | Next.js 16.4.2 → 16.5.1 (npm audit: 0 vulnerabilities) |
| SEC-07 | LOW | `/api/health` no longer leaks configuration detail |
| DB-01 | MED | Petty-cash balance checks serialised with advisory locks (prevents concurrent overspend) |

## Open (see RISK_REGISTER.md)
Odoo automated tests absent; record rules for custom models/multi-company unverified; JWT cookie carries Odoo session id in plain payload; Meta webhook has no rate limit/dedupe; 6 eslint rule errors; Budget/Execution module not in this repo.

Changes need an Odoo upgrade + Odoo test pass before production use (see PRODUCTION_READINESS.md).
