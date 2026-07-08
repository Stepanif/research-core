# HUMAN_GATE_TRIGGERS — M8Z-D6A

The current owner request authorizes generating this package and requests push/merge/cleanup, but safety gates still apply.

## Stop before or during T001 if

```text
app code must change
CSS/React/Tauri code must change
package/dependency/lockfile must change
Tauri permissions/config must change
workspace/dataset/bridge/sidecar behavior would change
ResearchCore Engine behavior would change
full/private data appears
source-of-truth conflict cannot be resolved docs-only
```

## Stop before or during T002 if

```text
T001 audit is not PASS
worktree is dirty
expected M8Z commit stack is missing
PR diff includes unexpected code, dependency, generated, data, or config files
merge conflicts appear
fast-forward/direct-main path is impossible
branch cleanup cannot prove a branch is merged
any branch would require `git branch -D`
remote branch deletion scope is ambiguous
```

## Explicitly forbidden

```text
force push
release/tag/deploy
installer/signing/updater
M9/private alpha
AI/model activation
broker/live behavior
workspace activation
dataset import
bridge/sidecar expansion
legal/trademark/product-validation/trading-validity claims
```
