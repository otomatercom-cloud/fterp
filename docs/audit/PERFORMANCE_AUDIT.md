# Performance Audit

**NOT MEASURED** (no runtime, no Lighthouse/DB access here). How to measure: Lighthouse on `/` and `/m/crm`; `pm2 monit`; Odoo `--log-level=debug_sql` with `--dev=none`; `pg_stat_statements`.

Code observations (verified): dashboard/reports read up to 5000 leads via `search_read` (`src/lib/odoo/leads.ts`); 37 `index=True` fields; list pages paginate (PAGE_SIZE 20); Odoo calls have 15 s timeout. Suggested: replace client-side aggregation with `read_group`; add indexes for `otm.ft.petty(holder_id,status)` and `otm.ft.notification(user_id,read)` after checking query plans.

KPI formulas (source): leads = count `crm.lead` type=opportunity; conversion = leads with stage ≥ `work_started` / leads; estimate value = `otm_estimate_amount`; procurement variance = `otm_procurement_amount - otm_estimate_amount`; outstanding = invoice `amount_residual`. Accuracy NOT verified against data.
