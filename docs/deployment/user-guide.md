# EDUVoice — Database Schema Note

## 1. Overview & Live Environment

EDUVoice uses MySQL 8.4 in production on EthioDeploy (512 MB free-tier database limit; MariaDB / XAMPP is supported for local development). Records are reconciled across application code, SQL verification checks, and the repository schema file (`db/schema.sql`).

## 2. Core Tables

### `users`
- Stores authenticated account records and role-based access control assignments.
- **Credential column:** Uses `password` (`varchar(255)`) to hold `bcrypt` (`$2`-prefixed) hashes rather than a `password_hash` column name.
- **Role column:** Uses `role` (`enum('student','staff','faculty','admin')`, defaulting to `'student'`). Privileged triage accounts (such as `admin1.test@cspc.edu.ph`) are promoted to `'admin'`.

### `tickets`
- Stores campus feedback submissions, tracking references, and triage states.
- **Tracking & metadata:** Includes human-readable tracking codes (such as `TCK-MGRE0J`), submission timestamps, category/location/title/description fields, status values (such as `Submitted` / `Pending`, `Under Review`, `In Progress`, `Resolved`, `Closed`), and administrative review notes.
- **Privacy & attachments:** Includes `is_anonymous` (for anonymous submission flags) and `attachment_path` (for uploaded file references).

### `sessions`
- Stores server-backed session records used to maintain authenticated browser state and support logout invalidation.

## 3. Schema Drift & Reconciliation

- **Observed error:** Live MySQL 8.4 verification encountered an `ER_BAD_FIELD_ERROR` (`1054`) when expected ticket columns were missing from the deployed table.
- **Remediation:** Applied targeted `ALTER TABLE` statements in the host SQL editor to add `is_anonymous` and `attachment_path`, then verified columns with `SHOW COLUMNS FROM tickets;`.
- **Repository sync requirement:** Keep `db/schema.sql` (and any versioned migration scripts) updated with `is_anonymous`, `attachment_path`, and `users.password` / `users.role` definitions so clean-clone and re-provision runs match production.

## 4. Auditability & Data Hygiene Rules

- **Soft closures:** Tickets transition to `Resolved` or `Closed` rather than being hard-deleted, preserving triage history.
- **Verification hygiene:** Confirm `password` values begin with `$2` during checks, and never commit raw credentials, password hashes, session cookies, or local drive paths (`D:\...`) into schema docs.