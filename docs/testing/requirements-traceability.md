# Part A - Requirements Traceability

## Document Status

- Repository requirements source: `docs/requirements.md`
- Product overview source: `README.md`
- AI-assisted development log source: `README.md`, section "AI Disclosure"
- Database source: `config/school_feedback_db.sql`
- Implementation sources: `app.js`, `routes/*.js`, `middleware/*.js`, and `views/**/*.ejs`
- **Original instructor laboratory instructions were not found in the repository.**
- The repository does not contain a separate list labeled "Must requirements." The requirements below are derived only from the repository's documented functional requirements and acceptance criteria. The original laboratory document is required to verify exact Must priorities and required DEF, recap, and submission formats.

## Existing System Functions

- Public landing page with links to submit feedback, track status, register, and log in.
- Student, faculty, and staff account registration and login.
- Role-based session handling and logout.
- Profile viewing and display-name settings.
- Authenticated feedback submission with category, title, location, description, anonymity, and optional attachment.
- Ticket persistence and tracking-code generation.
- Public tracking by tracking code.
- Personal feedback list and ticket details.
- FAQ page.
- User dashboard with ticket statistics and campus announcements.
- Administrator dashboard with statistics, search, status filtering, ticket details, status updates, and official remarks.
- Protected admin routes based on the `admin` role.
- Server-side and browser-side form validation.
- Attachment type and size validation.

## AI-Assisted Development Log

The repository log identifies these AI-assisted scope items:

1. Refactoring and CSS modularization with `button.css` and shared navigation classes.
2. UI/UX refinements for container overflow and flex-shrink edge cases for high-contrast badge components.
3. Workflow standardization for branch naming, pull requests, and atomic commit practices.
4. Architectural evaluation to use soft status closure with `Closed/Resolved` instead of hard SQL deletion.

These are implementation/process evidence items, not new invented product requirements.

## Requirements Traceability List

| Requirement ID | Requirement Source | Priority Status | Documented Requirement | Implementation Evidence | Planned Test Cases |
|---|---|---|---|---|---|
| REQ-AUTH-001 | `docs/requirements.md` Functional Requirements; Use Case 1 | Must status unavailable in source document | Users can create accounts and log in securely. | `routes/authRoutes.js`, `views/auth/register.ejs`, `views/auth/login.ejs`, `users` table | TC-001, TC-002, TC-008 |
| REQ-AUTH-002 | `docs/requirements.md` Functional Requirements | Must status unavailable in source document | Credential inputs must be validated before processing. | Registration and login validation in `routes/authRoutes.js` | TC-002, TC-008, TC-010 |
| REQ-AUTH-003 | `docs/requirements.md` Acceptance Criteria | Must status unavailable in source document | Login and logout flow must be demonstrable. | `POST /auth/login`, `GET /auth/logout`, Express session in `app.js` | TC-001, TC-009 |
| REQ-AUTH-004 | `docs/requirements.md` Use Case 1 | Must status unavailable in source document | Registration requires name, email, password, and role, and saves the account. | `POST /auth/register`, `users` table | TC-001, TC-002, TC-010 |
| REQ-TICKET-001 | `docs/requirements.md` Functional Requirements; Use Case 3 | Must status unavailable in source document | Authenticated users can submit feedback with category, title, location, description, and optional attachment. | `routes/feedbackRoutes.js`, `views/feedback/new-ticket.ejs`, `tickets` table | TC-003, TC-004, TC-006, TC-011 |
| REQ-TICKET-002 | `docs/requirements.md` Functional Requirements | Must status unavailable in source document | Submitted records must persist in the database. | `INSERT INTO tickets` in `routes/feedbackRoutes.js`; MariaDB `tickets` table | TC-003 |
| REQ-TICKET-003 | `docs/requirements.md` Use Case 3 | Must status unavailable in source document | The system generates a tracking code after submission. | `TCK-` code generation in `routes/feedbackRoutes.js` | TC-003, TC-005 |
| REQ-TICKET-004 | `docs/requirements.md` Use Case 3; Functional Requirements | Must status unavailable in source document | Required ticket fields and category must be validated before saving. | Server validation in `routes/feedbackRoutes.js` | TC-004, TC-010 |
| REQ-TICKET-005 | `README.md` Features | Must status unavailable in source document | Optional attachment must be limited to supported files and 10 MB. | `middleware/uploadMiddleware.js`, browser file check in `views/feedback/new-ticket.ejs` | TC-006, TC-012 |
| REQ-TRACK-001 | `docs/requirements.md` Functional Requirements; Use Case 4 | Must status unavailable in source document | Users can track a ticket using a generated tracking code. | `POST /feedback/track`, `views/feedback/track-status.ejs` | TC-005 |
| REQ-TRACK-002 | `docs/requirements.md` Use Case 4 | Must status unavailable in source document | Tracking displays the current status and official remarks. | Tracking view and `tickets.status` / `tickets.admin_remarks` | TC-005, TC-015 |
| REQ-USER-001 | `README.md` Features | Must status unavailable in source document | Users can view their own feedback history and ticket details. | `GET /feedback/mine`, `GET /feedback/details/:id`, dashboard route | TC-007 |
| REQ-USER-002 | `README.md` Features | Must status unavailable in source document | Users can view profile and update display name. | `GET /auth/profile`, `POST /auth/settings` | TC-013 |
| REQ-ADMIN-001 | `docs/requirements.md` Functional Requirements; Use Case 5 | Must status unavailable in source document | Administrators can view all submitted tickets. | `GET /admin/dashboard`, `admin/dashboard.ejs` | TC-014 |
| REQ-ADMIN-002 | `docs/requirements.md` Functional Requirements; Use Case 5 | Must status unavailable in source document | Administrators can update ticket status and official remarks. | `POST /admin/ticket/:id/update`, `admin/dashboard.ejs` | TC-015 |
| REQ-SEC-001 | `docs/requirements.md` Functional Requirements | Must status unavailable in source document | Unauthorized users must not access protected admin areas. | `isAdmin` in `routes/adminRoutes.js` and `middleware/authMiddleware.js` | TC-008 |
| REQ-SEC-002 | `docs/requirements.md` Functional Requirements; Non-Functional Requirements | Must status unavailable in source document | Authentication and sessions must be securely managed. | Express session configuration in `app.js`; password hashing for new accounts | TC-009 |
| REQ-SEC-003 | `docs/requirements.md` Functional Requirements | Must status unavailable in source document | Submission and credential inputs must be validated and not blindly stored. | Server-side parameter validation and MySQL parameterized queries | TC-010, TC-004 |
| REQ-NFR-001 | `docs/requirements.md` Non-Functional Requirements | Must status unavailable in source document | Validation errors should be clear. | Alert-error rendering in auth and feedback views | TC-002, TC-004 |
| REQ-NFR-002 | `docs/requirements.md` Non-Functional Requirements | Must status unavailable in source document | Pages should be easy to navigate and usable across desktop and mobile. | Responsive CSS and `aria-*` labels in views | TC-016, TC-017 |
| REQ-NFR-003 | `docs/requirements.md` Non-Functional Requirements | Must status unavailable in source document | Code should be organized into routes, views, middleware, and configuration. | Existing folder structure | TC-018 |
| REQ-AI-001 | `README.md` AI Disclosure - Refactoring/CSS Modularization | Must status unavailable in source document | Shared navigation button styling should be defined in a standalone CSS module. | `public/css/button.css` and button classes in dashboard/admin views | TC-019 |
| REQ-AI-002 | `README.md` AI Disclosure - UI/UX Refinements | Must status unavailable in source document | Badge and container layouts should remain readable without overflow. | Flex-shrink and `overflow` rules in dashboard/admin markup and CSS | TC-020 |
| REQ-AI-003 | `README.md` AI Disclosure - Workflow Standardization | Must status unavailable in source document | AI-assisted branch, pull request, and commit practices should follow a consistent workflow. | Not an app runtime requirement; repository process evidence is needed | TC-021 |
| REQ-AI-004 | `README.md` AI Disclosure - Architectural Evaluation | Must status unavailable in source document | Ticket closure should use soft status values rather than deletion. | Status update SQL and `Resolved/Closed` enum values | TC-022 |

## Coverage Summary

- The traceability list contains 25 requirement IDs.
- Planned test IDs span TC-001 through TC-022.
- AI-assisted scope items have dedicated test cases: TC-019 through TC-022.
- 15 application execution cases are required as the minimum; TC-001 through TC-017 provide positive, negative, boundary, security, and accessibility coverage.
- TC-018 through TC-022 cover architecture, process, and AI-log-specific evidence.

## Participation Required Before Test-Case Approval

Please provide or place in the repository:

1. The original instructor laboratory instructions (PDF, DOCX, or image/text copy), including the exact definitions for every testing type and the required DEF/recap formats.
2. Confirmation whether the 25 repository-derived requirements are to be treated as the correct Must requirements, or an instructor-provided Must list.
3. GitHub branch/PR/commit evidence if TC-021 is to be executed; the current workspace is not identified as a Git repository.
