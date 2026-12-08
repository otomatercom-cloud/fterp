# Production Readiness

**Status: CONDITIONALLY READY** – ready for staging/UAT, not for unattended production.

| Category | Status | Evidence | Remaining |
|---|---|---|---|
| Functional | Partial | modules present per MODULE_WISE_AUDIT | Budget/Execution, HR extras |
| Workflow | Good | TRANSITIONS + guards; bypass fixed | confirm self-approval rule |
| Security | Improved | SEC-01…07 fixed | SEC-08…11 |
| Performance | NOT MEASURED | – | measure |
| Database | Unverified | constraints present | orphan/index review |
| Integration | OK (static) | client.ts | webhook hardening |
| Testing | Weak | 9 JS tests only | Odoo tests |
| Deployment | Documented | below | backup drill |

## Deployment checklist
1. `pg_dump -Fc <db> > backup.dump` (and copy filestore).
2. `service elysians stop`; delete addon `__pycache__`; `odoo-bin -c <conf> -d <db> -u otm_ft_pipeline --stop-after-init`; `service elysians start`.
3. App: `cd /opt/fterp && git pull && npm ci && rm -rf .next && npm run build && pm2 restart ft-elysians360 --update-env`.
4. Sign out/in; run TEST_GUIDE role walkthrough (esp. Payroll as Manager/Accounts, HR page as PM).
5. nginx: `client_max_body_size 8m`, TLS, `limit_req` on `/login` and `/otm_ft/meta_lead`.
6. Restore drill: `pg_restore -d <newdb> backup.dump` + filestore copy; verify login.
