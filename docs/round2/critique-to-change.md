# Critique-to-Change Table

| Critique | Raised in Round 1 | Issue | What changed | Evidence |
| --- | --- | --- | --- | --- |
| C-01 | _Add the original Round 1 item here_ | _Add issue URL/number_ | Ticket details require login and ordinary users are restricted to their own ticket; administrators may view all tickets. | `routes/feedbackRoutes.js`; add passing ownership test and merged PR link |
| C-02 | _Add the original Round 1 item here_ | _Add issue URL/number_ | Public registration no longer accepts the administrator role. | `routes/authRoutes.js`; add passing role test and merged PR link |
| C-03 | _Add the original Round 1 item here_ | _Add issue URL/number_ | State-changing forms use session-bound CSRF tokens. | `test/security.test.js`; add merged PR link |
| C-04 | _Add the original Round 1 item here_ | _Add issue URL/number_ | Login rejects non-bcrypt passwords and regenerates sessions after authentication. | `routes/authRoutes.js`; seeded admin record uses bcrypt; add merged PR link and test |
| C-05 | _Add the original Round 1 item here_ | _Add issue URL/number_ | Ticket updates validate the numeric ID, status, and remark length. | `routes/adminRoutes.js`; add passing validation test and merged PR link |

## Source limitation

The original Round 1 critique, issue links, pull requests, and deployed URL were not attached to this workspace. Replace every source placeholder with the exact critique item and repository evidence before turning in.
