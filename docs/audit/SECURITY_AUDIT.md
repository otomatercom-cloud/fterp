# Security Audit (OWASP-referenced)

| ID | Component | Sev | Evidence | Status |
|---|---|---|---|---|
| SEC-01 | crm.lead ACL (A01) | HIGH | `ir.model.access.csv`: SM/Manager write+create; no `write` override | FIXED `crm_lead.py` `_otm_block_protected` |
| SEC-02 | ACL on salary/petty/price (A01) | HIGH | rows `access_otm_ft_{employee,attendance,leave,payslip,petty,petty_count,price,msg_log}_user` = `base.group_user` read; employee `rate`, payslip `net` | FIXED: Manager/Accounts (HR, cash) and Manager/Procurement/Accounts (prices, message log) |
| SEC-03 | Logout (A07) | MED | `destroySession` only deleted cookie | FIXED: `/web/session/destroy` |
| SEC-04 | Login brute force (A07) | MED | no throttle | FIXED (in-memory, per instance) |
| SEC-05 | Headers (A05) | MED | none set | FIXED `next.config.ts`; CSP not added (needs inline-style review) |
| SEC-06 | Dependencies (A06) | MED | npm audit: 1 moderate (Next.js advisories) | FIXED 16.5.1, audit 0 |
| SEC-07 | Health endpoint (A05) | LOW | returned config detail | FIXED |
| SEC-08 | Session cookie (A02) | LOW | JWT is signed, **not encrypted**; contains Odoo `sessionId`; httpOnly+sameSite lax, 8 h | OPEN – use JWE or server session store |
| SEC-09 | Record rules (A01) | MED | 1 rule; custom models company isolation unverified | OPEN |
| SEC-10 | Meta webhook (A04) | MED | shared secret (hmac.compare_digest) good; no rate limit/dedupe | OPEN |
| SEC-11 | Throttle storage | LOW | in-memory map resets on restart/multi-instance | OPEN |

Good practices verified: zod validation on server actions; uploads limited to 5 MB with magic-byte checks and extension allow-list, always served as attachment with nosniff; portal calls scoped by partner; ORM only (no raw SQL except advisory locks); salary/cost fields gated by role in methods.
Not tested: CSRF beyond Next.js server-action origin check, XSS review of all components, penetration tests.
