# Implementation Roadmap
1. (Done) SEC-01…07, DB-01.
2. Odoo TransactionCase suite + role matrix; run on staging copy.
3. Record rules for custom models/multi-company; verify intercompany isolation.
4. Re-create Budget + Execution module (budget vs actual, daily reports, variations, requisitions).
5. Meta webhook dedupe + nginx rate limits.
6. Session hardening (JWE), CSP header.
7. Dashboard `read_group`, index review with real data.
8. HR extras (OT, leave balances, WPS), QHSE, audit trail.
