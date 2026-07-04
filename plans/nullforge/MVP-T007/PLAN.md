# MVP-T007 Plan

Date: 2026-07-04
Ticket: MVP-T007
Role: Planner

## Purpose

Create later-use owner-trial materials that separate task execution, observation capture, and friction classification.

## Scope

- Owner trial task script.
- Blank observation log template.
- Friction taxonomy with severity labels.
- Required ticket artifacts and audit.

## Out Of Scope

Running owner trial tasks, filling the log, collecting feedback, recording owner evidence, completing owner validation, M9/private alpha, runtime/data/dependency/config/bridge/sidecar/workspace/release work, and claim promotion.

## Allowed Files/Folders

- `docs/nullforge/milestones/M8/M8_OWNER_TRIAL_TASK_SCRIPT.md`
- `docs/nullforge/milestones/M8/M8_OBSERVATION_LOG_TEMPLATE.md`
- `docs/nullforge/milestones/M8/M8_FRICTION_TAXONOMY.md`
- `plans/nullforge/MVP-T007/`
- `reports/nullforge/MVP-T007/`
- `audits/nullforge/MVP-T007/`

## Planned Steps

1. Draft task script with preconditions, tasks, signals, stop rules, and result boundary.
2. Draft blank observation log template.
3. Draft friction taxonomy with categories and severity.
4. Create reports and audit artifacts.
5. Run checks.

## Required Checks

- `git diff --check`
- `rg -n "blank by design|must not be prefilled|not evidence" docs/nullforge/milestones/M8/M8_OBSERVATION_LOG_TEMPLATE.md`
- `rg -n "STOP|product validation|private-alpha readiness" docs/nullforge/milestones/M8/M8_FRICTION_TAXONOMY.md`

## Security Privacy Data Considerations

The ticket creates templates only. It must not capture real owner notes, private data, secrets, or runtime artifacts.

## Human Gate Triggers

Any actual owner feedback recording, private data need, real engine run, or claim promotion requires human gate.

## Rollback Or Repair Route

Repair only MVP-T007 artifacts before commit; stop with `M8_HOLD` if trial execution or forbidden scope is required.
