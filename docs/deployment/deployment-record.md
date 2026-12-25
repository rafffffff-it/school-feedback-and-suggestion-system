## Host Pre-Flight Check (Part B.1)

- **Host:** EthioDeploy
- **Live URL:** https://school-feedback-and-suggestion-system.ethiodeploy.app
- **Free use through Week 18:** Yes — permanent $0/month free tier (no time-based expiration; quota-governed)
- **Managed / reachable MySQL:** Yes — managed MySQL 8.4 (512 MB free storage cap)
- **No-credit-card sign-up:** Yes
- **Idle sleep / cold-start behavior:** Yes — web services sleep after 30 minutes idle and wake on next request (explains container restarts on Dec 24–25)
- **Readable logs:** Yes — EthioDeploy container logs (`All Logs 06`, `Error 00`, `Warning 00`)
- **Automatic HTTPS:** Yes — served over HTTPS with Cloudflare headers (`.ethiodeploy.app` subdomain)

## Host Pre-Flight Check (Part B.1)

- **Host:** EthioDeploy
- **Live URL:** https://school-feedback-and-suggestion-system.ethiodeploy.app
- **Free use through Week 18:** Yes — permanent $0/month free tier (no time-based expiration; quota-governed)
- **Managed / reachable MySQL:** Yes — managed MySQL 8.4 (512 MB free storage cap)
- **No-credit-card sign-up:** Yes
- **Idle sleep / cold-start behavior:** Yes — web service sleeps after 30 minutes of inactivity and wakes on the next request; during verification, active checks while the local laptop stayed on coincided with keeping the deployment exercised (logs show restarts at Dec 24 12:29:43 and Dec 25 03:42:45)
- **Readable logs:** Yes — EthioDeploy container logs (`All Logs 06`, `Error 00`, `Warning 00`)
- **Automatic HTTPS:** Yes — served over HTTPS with Cloudflare headers (`.ethiodeploy.app` subdomain)

## Deployment Execution Record (Part B.2)

- **2a. Main branch & tests:** Verified — `npm test` passed locally after XAMPP MariaDB recovery (`ECONNREFUSED` resolved).
- **2b–2c. Host & database:** Verified — EthioDeploy app connected to GitHub; managed MySQL 8.4 provisioned (`sessions`, `tickets`, `users` verified; credentials kept in host config, omitted here).
- **2d. Environment & TLS:** Verified — `NODE_ENV=production`, `SESSION_SECRET` (write-only), and `DB_*` runtime variables set; `DB_SSL` documented as a follow-up check in `.env.example`.
- **2e. Build & start:** Verified — build `npm ci`, start `npm start` (Node 22, listening on port `3000`).
- **2f. Schema & migrations:** Verified — applied `db/schema.sql`, patched live `tickets` via `ALTER TABLE` for `is_anonymous` and `attachment_path` after `ER_BAD_FIELD_ERROR` (`1054`), confirmed `ERROR 1060 (42S21)` after a `25310ms` SQL Editor timeout (`id=4493`), and updated `db/schema.sql` in Git to include both columns.
- **2g. Pre-traffic logs:** Verified — inspected container logs prior to opening the live URL (`All Logs 06`, `Error 00`, `Warning 00`; `01-deploy-logs.png`).
- **2h. Privileged role setup:** Verified — admin1.test@cspc.edu.ph (id=1, Admin) confirmed with role = 'admin' in MySQL 8.4 (users.password column; prefix redacted in screenshot), and role accounts use $2 bcrypt hashes.

