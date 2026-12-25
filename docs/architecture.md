# EDUVoice — Architecture Note

## 1. System Overview & Boundaries

EDUVoice is a server-rendered web application for collecting, tracking, and triaging campus feedback and suggestions. In production, it runs on EthioDeploy (`https://school-feedback-and-suggestion-system.ethiodeploy.app`) using Node.js (Node 22), Express, EJS templates, and modular CSS (`style.css`, `button.css`), backed by MySQL 8.4.

- **Application boundary:** Handles routing, session cookies, CSRF checks, authentication, RBAC guards, form/attachment ingestion, and HTML rendering.
- **Persistence boundary:** Stores user accounts, feedback tickets, and session records in MySQL 8.4 (subject to EthioDeploy free-tier limits: 512 MB database cap and 30-minute idle sleep).
- **External/client boundary:** Browsers load EJS views and modular CSS from the app, while optional data visualizations use Chart.js via CDN (ticket submission and triage remain usable offline).
- **Sanitization boundary:** Documentation, screenshots, and repository files exclude raw passwords, `bcrypt` hashes, session cookies, and local machine paths.

## 2. Request, Auth & RBAC Flow

1. **Public entry (`/auth/login`):** Renders the sign-in form. Credential verification checks submitted passwords against `bcrypt` (`$2`) hashes stored in `users.password`.
2. **Session & CSRF layer:** Authenticated requests rely on server-backed sessions and CSRF middleware to bind state-changing actions to verified sessions.
3. **Submitter flow (`/feedback/mine` & ticket creation):** Authenticated users (`student`, `staff`, `faculty`, or `admin`) submit feedback (with optional anonymity and attachment metadata) and reload their own queue to confirm status transitions.
4. **Admin triage flow (`/admin/dashboard` & ticket updates):** Role-based access control restricts queue filtering, status transitions (`Submitted`/`Pending`, `Under Review`, `In Progress`, `Resolved`, `Closed`), and review notes to `admin` accounts (such as `admin1.test@cspc.edu.ph`).
5. **Denial behavior (documented deviation):** Unauthenticated or non-admin requests to `/admin/dashboard` render the login view with the denial notice (`YOU ARE NOT ALLOWED TO ACCESS THIS PAGE!`) rather than returning an HTTP `302`/`303` redirect.

## 3. Data Model & Schema Reconciliation

- **`users`:** Stores account credentials in `password` (`varchar(255)`) and role assignments in `role` (`enum('student','staff','faculty','admin')`, defaulting to `'student'`).
- **`tickets`:** Tracks submissions with tracking codes (`TCK-*`), status/review fields, `is_anonymous`, and `attachment_path`.
- **`sessions`:** Persists active session state for authenticated browser clients.
- **Drift handling:** Production MySQL 8.4 reconciliation applied `ALTER TABLE` statements to add `is_anonymous` and `attachment_path` after an `ER_BAD_FIELD_ERROR` (`1054`). `db/schema.sql` and any versioned migrations must stay synchronized with these columns before clean-clone or re-provision runs.

## 4. Deployment & Operational Trade-offs

- **Build & runtime:** `npm ci` followed by `npm start` on Node 22 (port `3000` where configured), with environment secrets stored as write-only host variables.
- **Auditability over deletion:** Tickets use soft status closures (`Resolved`/`Closed`) rather than destructive SQL deletes so triage history remains traceable.
- **Cold starts & recovery:** 30-minute idle sleep can delay initial requests or SQL editor queries; rollbacks rely on redeploying the last known-good commit and restoring or applying tested compensating database changes.
- **Deferred security/UX gaps:** Password reset requests do not yet dispatch email links, and unauthenticated protected-route responses remain a documented `403`/denial-screen behavior rather than a redirect.