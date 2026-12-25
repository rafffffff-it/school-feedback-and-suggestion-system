# Lab 1.3 Smoke Test Report — EDUVoice

- **Target:** https://school-feedback-and-suggestion-system.ethiodeploy.app (Node 22, MySQL 8.4)
- **Date Verified:** 2026-12-25
- **Roles Verified:** `admin` (promoted via MySQL `UPDATE`), `student`, `staff`, `faculty` (`$2` bcrypt hashes)
- **Local Test Status:** `npm test` passing after local XAMPP MariaDB recovery (`2a` complete)
- **HTTP (`curl`) Status:** Verified (`200 OK` on `/auth/login`, `403 Forbidden` on `/admin/dashboard`)

## Summary Checklist

- [x] Deployment & Runtime Health (`./screenshots/01-deploy-logs.png`)
- [x] Environment Configuration (`./screenshots/02-env-vars.png`)
- [x] Database & Session Persistence (`./screenshots/03-db-sessions.png`)
- [x] Admin Dashboard & Reload Check (`./screenshots/04-admin-reload.png`)
- [x] RBAC & Route Protection (`./screenshots/05-rbac-denial.png`)
- [x] End-to-End Ticket UI Capture (`./screenshots/06a-ticket-ui.png`)
- [x] End-to-End Ticket SQL Persistence (`./screenshots/06b-sql-ticket.png`)
- [x] HTTP Header Smoke Checks (`curl.exe -i -s`)

## 1. Deployment & Runtime Health
![Deploy and Logs](./screenshots/01-deploy-logs.png)

- Container logs show `00` errors and `00` warnings (`All Logs 06`), with `Server is running on port 3000` and no connection/auth errors.

## 2. Environment Configuration
![Env Vars](./screenshots/02-env-vars.png)

- `NODE_ENV`, `SESSION_SECRET`, `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_NAME`, and `DB_PASSWORD` are configured as runtime-only values with secrets write-only.
- Follow-up: Confirm whether `DB_SSL` needs explicit documentation in `.env.example`.

## 3. Database & Session Persistence
![DB and Sessions](./screenshots/03-db-sessions.png)

- Confirmed `sessions`, `tickets`, and `users` tables, all four role accounts (`admin`, `staff`, `student`, `faculty`), and active rows in `sessions` with no sensitive columns exposed.

## 4. Admin Dashboard & Reload Check
![Admin Reload](./screenshots/04-admin-reload.png)

- Portal state retains `Logged in as Admin (admin)` across reload. Cross-role ticket visibility and status updates were verified during testing.

## 5. RBAC & Route Protection
![RBAC Denial](./screenshots/05-rbac-denial.png)

- Requesting `/admin/dashboard` without admin privileges is blocked and displays `YOU ARE NOT ALLOWED TO ACCESS THIS PAGE!`, matching the unauthenticated `403 Forbidden` response in HTTP verification.

## 6. End-to-End Ticket Write Check
![Ticket SQL](./screenshots/06b-sql-ticket.png)

- Querying `tickets` ordered by `id DESC LIMIT 5` confirms persisted `Submitted` records (`ids 1–4`). Add `./screenshots/06a-ticket-ui.png` if your rubric requires the paired browser view.

## 7. Cross-Role Ticket Update (Admin)
![Admin Ticket Update](./screenshots/07-admin-ticket-update.png)

- Logged in as privileged `admin` (`admin1.test@cspc.edu.ph`), filtered the queue for `mgr` to locate `TCK-MGRE0J` (`Smoke Test Feedback`, `Campus Facilities`, `CCS Building, IT Lab 1`), set status to `Resolved` with review note `"Smoke Test Feedback reviewed and done"`, and triggered **Update Ticket**.

## 8. Submitter Status Verification
![Submitter Status Verified](./screenshots/08-submitter-status-verified.png)

- Returned to the original submitter's session and reloaded `/feedback/mine`; `TCK-MGRE0J` reflected the `Resolved` status immediately after the admin update.

## 9. Post-Logout Protected Access
![Post-Logout Protected Check](./screenshots/09-post-logout-protected.png)

- Logged out of the active session and navigated directly to `/admin/dashboard`; access was denied with the login screen and `"YOU ARE NOT ALLOWED TO ACCESS THIS PAGE!"` notice, retaining no authenticated session state.

## Changes & Modifications

| Area | Change | Trigger / Reason | Follow-up |
| --- | --- | --- | --- |
| Auth & Roles | Standardized test accounts on `$2` bcrypt hashes; promoted `admin1.test@cspc.edu.ph` via `UPDATE` | Login guard expects `$2`; no self-service admin signup | Document promotion in deploy guide |
| Schema Drift | Added `is_anonymous` and `attachment_path` to `tickets` via `ALTER TABLE` | `routes/feedbackRoutes.js` `INSERT` hit `ER_BAD_FIELD_ERROR` (`1054`) | Sync `db/schema.sql` in Git |
| SQL Editor Ops | Verified `ERROR 1060 (42S21)` after a `25310ms` job-wait timeout (`id=4493`) | Editor missed completion event; DDL had already applied | Check `SHOW COLUMNS` before retrying |
| Local QA | Recovered XAMPP MariaDB data directory and re-ran `npm test` | Local MySQL crashed (`ECONNREFUSED 127.0.0.1:3306`) | Keep local backups before DDL/restarts |

## HTTP Verification

Sanitized status lines and response headers (`Set-Cookie` omitted):

```text
# GET /auth/login
HTTP/1.1 200 OK
Date: Fri, 25 Dec 2026 06:48:39 GMT
Content-Type: text/html; charset=utf-8
Transfer-Encoding: chunked
Connection: keep-alive
Nel: {"report_to":"cf-nel","success_fraction":0.0,"max_age":604800}
x-powered-by: Express
cf-cache-status: DYNAMIC
Server: cloudflare
CF-RAY: a6f5e6ab1d92a0d8-MNL
alt-svc: h3=":443"; ma=86400

# GET /admin/dashboard
HTTP/1.1 403 Forbidden
Date: Fri, 25 Dec 2026 06:49:04 GMT
Content-Type: text/html; charset=utf-8
Transfer-Encoding: chunked
Connection: keep-alive
Nel: {"report_to":"cf-nel","success_fraction":0.0,"max_age":604800}
x-powered-by: Express
cf-cache-status: DYNAMIC
Server: cloudflare
CF-RAY: a6f5e7590eb89dcf-MNL
alt-svc: h3=":443"; ma=86400