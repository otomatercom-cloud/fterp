# Risk Register
| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| ACL change breaks a view that reads restricted models without sudo | Medium | Medium (AccessError in UI) | Run role walkthrough (TEST_GUIDE) after upgrade; roll back CSV rows if needed |
| Odoo code untested in CI | High | High | Write TransactionCase suite |
| Session cookie readable payload | Low | Medium | JWE / server-side session |
| In-memory throttle bypass (multi-instance) | Low | Low | Reverse-proxy rate limit (nginx `limit_req`) |
| Meta webhook flood/duplicates | Medium | Medium | nginx limit_req + dedupe |
| Journal/tax misconfiguration blocks invoicing | Medium | High | Setup checklist (Sales journal per company) |
