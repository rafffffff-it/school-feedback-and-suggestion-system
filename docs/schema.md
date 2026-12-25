# EDUVoice — Database Schema Note

## 1. Overview & Live Environment

EDUVoice runs on MySQL 8.4 in production on EthioDeploy (512 MB free-tier storage cap; MariaDB / XAMPP is supported for local development). Schema documentation is maintained alongside `db/schema.sql` and reconciled against verified production table checks.

## 2. Core Tables

### `users`
- Stores authenticated account records and role-based access control assignments.
- **Credential column:** Uses `password` (`varchar(255)`) for `bcrypt` (`$2`-prefixed) password hashes rather than a `password_hash` column name.
- **Role column:** Uses `role` (`enum('student','staff','faculty','admin')`, defaulting to `'student'`). Privileged triage accounts (such as `admin1.test@cspc.edu.ph`, `id=1`) are promoted to `'admin'`.

### `tickets`
- Stores campus feedback submissions, tracking references, and triage states.
- **Tracking & metadata:** Includes human-readable tracking codes (such as `TCK-MGRE0J`), status transitions (`Submitted` / `Pending`, `Under Review`, `In Progress`, `Resolved`, `Closed`), and administrative review notes.
- **Privacy & attachments:** Includes `is_anonymous` (anonymous submission flag) and `attachment_path` (uploaded attachment reference).

### `sessions`
- Stores server-backed session records used to maintain authenticated browser sessions and clear state on logout.

## 3. Schema Drift & Reconciliation

- **Observed error:** Live MySQL 8.4 verification encountered an `ER_BAD_FIELD_ERROR` (`1054`) when expected ticket columns were missing from the deployed table.
- **Remediation:** Applied `ALTER TABLE` statements in the host SQL Editor to add `is_anonymous` and `attachment_path`, confirmed `ERROR 1060 (42S21)` after a `25310ms` SQL Editor timeout (`id=4493`), and verified columns via `SHOW COLUMNS FROM tickets;`.
- **Repository sync status:** `db/schema.sql` is now aligned with `tickets.is_anonymous` (`TINYINT(1) NOT NULL DEFAULT 0`), `tickets.attachment_path` (`VARCHAR(255) NULL`), and the `users` table definitions (`password`, `role`). Re-verify on a clean scratch DB before fresh provisioning.

## 4. Auditability & Sanitization Rules

- **Soft closures:** Tickets move to `Resolved` or `Closed` rather than being deleted via destructive SQL, preserving audit history.
- **No secrets in docs:** Confirm `users.password` values begin with `$2` during checks, and never commit raw credentials, full hashes, session cookies, or local drive paths (`D:\...`).