# EDUVoice — School Feedback & Suggestion System

EDUVoice is a centralized campus feedback and suggestion platform that lets students, faculty, and staff submit categorized tickets with tracking codes, monitor progress, and receive administrative updates, while giving administrators a role-protected triage queue and notice management.

## Live URL

- **Production:** `https://school-feedback-and-suggestion-system.ethiodeploy.app`[cite: 2, 4, 5, 6]

## Team Members

- **Rafael Bricenio** — Backend, routes, business logic, database
- **Aris Robert Lagatic** — Frontend, pages, forms, UI
- **Luther John Morata** — Frontend, database, authentication, testing (including `feature/login-and-registration`)

## Features

- **Campus Portal (Students, Staff, Faculty):** Register and sign in, submit feedback with optional anonymity and attachments, track statuses (`Submitted` / `Pending`, `Under Review`, `In Progress`, `Resolved`, `Closed`), and read campus notices.
- **Admin Triage Panel:** Search/filter tickets, update statuses and review notes (soft closures to preserve audit trails), and manage campus notices.
- **Access Control:** Session-backed authentication, CSRF protection, `bcrypt` (`$2`) password hashing, and RBAC guards on admin routes[cite: 1, 5, 6].

## Technology

- **Runtime & Framework:** Node.js (Node 22 in production), Express, EJS templates
- **Database:** MySQL 8.4 in production (MariaDB / XAMPP supported locally)
- **Security & Testing:** Session auth, CSRF middleware, `bcrypt`, Vitest, Supertest
- **Frontend Assets:** Modular CSS (`style.css`, `button.css`), Chart.js (CDN)

## Setup from a Clean Clone

1. Clone the repository and enter the project directory:
   ```bash
   git clone [https://github.com/rafffffff-it/school-feedback-and-suggestion-system.git](https://github.com/rafffffff-it/school-feedback-and-suggestion-system.git)
   cd school-feedback-and-suggestion-system

2. Install Dependencies:
   npm ci

3. Copy .env.example to .env (never commit .env, credentials, or hashes). 

4. Provision the database and apply db/schema.sql, then confirm any required ALTER TABLE columns (is_anonymous attachment_path) before starting.

5. Run npm test to verify routes and middleware, then start the server.

## Environment Variables

Variable       | Required     | Purpose
NODE_ENV       | Yes          | Runtime mode (production in deployed environments).
PORT           | Optional     | HTTP port (production uses 3000 where configured).
SESSION_SECRET | Yes          | Session signing key (store as write-only in host secrets).
DB_HOST        | Yes          | MySQL/MariaDB hostname.
DB_PORT        | Yes          | Database port (default 3306).
DB_NAME        | Yes          | Target database name.
DB_USER        | Yes          | Database user with privileges on DB_NAME.
DB_PASSWORD    | Yes          | Database password (never put credentials in docs).
DB_SSL         | Optional     | TLS/SSL toggle for database connections.

## Database

1. Tables: users, tickets, and sessions.
2. users: Uses password (varchar(255)) for bcrypt hashes and role (enum('student','staff','faculty','admin'), default 'student').
3. tickets: Includes tracking codes (TCK-*), is_anonymous, and attachment_path.
4. Schema Parity: Live MySQL 8.4 reconciliation added is_anonymous and attachment_path via ALTER TABLE; keep db/schema.sql updated to match.

## Routes

Method & Path           | Access          | Purpose
GET /auth/login         | Public          | Renders login view.
POST /auth/login        | Public          | Authenticates against bcrypt hashes and starts session.
POST /auth/logout       | Authenticated   | Destroys session and clears auth state.
GET /feedback/mine      | Authenticated   | Shows submitter tickets and status updates[cite: 2, 4].
POST /feedback          | Authenticated   | Creates a ticket (with optional anonymity/attachment).
GET /admin/dashboard    | Admin           | Admin triage queue; denied to guests/non-admins.
POST /admin/tickets/:id | Admin           | Updates ticket status and review notes[cite: 3].

## Testing

- **Automated:**  npm test (Vitest + Supertest).
- **Smoke & E2E:** See docs/deployment/smoke-test.md for curl checks, ticket creation, admin updates, submitter reload verification, and post-logout route protection.

## Deployment

- **Host:** EthioDeploy (permanent free tier, 512 MB DB limit, 30-minute idle sleep).
- **Build & Start:** npm ci followed by npm start (Node 22, port 3000).
- **Applying a Schema Change:** Back up first, apply db/schema.sql or targeted ALTER TABLE statements in SQL Editor, verify with SHOW COLUMNS FROM <table>;, and commit db/schema.sql updates.
- **Reading Logs:** Check deployment/runtime logs in the EthioDeploy dashboard before and after smoke tests.
- **Rolling Back:** Redeploy the last known-good commit and re-run npm ci / npm start; restore from pre-change backup or run a tested compensating migration if schema drift occurred.

## Known Issues (Deferred Defects)

- **Protected-route unauthenticated response:** Unauthenticated hits to /admin/dashboard render the denial login screen rather than a 302/303 redirect.
- **Idle spin-up latency:** Free-tier 30-minute idle sleep can delay initial requests or SQL editor runs.
- **Schema/migration drift:** Manual ALTER TABLE fixes must stay synced with db/schema.sql.
- **Password reset flow:** Reset requests are acknowledged without sending email (no mail provider configured).
- **Offline charts:** Chart.js loads via CDN; charts may not render offline while ticket workflows remain usable.
- **UAT & critique evidence:** Real UAT participants, live counterpart URL, Round 1 critique attachment, and a linked defect log still need to be finalized before final panel submission.

## AI-Use Disclosure
Generative AI tools (Google Gemini and GitHub Copilot on feature/login-and-registration) assisted with CSS modularization (button.css), sidebar badge layout fixes, Git workflow conventions, soft-closure design notes, and documentation drafting. All code, SQL checks, security controls, and browser/database outcomes were manually reviewed and verified by the team.

## License
Add the repository's licence file (for example, MIT or institutional coursework terms) and reference it here.


