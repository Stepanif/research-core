# M8Z Handoff

State: M8Z_PASS_READY_FOR_OWNER_CLEAN_ROOM_UI_REVIEW

## Summary

M8Z completed a clean-room app-local frontend shell rebuild after M8Y owner rejection. The active app no longer imports the old M8Y shell scaffold. It uses the owner-provided logo reference directly, a primary-only rail, compact command bar, Settings dialog for appearance, collapsed Research Profile dock, page-specific context drawer, and focused page surfaces with secondary details behind disclosure.

## Implemented

- Owner logo reference copied to `apps/nullforge-desktop/src/assets/owner_approved_nullforge_logo_reference.jpeg`.
- New active app root at `apps/nullforge-desktop/src/app/NullForgeApp.tsx`.
- New shell components: Sidebar, CommandBar, ContextDrawer, SettingsDialog, ResearchProfileDock, ShellLayout.
- New page composition and style layers.
- Existing constrained engine availability check preserved.

## Checks

- Old active scaffold import scan: PASS.
- Internal app-source scan: PASS.
- Fake-data app-source scan: PASS.
- Unsafe-claim app-source scan: PASS.
- `git diff --check`: PASS.
- `pnpm --dir apps/nullforge-desktop build`: PASS.

## Owner Review

Use `docs/nullforge/milestones/M8Z/M8Z_OWNER_REVIEW_CHECKLIST.md` with the launched dev app.

## Non-Claims

M8Z does not prove real workspace behavior, dataset import, ResearchCore research workflows, evidence generation, a packaged executable, owner validation, product validation, trading validity, financial advice safety, legal/trademark clearance, data-license clearance, or release readiness.