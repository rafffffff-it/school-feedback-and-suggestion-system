# v1.1 Regression Checklist — School Feedback & Suggestion System

* **Baseline:** `v1.0` (`TC-01`–`TC-15` verified)
* **Branch:** `chore/v1.1-hardening`
* **Scope:** High-risk smoke checks after EJS `successMessage` guards and auth-route hardening
* **Fixture:** Ticket `id = 3` (`TCK-K7JVZQ`) — keep in `Resolved` state

| ID | Check | Target / Probe | Expected Result | Status |
| --- | --- | --- | --- | --- |
| REG-01 | Auth guard | Unauthenticated `GET /admin/dashboard` | Redirects to login with warning; no `500` | Pending |
| REG-02 | Tracker & admin lookup | `TCK-K7JVZQ` on `/feedback/track` & `/admin/dashboard` | Matching `Resolved` row returned; no `500` | Pending |
| REG-03 | SQLi resilience | `' OR '1'='1` and `'; DROP TABLE tickets; --` | Clean empty/not-found state; `tickets` count unchanged | Pending |
| REG-04 | Session invalidation | Logout → Back → direct `GET /admin/dashboard` | Session cleared; stays blocked on login redirect | Pending |
| REG-05 | Registration enforcement | `unauthorized@gmail.com` & mismatched role/domain | Alert renders with no `500`; zero new `users` rows | Pending |
| REG-06 | EJS locals safety | `login.ejs`, `register.ejs`, `forgot-password.ejs`, `settings.ejs` | No `ReferenceError: successMessage is not defined` | Pending |

## Execution Notes
* Keep DevTools **Network** on **Preserve log** during `REG-01`–`REG-05`.
* Confirm `SELECT COUNT(*) FROM tickets;` and `SELECT id, email, role FROM users ORDER BY id DESC LIMIT 5;` after `REG-03` and `REG-05`.
* Log any new defects under a short `## Defects` section before merging.