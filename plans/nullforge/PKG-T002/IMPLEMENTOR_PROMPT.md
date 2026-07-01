# PKG-T002 Implementor Prompt

Create only the PKG-T002 inventory/exclusion docs and required report artifacts.

Required outputs:

```text
docs/nullforge/packaging/APP_ENGINE_PACKAGING_INVENTORY.md
docs/nullforge/packaging/GENERATED_OUTPUT_EXCLUSION_POLICY.md
reports/nullforge/PKG-T002/IMPLEMENTATION_REPORT.md
reports/nullforge/PKG-T002/CHANGED_FILES.md
reports/nullforge/PKG-T002/TEST_RESULTS.md
reports/nullforge/PKG-T002/AUDITOR_PROMPT.md
```

Read existing app-local manifests/configs only. Do not run install, build, package, Tauri build, installer, signing, updater, or dependency commands.
