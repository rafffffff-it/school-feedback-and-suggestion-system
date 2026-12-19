# Test Execution Log

| ID | Actual | Result | Evidence |
|---|---|---|---|
| TC-01 | Student account registered and login redirected to `/dashboard`. | Pass | `docs/evidence/TC-001.png` |
| TC-02 | Invalid email and mismatched password were blocked. | Pass | `docs/evidence/TC-002.png` |
| TC-03 | Ticket `TCK-5MO6AR` was persisted and shown in My Feedback. | Pass | `docs/evidence/TC-003.png` |
| TC-04 | Browser blocked all missing required fields. | Pass | `docs/evidence/TC-004.png` |
| TC-05 | Tracking code normalized and displayed ticket details. | Pass | `docs/evidence/TC-005.png` |
| TC-06 | Title and description minimum values were accepted. | Pass | `docs/evidence/TC-006.png` |
| TC-07 | Owned ticket details opened. | Pass | `docs/evidence/TC-007.png` |
| TC-08 | Unauthenticated admin access returned 403 access-denied view. | Pass | `docs/evidence/TC-008.png` |
| TC-09 | Logout destroyed session and protected dashboard redirected to login. | Pass | `docs/evidence/TC-009.png` |
| TC-10 | SQL-like tracking text found no unauthorized ticket. | Pass | `docs/evidence/TC-010.png` |
| TC-11 | Valid PNG uploaded and linked for `TCK-812U66`. | Pass | `docs/evidence/TC-011.png` |
| TC-12 | Unsupported `.exe` initially showed HTTP 500 and stack trace; retest shows HTTP 400 and form-level message. | Pass (retest) | `docs/evidence/TC-012-retest.png` |
| TC-13 | Display-name update appeared on profile. | Pass | `docs/evidence/TC-013.png` |
| TC-14 | Admin queue showed totals and ticket records. | Pass | `docs/evidence/TC-014.png` |
| TC-15 | Status and remarks persisted and appeared in public tracking. | Pass | `docs/evidence/TC-015.png` |
| TC-16 | 375×667 layout had no detected horizontal overflow. | Pass | `docs/evidence/TC-016.png` |
| TC-17 | Tab navigation reached labeled Email and Password fields. | Pass | `docs/evidence/TC-017.png` |
| TC-18 | Repository structure and DB-backed route integration were confirmed. | Pass | `docs/evidence/TC-018.png` |
| TC-19 | `button.css` loaded and shared button styling was applied. | Pass | `docs/evidence/TC-019.png` |
| TC-20 | ADMIN badge stayed inside its parent at 375 px. | Pass | `docs/evidence/TC-020.png` |
| TC-21 | GitHub branch and PR evidence was available. | Pass | `docs/evidence/TC-021.png` |
| TC-22 | Ticket 7 remained in MariaDB and tracked as Closed. | Pass | `docs/evidence/TC-022.png` |
| TC-23 | Direct POST role `admin` produced a student account; admin route returned 403. | Pass (retest) | `docs/evidence/TC-SEC-ROLE-retest.png` |
| TC-24 | Student S2 received HTTP 404 for S1's ticket id 8. | Pass (retest) | `docs/evidence/TC-SEC-CROSS-retest.png` |
| TC-25 | GET `/auth/logout` was rejected; POST logout destroyed the session. | Pass (retest) | `docs/evidence/TC-SEC-LOGOUT-retest.png` |
| TC-26 | Login, register, and forgot-password loaded `/css/style.css`. | Pass (retest) | `docs/evidence/TC-002-retest.png` |
| TC-27 | Resolved/Closed remain valid soft status values and ticket 7 remained stored. | Pass | `docs/evidence/TC-022.png` |
