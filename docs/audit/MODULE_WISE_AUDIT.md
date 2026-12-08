# Module-wise Audit (source-read; runtime NOT executed)

| Module | Implemented (verified in source) | Concerns | Est. completion* |
|---|---|---|---|
| CRM | walk-in/Meta intake, round-robin (`_otm_next_sales_manager` with advisory lock), stage log, field-rule setter | no dedupe; direct write bypass (fixed SEC-01) | 80% |
| Estimation/BOQ | estimate lines, rate library, cost build, revisions, import/export, validity | calculations server-side (`boq_cost.py`); untested | 80% |
| Procurement | cost lines, vendor prices, PO creation/receipts, overdue cron | partial receipts present; approvals threshold = estimate comparison only | 75% |
| Finance | advance invoice, post, payment check via Odoo `payment_state` | uses standard account.move (good); journal config dependent | 75% |
| Project | tasks/snags, site updates, installs, handover guards (snags, joinery, 100% progress) | no budget/daily report | 70% |
| Manufacturing/IC | IC orders, factory flow | multi-company isolation unverified | 65% |
| HR/Payroll | employees, attendance, leave, payslip with unique(employee, month) | salary ACL (fixed SEC-02) | 70% |
| Petty cash | float, approvals, files, counts, accounting post | concurrency (fixed DB-01) | 80% |
| Portal | partner-scoped via sudo (`portal.py::_otm_portal_leads`) | estimate cost data not exposed: `otm_estimate_data` cost fields only for cost roles (not re-verified for portal) | 80% |
| Notifications | in-app + WhatsApp generic gateway | retry/dup not verified | 65% |
*Estimates are judgment from code coverage, not measurement.
