# Functional Gap Analysis

Severity: CRITICAL / HIGH / MEDIUM / LOW. "Verified" = read in source.

| ID | Module | Gap | Sev | Evidence | Recommendation | Acceptance |
|---|---|---|---|---|---|---|
| GAP-01 | Testing | No Odoo tests (`odoo/otm_ft_pipeline/tests` absent); only 9 JS workflow tests (`tests/interior.test.ts`) | HIGH | file listing | Add `TransactionCase` tests per role/transition (see TESTING_REPORT) | CI runs `odoo-bin --test-tags otm_ft_pipeline` green |
| GAP-02 | Project execution | No project budget vs actual, daily site report, variation orders, requisitions | HIGH | no such models in `models/` | Budget + Execution module (designed; not in repo) | Budget approved, actual from PO/petty/wages, reports downloadable |
| GAP-03 | Security | Only one `ir.rule`; custom `otm.ft.*` models rely on method-level checks | MEDIUM | `security.xml` | Add company/own-record rules where models carry `company_id`/owner | Direct RPC returns only permitted rows |
| GAP-04 | CRM | Meta lead intake has no duplicate detection or rate limit | MEDIUM | `controllers/main.py` | Dedupe on phone/email within N days; throttle | Duplicate POST returns existing id |
| GAP-05 | Notifications | Delivery retry/failed-delivery logging not verified | MEDIUM | `notify.py` (not exercised) | Verify with WhatsApp gateway; add retry state | Failed sends visible + retried |
| GAP-06 | Finance | Project profitability exists in estimate cost summary only (no actuals roll-up) | MEDIUM | `boq_cost.py::_otm_cost_summary` | Budget vs actual (GAP-02) | Profit report matches ledger |
| GAP-07 | HR | OT, late arrival, leave balances, WPS export not implemented | MEDIUM | `hr.py` | Per ERP scope PDF §HR | Payroll matches test sheet |
| GAP-08 | Frontend | 6 eslint rule errors (setState in effect, JSX in try/catch) | LOW | `npm run lint` | Refactor to error boundary/derived state | lint clean |
| GAP-09 | Performance | Dashboard stats use `search_read(limit=5000)` | LOW | `leads.ts:73` | Use `read_group` | NOT MEASURED |
