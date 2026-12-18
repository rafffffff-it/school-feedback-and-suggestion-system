# Defect Triage & v1.1 Release Disposition — EDUVoice

## Part D Exercise: 16-Hour Triage Window (`H-01`–`H-15`)

Cutoff rule: **16.00 hours max** for the hardening window. Items above the cutoff line fit (`15.75h` total); items below are deferred as known issues.

| Order | ID | Defect | Severity | Priority | Est. (h) | Running Total (h) | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | H-04 | Failed login attempts write password to server log | Critical | P1 | 1.00 | 1.00 | Fix |
| 2 | H-01 | IDOR on `/requests/:id` exposes other students' records | Critical | P1 | 2.00 | 3.00 | Fix |
| 3 | H-11 | DB outage leaks stack trace, file paths, and DB user | Critical | P1 | 1.00 | 4.00 | Fix |
| 4 | H-05 | Missing CSRF token on `/requests/new` | Major | P1 | 2.00 | 6.00 | Fix |
| 5 | H-12 | Logout via GET allows CSRF/img forced logout | Major | P2 | 1.00 | 7.00 | Fix |
| 6 | H-09 | Staff queue takes 9s with 500 rows (NFR-01: 2s) | Major | P2 | 4.00 | 11.00 | Fix |
| 7 | H-07 | F5 duplicates ticket submission | Major | P2 | 1.50 | 12.50 | Fix |
| 8 | H-03 | Monthly report 500s on empty month | Major | P3 | 3.00 | 15.50 | Fix |
| 9 | H-02 | Login heading typo ("Registar Office") | Trivial | P4 | 0.25 | 15.75 | Fix |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 10 | H-10 | Focus outlines removed across all pages | Minor | P3 | 0.50 | 16.25 | Defer (Known issue) |
| 11 | H-06 | Status shown by color alone | Minor | P3 | 1.50 | 17.75 | Defer (Known issue) |
| 12 | H-13 | Long purpose breaks mobile table layout | Minor | P3 | 1.00 | 18.75 | Defer (Known issue) |
| 13 | H-14 | Queue times in UTC instead of PHT | Minor | P3 | 2.00 | 20.75 | Defer (Known issue) |
| 14 | H-08 | CSV export garbles `ñ` in Excel | Minor | P3 | 2.00 | 22.75 | Defer (Known issue) |
| 15 | H-15 | Bulk import fails >1,000 rows | Major | P4 | 5.00 | 27.75 | Defer (Known issue) |

### Deferral Justifications (One Sentence Each)

- **H-10:** Deferred because fixing global focus styling would push the sprint past the 16-hour cap, though keyboard focus checks belong in the next accessibility pass.
- **H-06:** Deferred after higher-risk security and performance defects, with text/icon status indicators planned for a follow-up release.
- **H-13:** Deferred because mobile table overflow does not block core submission or admin workflows within the 16-hour window.
- **H-14:** Deferred because UTC display timestamps are a formatting discrepancy rather than a data-integrity or access-control vulnerability.
- **H-08:** Deferred because adding UTF-8 BOM handling for Excel CSV exports is lower urgency than showcase stability.
- **H-15:** Deferred because bulk imports above 1,000 rows exceed current campus showcase scope and are scheduled for a later milestone.

## Project Defect Triage (`DEF-001`–`DEF-003`)

| ID | Summary | Severity / Priority | Status | Release Action |
| --- | --- | --- | --- | --- |
| DEF-001 | Registration error HTTP 500 `ReferenceError: successMessage` (`TC-01`–`TC-03`) | Major / P1 | Fixed (`c8da822`) | Verified via retest (`Pass (retest)`) |
| DEF-002 | Unguarded `successMessage` locals in auth/settings EJS views | Minor / P3 | Fixed (`5a3d5c1`) | Verified in `chore/v1.1-hardening` |
| DEF-003 | Mojibake icon/arrow glyphs in `register.ejs` | Trivial / P4 | Open / Deferred | Carry as Known Issue for `v1.1` hand-off |

## Known Issues & Release Gate (`v1.1`)

- **Known issue:** `DEF-003` (mojibake glyphs in `views/auth/register.ejs` if not re-encoded) plus the deferred exercise items (`H-10`, `H-06`, `H-13`, `H-14`, `H-08`, `H-15`).
- **Release decision:** **Go for `v1.1`** once `docs/testing/` is committed on `chore/v1.1-hardening`, merged to `main`, and tagged `v1.1`.