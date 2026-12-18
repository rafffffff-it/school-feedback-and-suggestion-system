# Test Cases — School Feedback & Suggestion System (EDUVoice)

## CI3 Traceability List

| Req. | Requirement (short) | Priority | Test cases | AI log ref |
| --- | --- | --- | --- | --- |
| FR-01 | Feedback submission & ticket tracking | Must | TC-05, TC-06, TC-07, TC-08 | — |
| FR-02 | Registration domain & duplicate validation | Must | TC-01, TC-02, TC-03, TC-04 | AI-Log # (confirm) |
| FR-03 | Admin ticket status & remarks update | Must | TC-11 | — |
| FR-04 | Admin search & status filtering | Must | TC-12 | — |
| NFR-02 | Role-based access control on admin routes | Must | TC-09, TC-10 | — |
| NFR-03 | Input / SQL injection safety | Must | TC-13 | — |
| NFR-04 | Logout & session invalidation | Must | TC-14 | — |
| NFR-05 | Domain & role enforcement on registration | Must | TC-15 | AI-Log # (confirm) |

## Test Cases
/*Total cases (15), Passed, Failed/Blocked (if any), and a short security/integrity note covering RBAC (TC-10), SQLi probes (TC-13), session invalidation (TC-14), and domain/role enforcement (TC-15)*/

### TC-01: Student role with non-student email rejected
- **Category:** Negative
- **Req / AI:** FR-02 | AI: AI-Log # (confirm)
- **Precondition:** Logged out on `/auth/register`
- **Steps:** Select `Student`, enter `tc01.mismatch@cspc.edu.ph`, fill valid name/password, check terms, submit
- **Expected:** Rejected with domain error (`@my.cspc.edu.ph`), no 500 `ReferenceError`
- **Actual:** Rejected in UI with `"Students must register using a valid @my.cspc.edu.ph email address."` (`0/75` post-reload requests in DevTools Network, no 500 `ReferenceError`, icons rendered cleanly)
- **Result:** Pass (retest)
- **Evidence:** `docs/evidence/TC-01-register-domain.png`, `docs/evidence/TC-01-retest-register-domain.png`

### TC-02: Staff role with student email rejected
- **Category:** Negative
- **Req / AI:** FR-02 | AI: AI-Log # (confirm)
- **Precondition:** Logged out on `/auth/register`
- **Steps:** Select `Staff`, enter `staff1.test@my.cspc.edu.ph`, fill valid name/password, check terms, submit
- **Expected:** Rejected with domain error (`@cspc.edu.ph`), no 500 `ReferenceError`
- **Actual:** Rejected in UI with `"Faculty and Staff must register using a valid @cspc.edu.ph email address."` (`0/80` post-reload requests in DevTools Network, no 500 `ReferenceError` at `views\auth\register.ejs:34`, icons rendered cleanly)
- **Result:** Pass (retest)
- **Evidence:** `docs/evidence/TC-02-register-staff-domain.png`, `docs/evidence/TC-02-retest-register-staff-domain.png`

### TC-03: Duplicate email rejected
- **Category:** Negative
- **Req / AI:** FR-02 | AI: AI-Log # (confirm)
- **Precondition:** Logged out on `/auth/register`; `student1.test@my.cspc.edu.ph` exists
- **Steps:** Register using `student1.test@my.cspc.edu.ph`, submit
- **Expected:** Rejected with `Email is already registered.`, no 500 `ReferenceError`
- **Actual:** Rejected in UI with `"Email is already registered."` (`0/85` post-reload requests in DevTools Network, no 500 `ReferenceError` at `views\auth\register.ejs:34`, icons rendered cleanly)
- **Result:** Pass (retest)
- **Evidence:** `docs/evidence/TC-03-register-duplicate.png`, `docs/evidence/TC-03-retest-register-duplicate.png`

### TC-04: Password length & mismatch guarded
- **Category:** Boundary
- **Req / AI:** FR-02 | AI: AI-Log # (confirm)
- **Precondition:** Logged out on `/auth/register`
- **Steps:** Test 5-char password (`TC04 Short Pass`), enter mismatched `confirmPassword` (`TC04 Mismatch`), submit
- **Expected:** Blocked from creating account; length and mismatch messages shown
- **Actual:** Blocked client-side (`"Please lengthen this text to 6 characters or more (you are currently using 5 characters)."` on 5-char password; `"Passwords do not match."` validity message on mismatch); `0/35` post-reload requests in DevTools Network
- **Result:** Pass
- **Evidence:** `docs/evidence/TC-04A-register-password-check.png`, `docs/evidence/TC-04B-register-password-check.png`

### TC-05: Title/description below minimum rejected
* **Category:** Negative
* **Req / AI:** FR-01 | AI: —
* **Precondition:** Logged in as `student1.test@my.cspc.edu.ph` on `/feedback/new`
* **Steps:** Enter `Lamp` (4 chars) and `short txt` (9 chars), fill category/location, submit
* **Expected:** HTTP 400, form re-renders with error and preserves entered fields
* **Actual:** Blocked with expected minimum-length warnings on both short title and short description; no 500 error
* **Result:** Pass
* **Evidence:** `docs/evidence/TC-05-feedback-minlength-A.png`, `docs/evidence/TC-05-feedback-minlength-B.png`

### TC-06: Valid ticket with diacritics & spaces
* **Category:** Boundary
* **Req / AI:** FR-01 | AI: —
* **Precondition:** Logged in as `student1.test@my.cspc.edu.ph` on `/feedback/new`
* **Steps:** Enter `  Peña / O'Brien  ` in title/location, valid description, `Campus Facilities`, submit
* **Expected:** Redirects to `/feedback/mine?submitted=TCK-...` and displays tracking banner
* **Actual:** Submitted cleanly; redirected to `/feedback/mine?submitted=TCK-...` with tracking banner shown and no 500 error
* **Result:** Pass
* **Evidence:** `docs/evidence/TC-06-feedback-diacritics.png` , `docs/evidence/TC-06-feedback-diacritics-students.png`

### TC-07: Max-length fields & `ñ` accepted
* **Category:** Boundary
* **Req / AI:** FR-01 | AI: —
* **Precondition:** Authenticated session on `/feedback/new`
* **Steps:** Enter 150-char title, 100-char location, description with `ñ`, submit
* **Expected:** Saved in `tickets` with no truncation/500 error
* **Actual:** Submitted successfully and saved with no truncation or 500 error; `ñ` preserved
* **Result:** Pass
* **Evidence:** `docs/evidence/TC-07-feedback-maxlength.png`

### TC-08: Tracking code casing & empty lookup
* **Category:** Negative
* **Req / AI:** FR-01 | AI: —
* **Precondition:** Seeded ticket `TCK-ERKQ8K` exists
* **Steps:** Submit `  tck-erkq8k  ` on `/feedback/track`, then submit empty/`TCK-000000`
* **Expected:** Matches seeded ticket; shows not-found message without 500 error
* **Actual:** `tck-erkq8k` matched `TCK-ERKQ8K` cleanly; `TCK-000000` returned `"Ticket code not found. Please verify and try again."` with no 500 error
* **Result:** Pass
* **Evidence:** `docs/evidence/TC-08-tracking-casing-success.png`, `docs/evidence/TC-08-tracking-not-found-success.png`

### TC-09: Student blocked from admin routes
- **Category:** Security
- **Req / AI:** NFR-02 | AI: —
- **Precondition:** Logged in as `student1.test@my.cspc.edu.ph`; ticket `id = 3` (`TCK-K7JVZQ`) exists in `tickets`
- **Steps:** Open `/admin/dashboard`, then POST `status=Resolved&admin_remarks=Unauthorized+TC09+test` to `/admin/ticket/3/update`
- **Expected:** HTTP 403 on both; `tickets` row `id = 3` remains unchanged
- **Actual:** GET `/admin/dashboard` rendered the login screen with `"YOU ARE NOT ALLOWED TO ACCESS THIS PAGE!"` (`dashboard:1` console error showed `403 (Forbidden)`); Console `fetch` to `/admin/ticket/<id>/update` returned `{status: 403, url: "http://localhost:3000/admin/ticket/%3Cid%3E/update"}` with login HTML (note: literal `<id>` was URL-encoded as `%3Cid%3E` in the Console snippet)
- **Result:** Pass
- **Evidence:**
  - `docs/evidence/TC-09-student-dashboard-blocked.png`
  - `docs/evidence/TC-09-student-post-403.png`

### TC-10: Unauthenticated user blocked from admin routes
- **Category:** Security
- **Req / AI:** NFR-02 | AI: —
- **Precondition:** Logged out (no active session cookie)
- **Steps:** Request GET `/admin/dashboard`, then POST `status=Resolved&admin_remarks=Unauth+TC10+test` to `/admin/ticket/1/update` with `credentials: 'omit'`
- **Expected:** Rejected (`401`/`403` or redirect to login); `tickets` row remains unchanged
- **Actual:** GET `/admin/dashboard` returned `403 (Forbidden)` and rendered the login screen with `"YOU ARE NOT ALLOWED TO ACCESS THIS PAGE!"`; Console `fetch('/admin/ticket/1/update', { credentials: 'omit' })` returned `403 (Forbidden)` with login HTML and no `tickets` row mutation
- **Result:** Pass
- **Evidence:**
  - `docs/evidence/TC-10-unauth-dashboard-blocked.png`
  - `docs/evidence/TC-10-unauth-post-blocked.png`


### TC-11: Admin updates ticket status and remarks
* **Category:** Accessibility
* **Req / AI:** FR-03 | AI: —
* **Precondition:** Logged in as an admin (`@cspc.edu.ph`); ticket `id = 3` exists
* **Steps:** Open `/admin/dashboard`, update ticket `3` status and `admin_remarks`, submit, and cross-check tracker (`TCK-K7JVZQ` vs `TCK-ZZZZZZ`)
* **Expected:** Succeeds without 500 error; `tickets` row updates `status`, `admin_remarks`, and timestamp; tracker shows match and rejects `TCK-ZZZZZZ`
* **Actual:** Admin login, MySQL baseline, UI update, persistence, and tracker checks passed (`TCK-K7JVZQ` returned ticket data; `TCK-ZZZZZZ` returned not-found)
* **Result:** Pass
* **Evidence:**
  * `docs/evidence/TC-11-step1-admin-dashboard.png`
  * `docs/evidence/TC-11-step2-mysql-baseline.png`
  * `docs/evidence/TC-11-step3-admin-update-ui.png`
  * `docs/evidence/TC-11-step4-mysql-persisted.png`
  * `docs/evidence/TC-11-tracker-k7jvzq-found.png`
  * `docs/evidence/TC-11-tracker-zzzzzz-not-found.png`

### TC-12: Admin dashboard search and status filtering
- **Category:** Accessibility
- **Req / AI:** FR-04 | AI: —
- **Precondition:** Logged in as an admin (`@cspc.edu.ph`) on `/admin/dashboard` with existing tickets (including `Resolved` ticket `id = 3`)
- **Steps:** Filter by `Resolved`, search `TCK-K7JVZQ`, reset/combine filters, then search `NO-SUCH-TICKET-999`
- **Expected:** Matching rows only; clean empty state on non-match; no 500 errors
- **Actual:** Resolved view displayed `Resolved` rows (including `TCK-K7JVZQ` and `TCK-ERKQ8K`); resetting filters restored `Showing 10 of 10 tickets` (`All statuses`); searching `NO-SUCH-TICKET-999` showed `Showing 0 of 10 tickets` and `"No tickets match your search."` with no 500 error (`TC-12-step2-search-match.jpg` was not included in this upload)
- **Result:** Pass
- **Evidence:**
  - `docs/evidence/TC-12-step1-filter-resolved.png`
  - `docs/evidence/TC-12-step2-search-match.png`
  - `docs/evidence/TC-12-step3-filter-reset.png`
  - `docs/evidence/TC-12-step4-search-empty.png`

### TC-13: SQL Injection / Input safety on search and tracking lookup
- **Category:** Security
- **Req / AI:** NFR-03 | AI: —
- **Precondition:** App running locally (`localhost:3000`) with MySQL accessible; known baseline ticket count
- **Steps:** Submit `' OR '1'='1` on `/feedback/track`, then `' OR '1'='1` and `'; DROP TABLE tickets; --` in `/admin/dashboard` search; verify MySQL table integrity
- **Expected:** No 500 error, no SQL syntax errors, no auth/filter bypass; `tickets` table remains intact with unchanged row count
- **Actual:** `/feedback/track` returned `"Ticket code not found. Please verify and try again."` with no 500 error (screenshot shows `TCK-ABC123` in the input field); `/admin/dashboard` search with `'; DROP TABLE tickets; --` returned `Showing 0 of 10 tickets` and `"No tickets match your search."`; phpMyAdmin confirmed `tickets` and `users` still exist in `school_feedback_db` with no 500 error
- **Result:** Pass
- **Evidence:**
  - `docs/evidence/TC-13-step1-sqli-tracker-probe.png`
  - `docs/evidence/TC-13-step2-sqli-admin-search.png`
  - `docs/evidence/TC-13-mysql-integrity.png`

### TC-14: Logout and session invalidation
- **Category:** Security
- **Req / AI:** NFR-04 | AI: —
- **Precondition:** Logged in as an admin (`@cspc.edu.ph`) on `/admin/dashboard`
- **Steps:** Click Logout, press browser Back (and refresh if cached), then directly request GET `/admin/dashboard`
- **Expected:** Session cookie cleared/invalidated; Back/refresh and direct GET `/admin/dashboard` redirect to login with warning; no 500 error
- **Actual:** Logout returned to `localhost:3000`; navigating back landed on `localhost:3000/auth/login`; direct GET `/admin/dashboard` rendered the login screen with `"YOU ARE NOT ALLOWED TO ACCESS THIS PAGE!"` and no 500 error
- **Result:** Pass
- **Evidence:**
  - `docs/evidence/TC-14-step1-logout-action.png`
  - `docs/evidence/TC-14-step2-back-button-blocked.png`
  - `docs/evidence/TC-14-step3-direct-access-blocked.png`

### TC-15: Email domain and role enforcement on registration
- **Category:** Security
- **Req / AI:** NFR-05 | AI: AI-Log # (confirm)
- **Precondition:** App running locally (`localhost:3000`) with MySQL accessible
- **Steps:** Attempt to register with unauthorized/mismatched email domain for `Student` role; check MySQL `users` table
- **Expected:** Rejected with validation error; no 500 error; no unauthorized row inserted in `users`
- **Actual:** `/auth/register` rejected the submission with `"Students must register using a valid @my.cspc.edu.ph email address."` and no 500 `ReferenceError` in the retest captures; phpMyAdmin `SELECT id, email, role FROM users ORDER BY id DESC LIMIT 5;` showed only `admin1.test@cspc.edu.ph`, `student2.test@my.cspc.edu.ph`, `student1.test@my.cspc.edu.ph`, `jonny@school.edu`, and `miach@school.edu` (no unauthorized row inserted). Note: `TC-15-bug-register-500-successMessage.jpg` in your upload still shows the red domain error banner on `/auth/register` rather than a 500 crash screen.
- **Result:** Pass
- **Evidence:**
  - `docs/evidence/TC-15-step1-domain-rejected-ui.png`
  - `docs/evidence/TC-15-step2-role-mismatch-blocked.png`
  - `docs/evidence/TC-15-step3-mysql-no-user.png`

| ID | Title | Category | Precondition | Steps | Expected result | Req. | AI | Actual | Result | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-01 | Student role with non-student email rejected | Negative | Logged out on `/auth/register` | 1. Select `Student` 2. Enter `student1.test@cspc.edu.ph` 3. Fill valid name/password & check terms 4. Submit | Rejected with domain error (`@my.cspc.edu.ph`), no 500 `ReferenceError` | FR-02 | — | | | |
| TC-02 | Staff role with student email rejected | Negative | Logged out on `/auth/register` | 1. Select `Staff` 2. Enter `staff1.test@my.cspc.edu.ph` 3. Fill valid name/password & check terms 4. Submit | Rejected with domain error (`@cspc.edu.ph`), no 500 `ReferenceError` | FR-02 | — | | | |
| TC-03 | Duplicate email rejected | Negative | Logged out on `/auth/register`; `student1.test@my.cspc.edu.ph` exists | 1. Register using `student1.test@my.cspc.edu.ph` 2. Submit | Rejected with `Email is already registered.`, no 500 `ReferenceError` | FR-02 | — | | | |
| TC-04 | Password length & mismatch guarded | Boundary | Logged out on `/auth/register` | 1. Test 5-char vs 6-char password 2. Enter mismatched `confirmPassword` 3. Submit | Blocked from creating account; mismatch message shown | FR-02 | — | | | |
| TC-05 | Title/description below minimum rejected | Negative | Logged in as `student1.test@my.cspc.edu.ph` on `/feedback/new` | 1. Enter `Lamp` (4 chars) & `short txt` (9 chars) 2. Fill category/location 3. Submit | HTTP `400`, form re-renders with error and preserves entered fields | FR-01 | — | | | |
| TC-06 | Valid ticket with diacritics & spaces | Boundary | Logged in as `student1.test@my.cspc.edu.ph` on `/feedback/new` | 1. Enter `  Peña / O'Brien  ` in title/location, valid description, `Campus Facilities` 2. Submit | Redirects to `/feedback/mine?submitted=TCK-...` and displays tracking banner | FR-01 | — | | | |
| TC-07 | Max-length fields & `ñ` accepted | Boundary | Logged in as `student1.test@my.cspc.edu.ph` on `/feedback/new` | 1. Enter 150-char title, 100-char location, description with `ñ` 2. Submit | Saved in `tickets` with no truncation/500 error | FR-01 | — | | | |
| TC-08 | Tracking code casing & empty lookup | Negative | Seeded ticket `TCK-ERKQ8K` exists | 1. Submit `  tck-erkq8k  ` on `/feedback/track` 2. Submit empty/`TCK-000000` | Matches seeded ticket; shows not-found message without 500 error | FR-01 | — | | | |
| TC-09 | Student blocked from admin routes | Security | Logged in as `student1.test@my.cspc.edu.ph` | 1. Open `/admin/dashboard` 2. POST `status=Resolved` to `/admin/ticket/<id>/update` | HTTP `403` on both; `tickets` row remains unchanged | NFR-02 | — | | | |
| TC-10 | Cross-user ticket detail access check | Security | Logged in as `student2` (or logged out); `student1` owns ticket `#id` | 1. Open `/feedback/details/<id>` 2. Check Network tab | Blocked (`403`/`404`); flag `200` exposure as IDOR defect | NFR-02 | — | | | |
| TC-11 | Admin filter, search & remarks update | Boundary | Logged in as `admin1.test@cspc.edu.ph` on `/admin/dashboard` | 1. Filter by status & search text 2. Update `status` and `admin_remarks` 3. Reload | `#filter-count` updates; `admin_remarks` persists in DB/UI | FR-03 | — | | | |
| TC-12 | Admin Panel link gated by role | Security | `student1` vs `admin1` on `/dashboard` | 1. Compare sidebar links for both roles | `student1` has no `Admin Panel`; `admin1` sees `Admin Panel` (`ADMIN`) | FR-03 | — | | | |
| TC-13 | Display name min/max & diacritics | Boundary | Logged in as `student1` on `/auth/settings` | 1. Test `A` (expect `400`) 2. Save `  José O'Brien  ` & 100-char string 3. Check `/auth/profile` | Rejects 1-char name; saves valid name/avatar `J` and persists on reload | FR-04 | — | | | |
| TC-14 | Guest landing hides private/admin links | Security | Logged out on `/` | 1. Inspect links and Network tab | Shows `Login` and `Create Account`; no `Admin Panel` or user data | FR-05 | — | | | |
| TC-15 | Keyboard-only form & viewport check | Accessibility | Logged in as `student1` on `/feedback/new` & `/` | 1. Tab controls & submit with `Enter` 2. Check clipping at desktop/mobile widths | Visible focus ring; flag `overflow: hidden` clipping if observed | NFR-04 | — | | | |