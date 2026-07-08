# DEPENDENCY_MAP — M8Z-D6A

```text
M8Z local branch/head verified
  ↓
M8Z-D6A-T001 docs/assets import PASS
  ↓
M8Z-D6A-T002 safe push/merge/cleanup
  ↓
Human review of return ZIP
  ↓
Next decision: D6B Batch B previews or bounded UI implementation package later
```

## Dependency checks

| Dependency | Required for | Failure action |
|---|---|---|
| `task/M8Z-clean-room-premium-frontend-shell` contains `eebe793` | T001 | Stop; do not reconstruct from remote main. |
| Worktree clean | T001/T002 | Stop and produce blocker report. |
| D5 payload present | T001 | Stop. |
| T001 audit PASS | T002 | Do not push/merge. |
| PR/diff/branch graph expected | T002 merge | Stop if unexpected. |
| Branch proven merged into main | branch cleanup | Delete only with `git branch -d`; never `-D`. |
