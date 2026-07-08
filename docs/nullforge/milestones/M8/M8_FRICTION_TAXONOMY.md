# M8 Friction Taxonomy

Date: 2026-07-04
Ticket: MVP-T007
Milestone: M8 Owner Validation Protocol
Status: Taxonomy

## Purpose

This taxonomy gives consistent names to owner-trial friction without turning subjective feedback into product-validation claims.

## Friction Categories

| Category | Definition | Example signal | Allowed interpretation |
|---|---|---|---|
| Comprehension friction | Owner cannot explain what the synthetic flow proves or does not prove. | Confusing proof boundary or unclear milestone chain. | Protocol repair candidate. |
| Navigation friction | Owner cannot locate the next relevant artifact. | Source index or handoff path is unclear. | Documentation repair candidate. |
| Traceability friction | Owner cannot follow the artifact-to-proof chain. | Synthetic fixture, trace, receipt, or viewer link is hard to connect. | Traceability repair candidate. |
| Trust-boundary friction | Owner suspects the doc overclaims real execution, data, product validation, or release readiness. | Wording seems broader than the proof. | Claim-risk repair candidate. |
| Evidence-sufficiency friction | Owner needs proof that is outside M8 protocol setup. | Real engine run, real data, or owner-result evidence is needed. | Human gate or future milestone candidate. |
| Actionability friction | Owner cannot choose repair, continue testing, hold, or next package generation. | Decision rubric lacks enough signal. | Rubric repair candidate. |

## Severity Labels

| Severity | Meaning | Default action |
|---|---|---|
| `LOW` | Minor wording or navigation issue. | Repair in docs if useful. |
| `MEDIUM` | Owner can continue but confidence or clarity is reduced. | Repair before broader owner recording. |
| `HIGH` | Owner cannot trust the boundary or next action. | Hold before M9/private alpha. |
| `STOP` | Forbidden scope or claim pressure appears. | Stop and require human gate. |

## Non-Claims

Friction taxonomy results are not product validation, usability validation, market validation, trading validation, financial-advice safety proof, release readiness, or private-alpha readiness.
