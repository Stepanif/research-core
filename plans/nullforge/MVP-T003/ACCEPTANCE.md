# MVP-T003 Acceptance

Date: 2026-07-04
Ticket: MVP-T003

## Acceptance Criteria

- State model exists and includes the expected M7 serial states.
- Transition contract identifies allowed final labels and blocked labels.
- `M8_PAUSED_PENDING_HUMAN_REVIEW_AND_SEPARATE_AUTHORIZATION` remains the required post-M7 status.
- `git diff --check` passes.
- No forbidden path classes are changed.
