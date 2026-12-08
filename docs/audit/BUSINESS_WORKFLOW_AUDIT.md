# Business Workflow Audit

Transitions are a single table `TRANSITIONS[(stage, action)] -> (to_stage, roles)` in `crm_lead.py`, executed only by `action_otm_transition` (role check -> `_otm_guard` -> sudo write -> stage log -> notifications). Verified guards: costing availability/unit cost, PM selection, PM-only send/complete, price approval cap (Manager above estimate), posted invoice before send, registered payment + amount match before verify, open snags/joinery/progress before handover.

**Bypass found and fixed (SEC-01):** `crm.lead` was writable by Sales Manager/Manager via direct JSON-RPC, so `otm_stage` could be set arbitrarily. `write`/`create` now raise AccessError for `otm_stage`, `otm_estimate_amount`, `otm_advance_amount`, `otm_invoice_id`, `otm_project_manager_id` unless `env.su`.

| Check | Result |
|---|---|
| Invalid transition via API | blocked by TRANSITIONS lookup |
| Direct field write | blocked (after fix) |
| Self-approval (SM approves own estimate) | approve restricted to Manager role; Manager also holds SM so Manager may approve own – **business rule to confirm** |
| Repeat action | stage must match, so second call fails |
| Audit log | `otm.ft.stage.log` per transition (portal action also logged) |
| Rollback | none (stages are forward + defined return paths) |
| Race conditions | not tested; petty cash fixed with locks |
