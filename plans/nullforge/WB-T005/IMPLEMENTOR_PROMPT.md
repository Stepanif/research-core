# WB-T005 Implementor Prompt

You are the WB-T005 implementor.

## Task

Add a read-only static EvidenceCard proof viewer to the existing desktop frontend.

## Allowed Files

```text
apps/nullforge-desktop/src/App.tsx
apps/nullforge-desktop/src/styles.css
reports/nullforge/WB-T005/IMPLEMENTATION_REPORT.md
reports/nullforge/WB-T005/CHANGED_FILES.md
reports/nullforge/WB-T005/TEST_RESULTS.md
reports/nullforge/WB-T005/AUDITOR_PROMPT.md
```

## Requirements

- Render identity/status, source traceability, required panels, replay links, limitations, non-claims, and decision state.
- Keep the viewer hardcoded/static with no runtime fixture reads.
- Preserve existing M2/M3/M4 surfaces as much as practical.
- Run `pnpm --dir apps\nullforge-desktop build`.
- Do not change dependencies, Tauri permissions, bridge commands, sidecar behavior, or M6 state.
