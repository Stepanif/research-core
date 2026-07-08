# MVP-T008 Acceptance

Date: 2026-07-04
Ticket: MVP-T008

## Criteria

- Evidence-capture receipt template exists and remains blank.
- Receipt preconditions require owner-supplied evidence and explicit authorization before recording.
- No-product-validation copy policy exists.
- Policy includes allowed and disallowed wording.
- M9/private alpha remains paused.

## Required Outputs

Required context, plan, implementation, audit artifacts, and two M8 docs.

## Required Checks

- `git diff --check`
- `rg` checks for template-only, human authorization, and disallowed-copy markers.

## Forbidden-Pass Conditions

Do not pass if the receipt is filled, owner evidence is invented, product validation is claimed, private alpha is authorized, or forbidden runtime/data/dependency/config scope appears.

## Done Definition

All artifacts exist, checks pass, and audit verdict is PASS.

## Auditor Focus

Receipt remains a future-use template; copy policy blocks claim promotion.
