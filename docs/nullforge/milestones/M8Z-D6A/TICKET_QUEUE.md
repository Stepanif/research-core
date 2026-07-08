# TICKET_QUEUE — M8Z-D6A

## Execution rule

Run tickets serially. Do not merge or clean branches until `M8Z-D6A-T001` has audit `PASS`.

## Queue

### 1. `M8Z-D6A-T001` — Import approved D5 design authority docs/assets

```text
Type: docs/assets import
Branch: docs/M8Z-D6A-design-authority-import
Base: task/M8Z-clean-room-premium-frontend-shell @ eebe793
Expected changed paths:
  docs/nullforge/design/**
  docs/nullforge/milestones/M8Z-D6A/**
  plans/nullforge/M8Z-D6A-T001/**
  reports/nullforge/M8Z-D6A-T001/**
  audits/nullforge/M8Z-D6A-T001/**
  docs/nullforge/CURRENT_STATUS.md
  docs/nullforge/SOURCE_INDEX.md
  docs/nullforge/DECISION_LEDGER.md
Forbidden changed paths:
  apps/**
  research_core/**
  tests/** unless docs-only check harness is already present and explicitly justified
  package.json, pnpm-lock.yaml, Cargo.toml, Cargo.lock
  .github/**
  data/raw/**, ES.zip, private datasets
```

### 2. `M8Z-D6A-T002` — Safe push, merge, and branch cleanup

```text
Type: git operations + report
Starts after: T001 audit PASS, clean worktree
Preferred mode: push branch + PR merge after diff/graph verification
Fallback mode: local fast-forward main + push only if PR tooling unavailable and safety checks pass
Cleanup: local merged branches only by default; remote branch deletion only for explicitly listed merged branches
Forbidden: force push, branch -D, delete unmerged branches, merge conflicts, release/tag/deploy
```

## Return condition

Return to ChatGPT/user after T002 completes or any stop condition triggers.
