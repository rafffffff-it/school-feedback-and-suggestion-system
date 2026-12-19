# Defect Log

| ID | Title | Severity | Priority | Status | Assigned |
|---|---|---|---:|---|---|
| DEF-005 | Logout uses a state-changing GET route | Major | P1 | Fixed (local working tree) | Copilot / Project team |
| DEF-004 | Student can open another student's ticket by changing the details URL id | Critical | P1 | Fixed (local working tree) | Copilot / Project team |
| DEF-003 | Registration POST accepts an admin role | Critical | P1 | Fixed (local working tree) | Copilot / Project team |
| DEF-002 | Auth pages request the wrong stylesheet path | Medium | P2 | Fixed (local working tree) | Copilot / Project team |
| DEF-001 | Unsupported attachment shows an HTTP 500 stack trace | High | P1 | Fixed (local working tree) | Copilot / Project team |

## DEF-001

- **ID:** DEF-001
- **Title:** Unsupported attachment shows an HTTP 500 stack trace
- **Found by:** Automated browser execution, 2026-12-19
- **Test case:** TC-12
- **Build:** Local working tree after attachment fix; commit hash pending
- **Environment:** Chromium, Windows 11, Node.js, XAMPP MariaDB
- **Steps to Reproduce:** 1. Log in as `student1@lab.local`. 2. Open `/feedback/new`. 3. Complete valid fields. 4. Choose `malware.exe`. 5. Submit.
- **Actual:** HTTP 500 displayed `Only images (JPG, PNG, GIF) and PDF files are allowed!` plus Multer and Express stack-trace lines.
- **Expected:** HTTP 400; form stays open with a clear disallowed-file message; no ticket is inserted.
- **Severity:** High
- **Priority:** P1
- **Traces to:** REQ-TICKET-005, TC-12
- **Evidence:** `docs/evidence/TC-012-retest.png`
- **Assigned:** Copilot / Project team
- **Status:** Fixed (local working tree)
- **Retest:** 2026-12-19, Pass; browser received HTTP 400 and form-level message.

## DEF-002

- **ID:** DEF-002
- **Title:** Auth pages request the wrong stylesheet path
- **Found by:** Automated browser execution, 2026-12-19
- **Test case:** TC-26
- **Build:** Local working tree after stylesheet fix; commit hash pending
- **Environment:** Chromium, Windows 11, Node.js
- **Steps to Reproduce:** 1. Open `/auth/login`, `/auth/register`, and `/auth/forgot-password`. 2. Inspect the Network/Console output.
- **Actual:** Browser refused `/public/css/style.css` because it was returned as HTML or had the wrong MIME type.
- **Expected:** Each auth page loads `/css/style.css` successfully.
- **Severity:** Medium
- **Priority:** P2
- **Traces to:** REQ-NFR-002, TC-26
- **Evidence:** `docs/evidence/TC-002-retest.png`
- **Assigned:** Copilot / Project team
- **Status:** Fixed (local working tree)
- **Retest:** 2026-12-19, Pass; login, register, and forgot-password loaded `/css/style.css`.

## DEF-003

- **ID:** DEF-003
- **Title:** Registration POST accepts an admin role
- **Found by:** Security browser execution, 2026-12-19
- **Test case:** TC-23
- **Build:** Local working tree after role fix; commit hash pending
- **Environment:** Chromium, Windows 11, XAMPP MariaDB
- **Steps to Reproduce:** 1. POST `/auth/register` with name, email, password, and `role=admin`. 2. Login with the created account. 3. Open `/admin/dashboard`.
- **Actual:** The application created and promoted an account in the initial test.
- **Expected:** Public registration always creates a student account; no privileged role can be selected or posted.
- **Severity:** Critical
- **Priority:** P1
- **Traces to:** REQ-AUTH-004, REQ-SEC-001, TC-23
- **Evidence:** `docs/evidence/TC-SEC-ROLE-retest.png`
- **Assigned:** Copilot / Project team
- **Status:** Fixed (local working tree)
- **Retest:** 2026-12-19, Pass; retest account role was `student` and `/admin/dashboard` returned 403.

## DEF-004

- **ID:** DEF-004
- **Title:** Student can open another student's ticket by changing the details URL id
- **Found by:** Security browser execution, 2026-12-19
- **Test case:** TC-24
- **Build:** Local working tree after ownership check; commit hash pending
- **Environment:** Chromium, Windows 11, XAMPP MariaDB
- **Steps to Reproduce:** 1. Login as S1 and create ticket id 8. 2. Logout. 3. Login as S2. 4. Navigate to `/feedback/details/8`.
- **Actual:** S2 received the full detail page for S1's ticket.
- **Expected:** HTTP 404 `Ticket not found.` and no ticket data.
- **Severity:** Critical
- **Priority:** P1
- **Traces to:** REQ-SEC-001, REQ-USER-001, TC-24
- **Evidence:** `docs/evidence/TC-SEC-CROSS-retest.png`
- **Assigned:** Copilot / Project team
- **Status:** Fixed (local working tree)
- **Retest:** 2026-12-19, Pass; S2 received HTTP 404.

## DEF-005

- **ID:** DEF-005
- **Title:** Logout uses a state-changing GET route
- **Found by:** Security browser execution, 2026-12-19
- **Test case:** TC-25
- **Build:** Local working tree after logout route fix; commit hash pending
- **Environment:** Chromium, Windows 11
- **Steps to Reproduce:** 1. Login as S2. 2. Navigate to `/auth/logout` with GET.
- **Actual:** GET logged out the session before the route was changed.
- **Expected:** GET is rejected; logout requires POST and redirects only after an explicit form submission.
- **Severity:** Major
- **Priority:** P1
- **Traces to:** REQ-SEC-002, TC-25
- **Evidence:** `docs/evidence/TC-SEC-LOGOUT-retest.png`
- **Assigned:** Copilot / Project team
- **Status:** Fixed (local working tree)
- **Retest:** 2026-12-19, Pass; GET returned `Cannot GET /auth/logout`, and POST logout redirected to login and destroyed the session.
