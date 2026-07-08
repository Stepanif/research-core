# WB-T005 Plan

Date: 2026-07-01
Ticket: WB-T005
Scope: Read-only EvidenceCard fixture viewer

## Objective

Add a static EvidenceCard section to the existing NullForge desktop frontend.

## Allowed Changes

- `apps/nullforge-desktop/src/App.tsx`
- `apps/nullforge-desktop/src/styles.css`
- `plans/nullforge/WB-T005/*`
- `reports/nullforge/WB-T005/*`
- `audits/nullforge/WB-T005/*`

## Steps

1. Add a hardcoded EvidenceCard proof object copied from the EC-T003 synthetic fixture.
2. Render identity/status, source traceability, required panels, replay links, limitations, non-claims, and decision state.
3. Preserve existing M2/M3/M4 viewer sections and bridge-smoke behavior.
4. Add CSS for the EvidenceCard section using existing layout conventions.
5. Run `pnpm --dir apps\nullforge-desktop build`.
6. Run diff hygiene and forbidden-path checks.
7. Audit frontend diff and static/read-only boundary.

## Stop Conditions

Stop before dependency changes, Tauri permission/capability changes, bridge expansion, sidecar/process work, arbitrary file reads, engine execution, data import, export/share/release behavior, or M6 action.
