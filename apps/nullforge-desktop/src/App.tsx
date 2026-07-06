import { invoke } from "@tauri-apps/api/core";
import { useEffect, useMemo, useState } from "react";

type BridgeStatus = "OK" | "ERROR" | "TIMEOUT" | "BLOCKED";
type ThemeId = "slate" | "amber" | "graphite";

type BridgeError = {
  code: string;
  message: string;
  stderr_excerpt: string | null;
  repair_hint: string | null;
};

type BridgeSmokeResponse = {
  request_id: string;
  bridge_version: string;
  command_id: "engine.cli_help_smoke";
  status: BridgeStatus;
  duration_ms: number;
  exit_code: number | null;
  stdout_excerpt: string;
  stderr_excerpt: string;
  engine: {
    name: string;
    version: string | null;
    mode: string;
  };
  artifacts: string[];
  warnings: string[];
  errors: BridgeError[];
};

type WorkbenchItem = {
  id: string;
  label: string;
  status: string;
  source: string;
  detail: string;
};

const themeOptions: Array<{ id: ThemeId; label: string }> = [
  { id: "slate", label: "Low-glare slate" },
  { id: "amber", label: "Amber desk" },
  { id: "graphite", label: "Graphite" }
];

const proofLane: WorkbenchItem[] = [
  {
    id: "M2",
    label: "DatasetCapabilityMap",
    status: "Synthetic proof only",
    source: "docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_DATASET_CAPABILITY_MAP.json",
    detail: "Tiny synthetic OHLCV capability map with visible limits; no runtime dataset import."
  },
  {
    id: "M3",
    label: "Logic Factory compiler path",
    status: "Compile pass  not evidence",
    source: "fixtures/nullforge/m3/testplans/testplan_valid_breakout_dry_run.json",
    detail: "Handwritten candidate, dry-run compiled spec, and controls declared but not executed."
  },
  {
    id: "M4",
    label: "Visual Replay render state",
    status: "Replay explains one case",
    source: "fixtures/nullforge/m4/render_states/synthetic_breakout_render_state.json",
    detail: "One synthetic replay episode with known-at-time notes and OHLC ambiguity preserved."
  },
  {
    id: "M5",
    label: "EvidenceCard fixture",
    status: "Aggregate evidence not recorded",
    source: "fixtures/nullforge/m5/evidence_cards/synthetic_evidence_card.json",
    detail: "Audit-card fixture surfaces traceability, missing real run, missing aggregate metrics, and gaps."
  },
  {
    id: "M7",
    label: "Integrated workbench flow",
    status: "Ready for owner dev trial",
    source: "fixtures/nullforge/m7/mvp_trace/m7_synthetic_end_to_end_trace_manifest.json",
    detail: "Read-only sequence tying M2-M5 proof slices together for owner inspection."
  }
];

const operatorChecklist: WorkbenchItem[] = [
  {
    id: "01",
    label: "Launch local dev app",
    status: "Ready for owner dev trial",
    source: "docs/nullforge/milestones/M8R/M8R_OWNER_RUNBOOK.md",
    detail: "Run the existing build and Tauri dev commands from the repo root."
  },
  {
    id: "02",
    label: "Inspect evidence lane",
    status: "Continue testing",
    source: "docs/nullforge/milestones/M8R/M8R_OWNER_TRIAL_CHECKLIST.md",
    detail: "Confirm M2, M3, M4, M5, M7, boundaries, and bridge smoke surface are visible."
  },
  {
    id: "03",
    label: "Run bridge smoke",
    status: "Needs confirmation",
    source: "engine.cli_help_smoke",
    detail: "Click the existing fixed smoke action and record OK, BLOCKED, ERROR, or TIMEOUT."
  },
  {
    id: "04",
    label: "Record owner observations",
    status: "Evidence pending",
    source: "docs/nullforge/milestones/M8/M8_OBSERVATION_LOG_TEMPLATE.md",
    detail: "Owner results are not recorded by this UI repair milestone."
  }
];

const placeholderSurfaces: WorkbenchItem[] = [
  {
    id: "Workspace",
    label: "Local workspace",
    status: "Not implemented",
    source: "No Tauri permission expansion",
    detail: "No workspace chooser, filesystem read, import, mutation, or project index exists in M8S."
  },
  {
    id: "Data",
    label: "Dataset import",
    status: "Blocked by data capability",
    source: "ES.zip/private data gate",
    detail: "Raw/private data, ES.zip, and ES-derived fixtures remain outside this milestone."
  },
  {
    id: "Engine",
    label: "ResearchCore Engine workflow",
    status: "Placeholder only",
    source: "Existing bridge smoke only",
    detail: "No structured engine operation, sidecar behavior, broker/live behavior, or AI/model activation."
  },
  {
    id: "Package",
    label: "Executable package",
    status: "No packaged executable",
    source: "docs/nullforge/milestones/M8R/M8R_GAP_CLASSIFICATION.md",
    detail: "This remains a local dev app; installer, signing, updater, and release work are not included."
  }
];

const receipts = [
  "Local-only",
  "Synthetic proof only",
  "Evidence pending",
  "No packaged executable",
  "M9 private alpha paused"
];

const boundaryNotes = [
  "The existing engine.cli_help_smoke action remains the only bridge command surface.",
  "No dependency, lockfile, Tauri capability, permission, config, sidecar, process, workspace, filesystem, cloud, telemetry, auth, billing, export, notification, AI/model, broker/live, installer, signing, updater, or release behavior is added.",
  "Static proof content remains hardcoded in the app; no fixture files, datasets, private paths, or ES.zip content are read at runtime.",
  "Owner validation results are not recorded by this milestone, and product validation is not claimed."
];

function getStoredTheme(): ThemeId {
  const stored = window.localStorage.getItem("nullforge-theme");
  return themeOptions.some((theme) => theme.id === stored) ? (stored as ThemeId) : "slate";
}

function StatusBadge({ status }: { status: string }) {
  const variant = status.toLowerCase().replaceAll(" ", "-");
  return <span className={`status-badge status-badge--${variant}`}>{status}</span>;
}

function WorkbenchCard({ item }: { item: WorkbenchItem }) {
  return (
    <article className="workbench-card">
      <div className="workbench-card__topline">
        <span className="node-id">{item.id}</span>
        <StatusBadge status={item.status} />
      </div>
      <h3>{item.label}</h3>
      <p>{item.detail}</p>
      <strong>{item.source}</strong>
    </article>
  );
}

export function App() {
  const [theme, setTheme] = useState<ThemeId>(() => getStoredTheme());
  const [result, setResult] = useState<BridgeSmokeResponse | null>(null);
  const [invokeError, setInvokeError] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("nullforge-theme", theme);
  }, [theme]);

  const selectedThemeLabel = useMemo(
    () => themeOptions.find((option) => option.id === theme)?.label ?? "Low-glare slate",
    [theme]
  );

  async function runBridgeSmoke() {
    setIsRunning(true);
    setInvokeError(null);

    try {
      setResult(await invoke<BridgeSmokeResponse>("run_engine_cli_help_smoke"));
    } catch (error) {
      setInvokeError(error instanceof Error ? error.message : String(error));
    } finally {
      setIsRunning(false);
    }
  }

  return (
    <main className="workbench-shell">
      <aside className="context-rail" aria-label="NullForge workbench context">
        <div className="brand-lockup">
          <span className="brand-mark">NF</span>
          <div>
            <strong>NullForge</strong>
            <span>Local Desktop Workbench</span>
          </div>
        </div>

        <nav className="rail-nav" aria-label="Workbench sections">
          <a href="#operating-system">Operating system</a>
          <a href="#evidence-lane">Evidence lane</a>
          <a href="#owner-trial">Owner trial</a>
          <a href="#bridge-smoke">Bridge smoke</a>
          <a href="#boundaries">Boundaries</a>
        </nav>

        <section className="theme-panel" aria-labelledby="theme-panel-title">
          <div>
            <span className="eyebrow">Theme</span>
            <h2 id="theme-panel-title">{selectedThemeLabel}</h2>
          </div>
          <label htmlFor="theme-select">Workbench colors</label>
          <select id="theme-select" value={theme} onChange={(event) => setTheme(event.target.value as ThemeId)}>
            {themeOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </section>
      </aside>

      <section className="workbench-main" id="operating-system">
        <header className="hero">
          <div>
            <span className="eyebrow">M8S Evidence Operating System</span>
            <h1>Evidence-first workbench for the current local dev app</h1>
            <p>
              A low-glare desktop surface that organizes the accepted synthetic proof slices, current owner trial path,
              and blocked capabilities without expanding the bridge or Tauri permissions.
            </p>
          </div>
          <div className="hero-status" aria-label="Current milestone state">
            <StatusBadge status="Ready for owner dev trial" />
            <strong>M8S UI repair</strong>
            <span>Local-only, static proof surfaces, theme selector enabled.</span>
          </div>
        </header>

        <section className="receipt-strip" aria-label="Proof receipts">
          {receipts.map((receipt) => (
            <span key={receipt}>{receipt}</span>
          ))}
        </section>

        <section className="workspace-grid" aria-label="Workbench status panels">
          <article className="signal-panel">
            <span className="eyebrow">Current app</span>
            <h2>Evidence-bound desktop shell</h2>
            <p>
              The screen is structured as an operator console: evidence lane, guided placeholders, bridge smoke, and
              non-claim boundaries are visible before any owner observation.
            </p>
          </article>
          <article className="signal-panel">
            <span className="eyebrow">Default background</span>
            <h2>Non-white foundation</h2>
            <p>
              The default theme uses low-glare slate tokens. Amber and graphite themes are selectable with React state,
              CSS variables, and localStorage only.
            </p>
          </article>
          <article className="signal-panel">
            <span className="eyebrow">Proof boundary</span>
            <h2>Compile pass  not evidence</h2>
            <p>
              The workbench keeps source refs and missing evidence states visible, including synthetic-only data, not-run
              controls, and owner evidence still pending.
            </p>
          </article>
        </section>

        <section className="section-block" id="evidence-lane" aria-labelledby="evidence-lane-title">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Evidence lane</span>
              <h2 id="evidence-lane-title">Accepted proof slices shown as an operating queue</h2>
            </div>
            <p>Static, read-only source references. No runtime fixture reads or new app capabilities.</p>
          </div>
          <div className="proof-grid">
            {proofLane.map((item) => (
              <WorkbenchCard item={item} key={item.id} />
            ))}
          </div>
        </section>

        <section className="section-block" id="owner-trial" aria-labelledby="owner-trial-title">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Owner dev trial</span>
              <h2 id="owner-trial-title">Guided local run path</h2>
            </div>
            <p>The checklist is guidance only; owner validation results are still not recorded.</p>
          </div>
          <div className="checklist-grid">
            {operatorChecklist.map((item) => (
              <WorkbenchCard item={item} key={item.id} />
            ))}
          </div>
        </section>

        <section className="section-block" aria-labelledby="placeholder-title">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Guided placeholders</span>
              <h2 id="placeholder-title">Capability boundaries stay visible</h2>
            </div>
            <p>Unavailable surfaces explain what is blocked without implying feature readiness.</p>
          </div>
          <div className="placeholder-grid">
            {placeholderSurfaces.map((item) => (
              <WorkbenchCard item={item} key={item.id} />
            ))}
          </div>
        </section>

        <section className="section-block bridge-panel" id="bridge-smoke" aria-labelledby="bridge-smoke-title">
          <div className="bridge-panel__header">
            <div>
              <span className="eyebrow">Existing command</span>
              <h2 id="bridge-smoke-title">engine.cli_help_smoke</h2>
              <p>
                Fixed dev-only smoke surface from the accepted bridge behavior. It may return OK, BLOCKED, ERROR, or
                TIMEOUT.
              </p>
            </div>
            <button type="button" onClick={runBridgeSmoke} disabled={isRunning}>
              {isRunning ? "Running" : "Run smoke"}
            </button>
          </div>

          {invokeError ? <p className="invoke-error">{invokeError}</p> : null}

          {result ? (
            <div className="bridge-result" aria-live="polite">
              <dl className="bridge-metrics">
                <div>
                  <dt>Status</dt>
                  <dd>
                    <StatusBadge status={result.status} />
                  </dd>
                </div>
                <div>
                  <dt>Duration</dt>
                  <dd>{result.duration_ms} ms</dd>
                </div>
                <div>
                  <dt>Exit code</dt>
                  <dd>{result.exit_code ?? "n/a"}</dd>
                </div>
                <div>
                  <dt>Bridge</dt>
                  <dd>{result.bridge_version}</dd>
                </div>
              </dl>

              <section className="artifact-metadata" aria-labelledby="artifact-metadata-title">
                <div>
                  <span className="eyebrow">Artifacts</span>
                  <h3 id="artifact-metadata-title">Read-only metadata</h3>
                </div>
                <span className="artifact-count">{result.artifacts.length}</span>
                {result.artifacts.length > 0 ? (
                  <ul>
                    {result.artifacts.map((artifact, index) => (
                      <li key={`${artifact}-${index}`}>{artifact}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No artifacts were returned by this bridge smoke.</p>
                )}
              </section>

              <div className="output-grid">
                <section aria-label="Bounded stdout excerpt">
                  <h3>stdout</h3>
                  <pre>{result.stdout_excerpt || "No stdout captured."}</pre>
                </section>
                <section aria-label="Bounded stderr excerpt">
                  <h3>stderr</h3>
                  <pre>{result.stderr_excerpt || "No stderr captured."}</pre>
                </section>
              </div>

              {result.warnings.length > 0 ? (
                <ul className="note-list">
                  {result.warnings.map((warning) => (
                    <li key={warning}>{warning}</li>
                  ))}
                </ul>
              ) : null}

              {result.errors.length > 0 ? (
                <ul className="error-list">
                  {result.errors.map((error) => (
                    <li key={error.code}>
                      <strong>{error.code}</strong>
                      <span>{error.message}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : (
            <div className="bridge-empty">
              <StatusBadge status="Evidence pending" />
              <p>Bridge smoke has not been run in this view.</p>
            </div>
          )}
        </section>

        <section className="section-block boundaries" id="boundaries" aria-labelledby="boundaries-title">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Boundaries</span>
              <h2 id="boundaries-title">Proof limits stay on screen</h2>
            </div>
            <p>These limits are part of the UI, not release notes hidden outside the workbench.</p>
          </div>
          <ul>
            {boundaryNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
      </section>
    </main>
  );
}
