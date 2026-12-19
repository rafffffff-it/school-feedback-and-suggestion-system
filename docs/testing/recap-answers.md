# Recap Answers

## 1. Distinguish error, defect, and failure, with one example of each from EDUVoice.

- **Error:** A developer or system action that is wrong. In EDUVoice, a developer used `/public/css/style.css` instead of `/css/style.css`.
- **Defect:** A problem in the implementation or requirement. EDUVoice had a defect because auth pages could not load the intended stylesheet.
- **Failure:** Observed behavior differs from the expected result during execution. TC-26 originally showed a MIME/style failure, and TC-12 returned HTTP 500 instead of HTTP 400.

## 2. Give an example from EDUVoice at each of the four testing levels: unit, integration, system, and acceptance.

- **Unit:** Validate title minimum length directly in the feedback route or title field.
- **Integration:** Submit a ticket through `/feedback/new` and verify that `routes/feedbackRoutes.js`, Multer, and the MariaDB `tickets` table work together.
- **System:** Log in as S1, create a record, log in as S2, and confirm S2 cannot open S1's record.
- **Acceptance:** An administrator signs in, views the ticket queue, updates status and remarks, and public tracking shows the update.

## 3. Why does every test case cite a requirement?

Every test case cites a requirement so the test proves that a documented need is working. It prevents testing unrelated behavior and makes it possible to show that every `Must` requirement has coverage. Example: TC-24 cites the authorization requirement because it proves one account cannot open another account's ticket.

## 4. Give a low-severity, high-priority defect and explain why it is both.

DEF-005's wording is major/P1 rather than low severity. A low-severity/high-priority example would be a login success message that is missing for a showcase event: severity could be low because login still works, but priority could be P1 because the live demonstration would look broken. It is both because impact is limited but timing/business importance is high.

## 5. What makes a defect report reproducible?

A reproducible report names the exact account and role, exact route and data, numbered steps, environment, observed actual result, expected result, and evidence. DEF-004 is reproducible because it identifies S1's ticket id 8, S2's login, `/feedback/details/8`, HTTP 404 as expected, and the 404 screenshot.

## 6. Why do AI-generated features need tests written by you, from the requirement?

AI-generated code should be tested as independently as handwritten code. Tests must come from requirements rather than implementation details so they verify intended behavior and can catch wrong assumptions. In EDUVoice, TC-19 verifies shared button styling, TC-20 verifies badge responsiveness, TC-21 verifies Git workflow evidence, and TC-22 verifies soft ticket closure.
