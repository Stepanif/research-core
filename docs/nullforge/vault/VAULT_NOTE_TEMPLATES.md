# NullForge Vault Note Templates

Date: 2026-06-29

Status: `M1_5_VAULT_NOTE_TEMPLATE_PLAN`

Authority: Repo-local planning/source-alignment artifact. Templates are design memory/navigation aids only, not repo truth.

## Required Header For Future Vault Notes

```text
Status: DESIGN_MEMORY_NAVIGATION_ONLY
Authority: NOT_REPO_TRUTH
Source links:
- <repo artifact path>
M2 status: PAUSED
Forbidden content check: no raw/private data, no secrets, no active source replacement
```

## Decision Summary Template

```text
# Decision Summary - <name>

Status: DESIGN_MEMORY_NAVIGATION_ONLY
Authority: NOT_REPO_TRUTH
Repo source:
- docs/nullforge/DECISION_LEDGER.md
- <specific report/audit path>

Summary:
- <human-readable recap>

Boundary:
- This note is not current-status authority.
- Any change must return through a repo ticket, audit, and human gate.
```

## Milestone Navigation Template

```text
# Milestone Navigation - <milestone>

Status: DESIGN_MEMORY_NAVIGATION_ONLY
Authority: NOT_REPO_TRUTH
Repo sources:
- docs/nullforge/CURRENT_STATUS.md
- docs/nullforge/SOURCE_INDEX.md
- <milestone handoff/report paths>

Links:
- <repo path>

Boundary:
- M2 remains paused unless repo status and human gate say otherwise.
```

## Quarantine Note Template

```text
# Quarantine Note - <source>

Status: QUARANTINED_DESIGN_MEMORY_ONLY
Authority: NOT_REPO_TRUTH
Reason for quarantine:
- <unknown provenance, conflict, stale source, or unaccepted draft>

Must not include:
- raw/private data
- secrets
- source replacement
- product/release/trading/legal/data-license claims
```

## Template Boundary

These templates do not create notes, mutate an external vault, run Graphify, import data, add dependencies, change workspace behavior, or authorize M2 implementation.
