# API & Integration Audit

Next.js route handlers (session-checked unless noted): `/api/health` (public, minimal), `/api/boq-import`, `/api/io/[entity]/{export,template,import}`, `/api/leads/[id]/{docs,invoice-pdf}`, `/api/docs/[id]`, `/api/designs/[id]`, `/api/design-files/[id]`, `/api/installs/[id]`, `/api/photos/[id]`, `/api/petty/[id]/file`, `/api/petty-files/[id]`, `/api/petty-statement`, `/api/reports/leads`; print page `/print/[kind]/[id]`.
Odoo: `/otm_ft/meta_lead` (public + secret header), JSON-RPC via `call_kw`.
Verified: browser never receives Odoo credentials; Odoo errors mapped to OdooError codes; 15 s timeout; no retry (reads) – acceptable. Next.js does direct ORM reads only on `crm.lead` and `otm.ft.stage.log`; everything else uses addon methods, which is why SEC-02 could remove blanket read ACLs.
