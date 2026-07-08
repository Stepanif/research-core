# CONTEXT_REFRESH_RULES — M8Z-D6A

Refresh context before each ticket if:

```text
remote main changed
local main changed
M8Z branch head differs from eebe793
current status/source index changed
D5 payload contents changed
T001 changed source-of-truth docs
T001 audit returned HOLD/REJECT
GitHub PR/diff/checks state changed
branch cleanup candidate list changed
```

Required refresh commands:

```powershell
git status --short --branch
git fetch --all --prune
git log --oneline --decorate --graph --all --max-count=80
git branch --all --contains eebe793
```
