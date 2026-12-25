# EDUVoice — Turnover & Handoff Note

## 1. System Snapshot

- **Project:** EDUVoice — School Feedback & Suggestion System
- **Repository:** `https://github.com/rafffffff-it/school-feedback-and-suggestion-system`
- **Live URL:** `https://school-feedback-and-suggestion-system.ethiodeploy.app`
- **Host & Runtime:** EthioDeploy (permanent $0/month free tier, 512 MB DB cap, 30-minute idle sleep), Node 22, Express, EJS, MySQL 8.4
- **Build & Start:** `npm ci` / `npm start` (port `3000` where configured)

## 2. Accounts & Access (No Passwords in Repo)

- **Privileged admin account:** `admin1.test@cspc.edu.ph` (`id=1`, `role = 'admin'`) verified with a `$2` `bcrypt` hash in `users.password`.
- **Demo credentials:** Provided separately in the panel/evaluator brief—never committed to Git or placed in `README.md`.
- **Secrets & environment variables:** Stored as write-only variables in EthioDeploy (`NODE_ENV`, `SESSION_SECRET`, `DB_*`). Rotate `SESSION_SECRET` and any seeded passwords after grading or before wider rollout.

## 3. Verified Baseline (As of Dec 25, 2026)

- **Deployment & logs:** `docs/deployment/deployment-record.md` (B.1 pre-flight and B.2a–2h verified; pre-traffic logs clean with `All Logs 06`, `Error 00`, `Warning 00`).
- **Smoke & E2E tests:** `docs/deployment/smoke-test.md` with screenshots `01`–`09` (`06a-ticket-ui.png`, `07-admin-ticket-update.png`, `08-submitter-status-verified.png`, `09-post-logout-protected.png`).
- **Schema & architecture:** `docs/schema.md` and `docs/architecture.md` match the reconciled live MySQL 8.4 tables (`users.password`, `users.role`, `tickets.is_anonymous`, `tickets.attachment_path`).

## 4. Known Deferred Items & Handoff Actions

- **Protected-route response:** Unauthenticated requests to `/admin/dashboard` render the login denial screen (`403` behavior) instead of a `302`/`303` redirect.
- **Schema parity:** Keep `db/schema.sql` synced with the `ALTER TABLE` additions (`is_anonymous`, `attachment_path`) before fresh provisioning.
- **TLS / `.env.example`:** Confirm `DB_SSL` is documented and tested against target MySQL requirements.
- **Offline charts & password reset:** Chart.js loads via CDN (ticket workflows still work offline); password reset does not yet send email links (no mail provider configured).
- **Round 2 / UAT evidence:** Add live UAT observations, the counterpart URL, the original Round 1 critique attachment in `docs/round2/critique-to-change.md`, and a linked defect log before final submission.

## 5. How to Run, Check & Roll Back

- **Clean clone check:** `git clone` -> `npm ci` -> copy `.env.example` to `.env` -> apply `db/schema.sql` -> run `npm test` -> start the app.
- **Reading logs:** Inspect container/runtime logs in the EthioDeploy dashboard (expect cold-start restarts after 30 minutes of inactivity).
- **Rolling back:** Redeploy the last known-good Git commit and re-run `npm ci` / `npm start`; restore from a pre-change backup or apply a tested compensating migration for any database regression.

## 6. Team Contacts / Owners

- **Rafael Bricenio:** Backend, routes, business logic, database
- **Aris Robert Lagatic:** Frontend, pages, forms, UI
- **Luther John Morata:** Frontend, database, authentication, testing (`feature/login-and-registration`)