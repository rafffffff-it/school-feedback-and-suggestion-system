# Defect Log — School Feedback & Suggestion System (EDUVoice)

| ID | Title | Severity | Priority | Status | Assigned |
| --- | --- | --- | --- | --- | --- |
| DEF-003 | Mojibake icon/arrow glyphs rendered in register.ejs | Trivial | P4 | Open | Unassigned |
| DEF-002 | Unguarded successMessage locals in login.ejs, forgot-password.ejs, and settings.ejs | Minor | P3 | Fixed (<chore-v1.1-hash>) | Developer |
| DEF-001 | Registration validation error triggers HTTP 500 ReferenceError: successMessage is not defined | Major | P1 | Fixed (<fix-def-001-hash>) | Developer |

## DEF-001
ID           DEF-001
Title        Registration validation error triggers HTTP 500 ReferenceError: successMessage is not defined
Found by     Recorder, 2026-12-18
Test case    TC-01, TC-02, TC-03
Build        v1.0 (chore/v1.1-hardening baseline)
Environment  Chrome/Brave, Windows, Node.js/Express/EJS/MySQL (localhost:3000)
STEPS TO REPRODUCE
1. Open /auth/register while logged out.
2. Submit an invalid domain (tc01.mismatch@cspc.edu.ph as Student or staff1.test@my.cspc.edu.ph as Staff) or duplicate email (student1.test@my.cspc.edu.ph).
ACTUAL       HTTP 500 ReferenceError at views/auth/register.ejs:34 when error renders omit successMessage.
EXPECTED     Clean validation alert renders with no 500 error and zero rows inserted into users.
Severity     Major (blocks registration rejection paths across three test cases)
Priority     P1 (blocks v1.1 release until fixed and retested)
Traces to    FR-02, NFR-05, TC-01, TC-02, TC-03
Evidence     docs/evidence/TC-01-register-domain.png, docs/evidence/TC-02-register-staff-domain.png, docs/evidence/TC-03-register-duplicate.png, docs/evidence/TC-01-retest-register-domain.png, docs/evidence/TC-02-retest-register-staff-domain.png, docs/evidence/TC-03-retest-register-duplicate.png
Assigned     Developer
Status       Fixed (<fix-def-001-hash>)
Retest       2026-12-18, Pass (retest), Tester

## DEF-002
ID           DEF-002
Title        Unguarded successMessage locals in login.ejs, forgot-password.ejs, and settings.ejs
Found by     Developer, 2026-12-18
Test case    — (template hardening audit)
Build        v1.0 (chore/v1.1-hardening baseline)
Environment  Node.js/Express/EJS (views/)
STEPS TO REPRODUCE
1. Render login.ejs, forgot-password.ejs, or settings.ejs without passing a defined successMessage local.
2. Inspect the conditional block checking successMessage.
ACTUAL       Direct truthiness check risks ReferenceError if a route omits successMessage.
EXPECTED     Guard with typeof successMessage !== 'undefined' && successMessage before rendering the alert.
Severity     Minor (template safety gap; workaround is passing locals from every route)
Priority     P3 (fix during v1.1 hardening)
Traces to    FR-02, NFR-04
Evidence     —
Assigned     Developer
Status       Fixed (<chore-v1.1-hash>)
Retest       2026-12-18, Pass (retest), Developer

## DEF-003
ID           DEF-003
Title        Mojibake icon/arrow glyphs rendered in register.ejs
Found by     Recorder, 2026-12-18
Test case    — (visual/encoding check)
Build        chore/v1.1-hardening
Environment  Chrome/Brave, Windows, views/auth/register.ejs
STEPS TO REPRODUCE
1. Open /auth/register and inspect the raw template source for input icons and the back link.
ACTUAL       Encoding artifacts (such as ‚óå, ‚úâ, ‚óí, ‚Üê) appear in the source template before re-encoding.
EXPECTED     Clean UTF-8 icons or accessible labels with no mojibake characters.
Severity     Trivial (cosmetic encoding mismatch)
Priority     P4 (document as known issue or polish in follow-up PR)
Traces to    —
Evidence     docs/evidence/TC-01-register-domain.png
Assigned     Unassigned
Status       Open
Retest       —