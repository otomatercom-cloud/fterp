# Project Architecture

```mermaid
flowchart LR
  B[Browser] -->|HTTPS| N[Next.js 16 (pm2) - Server Actions + route handlers]
  N -->|jose JWT cookie ierp_session (httpOnly)| N
  N -->|JSON-RPC /web/session/authenticate + /web/dataset/call_kw as the logged-in user| O[Odoo 19 Community]
  O --> P[(PostgreSQL)]
  M[Meta / middleware] -->|POST /otm_ft/meta_lead + X-FT-Secret| O
  O -->|cron: reminders, overdue POs| O
  subgraph addon otm_ft_pipeline
    L[crm.lead + workflow TRANSITIONS] --- X[otm.ft.* models]
  end
  O --- addon
```
* Odoo is the single source of truth; Next.js stores nothing except the signed session cookie (verified: no DB/ORM in `package.json`).
* All calls run as the real user via `callKw` (`src/lib/odoo/client.ts`), so ACL/record rules apply. Most business methods then use `sudo()` **after** an explicit role check (`_otm_user_roles`).
* Roles = groups `group_ft_{sales_manager,manager,project_manager,procurement,accounts,manufacturing}`; Manager implies all.
* Customer portal: `portal.py` scopes every call by the user's commercial partner, then sudo.
* Files: ir.attachment via addon methods (docs, petty receipts, design files, install photos); upload routes validate size + magic bytes.
