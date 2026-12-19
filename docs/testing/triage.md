# Triage Exercise

## Fifteen-Defect Exercise

The following classifications are for the fifteen handout defects in the Campus Document Request System. There is no single correct answer; the ordering below uses data exposure and security before cosmetic or optional work.

| Order | ID | Severity | Priority | Estimate | Running total | Fix decision |
|---:|---|---|---|---:|---:|---|
| 1 | H-01 | Critical | P1 | 2 h | 2 h | Fix first; cross-account data exposure |
| 2 | H-04 | Critical | P1 | 1 h | 3 h | Fix; passwords are exposed in server logs |
| 3 | H-05 | Critical | P1 | 2 h | 5 h | Fix; missing CSRF can perform unauthorized submissions |
| 4 | H-11 | Major | P1 | 1 h | 6 h | Fix; database details and stack trace leak |
| 5 | H-12 | Major | P1 | 1 h | 7 h | Fix; logout must not be state-changing from an image or link |
| 6 | H-10 | Major | P1 | 0.5 h | 7.5 h | Fix; global focus removal makes keyboard use unusable |
| 7 | H-09 | Major | P1 | 4 h | 11.5 h | Fix; 9-second showcase queue misses a required 2-second NFR |
| 8 | H-03 | Major | P2 | 3 h | 14.5 h | Fix; only office head/month-end but 500 is unusable |
| 9 | H-13 | Major | P2 | 1 h | 15.5 h | Fit at the line; phone layout is unusable |
| 10 | H-07 | Major | P2 | 1.5 h | 17 h | Defer; refresh duplicate is important but other P1/P2 problems fit less time |
| 11 | H-14 | Minor | P2 | 2 h | 19 h | Defer; incorrect time is visible but there is a workaround and no data loss |
| 12 | H-06 | Major | P2 | 1.5 h | 20.5 h | Defer; text absence harms accessibility but status values remain readable elsewhere |
| 13 | H-08 | Minor | P3 | 2 h | 22.5 h | Defer; export encoding is a real but isolated data-quality issue |
| 14 | H-02 | Trivial | P4 | 0.25 h | 22.75 h | Defer; cosmetic heading text after critical work |
| 15 | H-15 | Major | P4 | 5 h | 27.75 h | Defer; not shown at the showcase and planned for next semester |

The 16-hour line is drawn after H-13 at 15.5 hours. H-07 and every later defect can be deferred. Known issues should include H-07 refresh duplicates, H-14 timezone display, H-06 status colour-only display, H-08 Excel encoding, H-02 misspelled heading, and H-15 the over-1,000-row import limit.

## EDUVoice Own Defect Triage

| ID | Severity | Priority | Fix decision | Rationale |
|---|---|---|---|---|
| DEF-003 | Critical | P1 | Fixed | Public admin role escalation is unauthorized access and can expose or change all tickets. |
| DEF-004 | Critical | P1 | Fixed | Cross-account ticket detail access exposes another student's information. |
| DEF-001 | High | P1 | Fixed | Unsupported files caused a 500 and exposed stack-trace details. |
| DEF-005 | Major | P1 | Fixed | GET logout allows state-changing actions through a navigation link or image. |
| DEF-002 | Medium | P2 | Fixed | Authentication pages did not receive their intended stylesheet, reducing usability and accessibility. |

All EDUVoice confirmed P1 defects are fixed and retested in the local working tree. DEF-002 was also fixed because it affected core authentication usability.
