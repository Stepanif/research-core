# MB-T006 Implementor Prompt

Implement MB-T006 only.

Close M4 with evidence matrix, source-of-truth updates, fresh audit, and explicit M5 hold.

Return `M4_AUDIT_PASS_HUMAN_GATE_PENDING` if all checks pass. Do not authorize or execute M5 implementation. M5 package generation only may be recommended after human gate, not executed.

Do not add dependencies, app code, Tauri permissions, bridge commands, sidecars, file reads, workspace access, runtime data import, engine changes, schemas/tests/CI, private data, ES.zip, ES-derived fixtures, M5/EvidenceCard implementation, package metadata changes, push, merge, tag, or release behavior.
