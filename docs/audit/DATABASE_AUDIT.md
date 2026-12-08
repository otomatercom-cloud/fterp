# Database Audit

* 26 custom models `otm.ft.*`; unique constraints via `models.Constraint` on codes, attendance (employee,date), payslip (employee,month).
* No `unlink` overrides: deleting a lead cascades by `ondelete` – confirm financial records (invoice, petty entries `ondelete=set null`) retain traceability.
* Advisory locks used for round-robin and (new) petty cash balances.
* Missing/unknown: foreign-key orphan check, index review, migration scripts (NOT MEASURED).
* Before upgrade: `pg_dump -Fc demo > backup.dump`. ACL change (SEC-02) is data-neutral.
