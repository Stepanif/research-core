import { invoke } from "@tauri-apps/api/core";
import { useState } from "react";

type BridgeStatus = "OK" | "ERROR" | "TIMEOUT" | "BLOCKED";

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

type CapabilityStatus = "YES" | "NO" | "APPROXIMATE";
type LogicProofStatus = "COMPILE_PASS" | "COMPILE_HOLD" | "COMPILE_REJECT" | "DECLARED_NOT_RUN";

type DatasetCapability = {
  capability_id: string;
  label: string;
  status: CapabilityStatus;
  reason: string;
  limits: string[];
};

const datasetCapabilityMap: {
  map_version: string;
  dataset_id: string;
  manifest_reference: string;
  provenance_status: "SYNTHETIC_ONLY";
  capabilities: DatasetCapability[];
  overall_warnings: string[];
} = {
  map_version: "m2.dataset_capability_map.v1",
  dataset_id: "nullforge-m2-synthetic-ohlcv-tiny",
  manifest_reference: "fixtures/nullforge/m2/synthetic_ohlcv_tiny.manifest.json",
  provenance_status: "SYNTHETIC_ONLY",
  capabilities: [
    {
      capability_id: "ohlcv_bars",
      label: "OHLCV bar fields",
      status: "YES",
      reason: "The synthetic fixture declares timestamp, open, high, low, close, and volume columns.",
      limits: ["Synthetic rows only", "Not evidence of real market coverage"]
    },
    {
      capability_id: "volume_field",
      label: "Volume field",
      status: "YES",
      reason: "The fixture includes an integer volume column and manifest capability input has_volume=true.",
      limits: ["Synthetic volume only", "Not exchange-reported volume"]
    },
    {
      capability_id: "one_minute_intraday_bars",
      label: "One-minute intraday bar shape",
      status: "APPROXIMATE",
      reason: "Rows are one minute apart, but the session and instrument are synthetic.",
      limits: ["No real session calendar", "No market-hours validation"]
    },
    {
      capability_id: "tick_level_data",
      label: "Tick-level data",
      status: "NO",
      reason: "The manifest declares has_tick_data=false and the fixture is bar data only.",
      limits: ["No tick reconstruction"]
    },
    {
      capability_id: "bid_ask_or_order_book",
      label: "Bid/ask or order-book fields",
      status: "NO",
      reason: "The manifest declares has_bid_ask=false and no bid/ask or depth fields exist.",
      limits: ["No spread, depth, or order-book analysis"]
    },
    {
      capability_id: "regular_session_calendar",
      label: "Regular session calendar",
      status: "APPROXIMATE",
      reason: "The fixture has a synthetic regular-session assumption but no real exchange calendar.",
      limits: ["No holiday calendar", "No exchange session validation"]
    },
    {
      capability_id: "corporate_actions_adjustments",
      label: "Corporate actions or adjustment data",
      status: "NO",
      reason: "The manifest declares has_corporate_actions=false and no adjustment fields exist.",
      limits: ["No split/dividend adjustment proof"]
    },
    {
      capability_id: "trading_validity_evidence",
      label: "Trading-validity evidence",
      status: "NO",
      reason: "The fixture is synthetic and tiny; it cannot support strategy validity, edge, or financial-advice claims.",
      limits: ["No trading edge", "No financial advice", "No performance inference"]
    }
  ],
  overall_warnings: [
    "Synthetic fixture only",
    "No ES.zip import",
    "No ES-derived rows",
    "No private/local data",
    "No data-license clearance claim",
    "No product readiness claim",
    "No trading or financial advice claim"
  ]
};

const logicFactoryProof = {
  milestone: "M3 Logic Factory Compiler Proof",
  status: "Dry-run fixture proof only",
  logic_cards: [
    {
      id: "logiccard.m3.synthetic.valid.breakout.v1",
      label: "Valid breakout",
      expected_status: "COMPILE_PASS" as LogicProofStatus,
      reason: "Causally ordered synthetic LogicCard with declared DCM dependency, nulls, and ablation."
    },
    {
      id: "logiccard.m3.synthetic.hold.ambiguous_intrabar.v1",
      label: "Intrabar ambiguity",
      expected_status: "COMPILE_HOLD" as LogicProofStatus,
      reason: "Same-bar stop and target require a first-hit ambiguity policy before test readiness."
    },
    {
      id: "logiccard.m3.synthetic.reject.future_leakage.v1",
      label: "Future leakage",
      expected_status: "COMPILE_REJECT" as LogicProofStatus,
      reason: "Intentional next_bar_close input is unavailable at decision_time."
    }
  ],
  proof_flow: [
    { label: "LogicCard", value: "READY_FOR_COMPILE" },
    { label: "Compiler", value: "COMPILE_PASS" },
    { label: "CompiledLogicSpec", value: "DRY_RUN_FIXTURE_ONLY" },
    { label: "TestPlan", value: "DRY_RUN_ONLY_NOT_EXECUTABLE" },
    { label: "Controls", value: "DECLARED_NOT_RUN" }
  ],
  artifacts: [
    "fixtures/nullforge/m3/logiccards/valid_synthetic_breakout_logiccard.json",
    "fixtures/nullforge/m3/compiled/compiled_spec_valid_breakout_dry_run.json",
    "fixtures/nullforge/m3/testplans/testplan_valid_breakout_dry_run.json",
    "fixtures/nullforge/m3/controls/required_controls_valid_breakout.json"
  ],
  boundaries: [
    "Static read-only display copied from audited M3 fixtures; no fixture files are read at runtime.",
    "CompiledLogicSpec and TestPlan are dry-run artifacts only; no ResearchCore Engine run is authorized.",
    "Controls are declared and visible before evidence; nulls and ablations are not run by M3.",
    "No generated logic, market edge, financial advice, bridge expansion, sidecar behavior, Tauri permission expansion, dependency change, or M4 work is implemented."
  ]
};
const visualReplayProof = {
  milestone: "M4 Visual Replay Proof",
  status: "Static render-state fixture",
  render_state_id: "renderstate.m4.synthetic.breakout.v1",
  source_replay_card: "fixtures/nullforge/m4/replay/synthetic_breakout_replay_card.json",
  render_state_ref: "fixtures/nullforge/m4/render_states/synthetic_breakout_render_state.json",
  selected_frame: 3,
  bars: [
    {
      frame_index: 0,
      time: "13:30",
      open: 100.0,
      high: 100.4,
      low: 99.8,
      close: 100.2,
      volume: 1000,
      note: "Synthetic OHLCV visible at frame close."
    },
    {
      frame_index: 1,
      time: "13:31",
      open: 100.2,
      high: 100.5,
      low: 100.0,
      close: 100.3,
      volume: 980,
      note: "No signal; fixture remains display-only."
    },
    {
      frame_index: 2,
      time: "13:32",
      open: 100.3,
      high: 101.2,
      low: 100.2,
      close: 101.0,
      volume: 1450,
      note: "Breakout signal known only after this synthetic close."
    },
    {
      frame_index: 3,
      time: "13:33",
      open: 101.1,
      high: 101.6,
      low: 100.9,
      close: 101.4,
      volume: 1320,
      note: "Selected frame with entry, stop marker, target marker, and ambiguity note."
    },
    {
      frame_index: 4,
      time: "13:34",
      open: 101.4,
      high: 101.5,
      low: 101.0,
      close: 101.2,
      volume: 1180,
      note: "Synthetic exit marker is visible; no engine result is implied."
    }
  ],
  markers: [
    { label: "Signal", frame: 2, price: "101.00", kind: "ENTRY_SIGNAL" },
    { label: "Entry", frame: 3, price: "101.10", kind: "ENTRY" },
    { label: "Stop", frame: 3, price: "100.70", kind: "STOP_LOSS" },
    { label: "Target", frame: 3, price: "101.80", kind: "TAKE_PROFIT" },
    { label: "Exit", frame: 4, price: "101.20", kind: "EXIT" },
    { label: "Ambiguity", frame: 3, price: "unknown", kind: "AMBIGUITY_BAND" }
  ],
  annotations: [
    {
      label: "Synthetic fixture",
      tag: "SYNTHETIC_ONLY",
      body: "Render state is derived from the M4 synthetic replay fixture only."
    },
    {
      label: "Known after close",
      tag: "KNOWN_AT_TIME",
      body: "The breakout signal is known only after the synthetic frame has closed."
    },
    {
      label: "Intrabar ambiguity",
      tag: "AMBIGUITY",
      body: "OHLC-only bars do not prove exact stop-loss versus take-profit first-hit order."
    },
    {
      label: "Display only",
      tag: "NON_CLAIM",
      body: "This viewer is not aggregate evidence, not EvidenceCard, not a backtest, and not market edge."
    }
  ],
  boundaries: [
    "Static read-only display copied from audited M4 synthetic render-state fixture data.",
    "No fixture files are read at runtime; the UI contains hardcoded static proof data.",
    "No dependency, Tauri permission, bridge command, sidecar, file read, workspace access, or runtime data import is added.",
    "Visual Replay is interpretive example replay only; it is not aggregate evidence, EvidenceCard, real backtest proof, market edge, or financial advice.",
    "Intrabar first-hit order remains unknown for OHLC-only synthetic bars."
  ]
};
const boundaries = [
  "Only one temporary DA-T004 bridge command is implemented: engine.cli_help_smoke.",
  "The command uses fixed app-owned arguments for python -m research_core.cli --help inside .venv-qa-t005.",
  "No sidecar, workspace behavior, or structured engine operation exists.",
  "The DatasetCapabilityMap panel is static M2 proof metadata copied from the audited DCM-T002 output; it does not read files, import datasets, call the bridge, or request permissions.",
  "The Logic Factory panel is static M3 proof metadata copied from audited LF-T001 through LF-T005 artifacts; it does not read files, execute compiler logic, execute TestPlans, call the bridge, or request permissions.",
  "The Visual Replay panel is static M4 proof metadata copied from audited synthetic render-state fixtures; it does not read files, render runtime charts, import data, call the bridge, or request permissions.",
  "Artifact metadata is display-only from the bridge response; no artifact files are created, scanned, read, or mutated.",
  "No dataset import, broker/live, AI/model, signing, updater, telemetry, cloud, network, public release, or financial advice behavior is implemented."
];

export function App() {
  const [result, setResult] = useState<BridgeSmokeResponse | null>(null);
  const [invokeError, setInvokeError] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);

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
    <main className="shell">
      <section className="masthead" aria-labelledby="nullforge-title">
        <p className="ticket">WB-T004</p>
        <h1 id="nullforge-title">NullForge visual replay proof</h1>
        <p className="summary">
          Local Tauri shell with static DatasetCapabilityMap, Logic Factory, and Visual Replay proof surfaces plus one bounded ResearchCore Engine help-smoke.
        </p>
      </section>

      <section className="status-band" aria-label="Implementation status">
        <div>
          <span className="label">Scope</span>
          <strong>Read-only proof surfaces</strong>
        </div>
        <div>
          <span className="label">Dataset</span>
          <strong>Synthetic OHLCV tiny</strong>
        </div>
        <div>
          <span className="label">Visual Replay</span>
          <strong>M4 render-state fixture</strong>
        </div>
        <div>
          <span className="label">Bridge</span>
          <strong>engine.cli_help_smoke</strong>
        </div>
      </section>

      <section className="visual-replay" aria-labelledby="visual-replay-title">
        <div className="visual-replay-header">
          <div>
            <span className="label">M4 proof</span>
            <h2 id="visual-replay-title">Visual Replay render state</h2>
          </div>
          <p>
            Static read-only display of a synthetic replay episode with explanatory markers and ambiguity boundaries.
          </p>
        </div>

        <dl className="replay-meta" aria-label="Visual Replay metadata">
          <div>
            <dt>Milestone</dt>
            <dd>{visualReplayProof.milestone}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{visualReplayProof.status}</dd>
          </div>
          <div>
            <dt>Selected frame</dt>
            <dd>{visualReplayProof.selected_frame}</dd>
          </div>
          <div>
            <dt>Render state</dt>
            <dd>{visualReplayProof.render_state_id}</dd>
          </div>
        </dl>

        <div className="replay-source-grid" aria-label="Visual Replay source references">
          <div>
            <span className="label">ReplayCard</span>
            <strong>{visualReplayProof.source_replay_card}</strong>
          </div>
          <div>
            <span className="label">RenderState</span>
            <strong>{visualReplayProof.render_state_ref}</strong>
          </div>
        </div>

        <div className="replay-timeline" aria-label="Synthetic replay bars">
          {visualReplayProof.bars.map((bar) => (
            <article
              className={`replay-bar${
                bar.frame_index === visualReplayProof.selected_frame ? " replay-bar--selected" : ""
              }`}
              key={bar.frame_index}
            >
              <div className="replay-bar-header">
                <span className="label">Frame {bar.frame_index}</span>
                <strong>{bar.time}</strong>
              </div>
              <dl>
                <div>
                  <dt>O</dt>
                  <dd>{bar.open.toFixed(2)}</dd>
                </div>
                <div>
                  <dt>H</dt>
                  <dd>{bar.high.toFixed(2)}</dd>
                </div>
                <div>
                  <dt>L</dt>
                  <dd>{bar.low.toFixed(2)}</dd>
                </div>
                <div>
                  <dt>C</dt>
                  <dd>{bar.close.toFixed(2)}</dd>
                </div>
              </dl>
              <p>{bar.note}</p>
              <span className="volume-pill">Vol {bar.volume}</span>
            </article>
          ))}
        </div>

        <div className="replay-detail-grid">
          <section aria-labelledby="replay-markers-title">
            <span className="label">Markers</span>
            <h3 id="replay-markers-title">Entry, exit, SL, TP</h3>
            <ul className="marker-list">
              {visualReplayProof.markers.map((marker) => (
                <li key={`${marker.kind}-${marker.label}`}>
                  <strong>{marker.label}</strong>
                  <span>Frame {marker.frame}</span>
                  <span>{marker.price}</span>
                  <em>{marker.kind}</em>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="replay-annotations-title">
            <span className="label">Annotations</span>
            <h3 id="replay-annotations-title">Known-at-time and non-claim notes</h3>
            <ul className="annotation-list">
              {visualReplayProof.annotations.map((annotation) => (
                <li key={annotation.label}>
                  <strong>{annotation.label}</strong>
                  <span>{annotation.tag}</span>
                  <p>{annotation.body}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="replay-boundaries" aria-labelledby="replay-boundaries-title">
          <span className="label">Boundaries</span>
          <h3 id="replay-boundaries-title">Read-only Visual Replay limits</h3>
          <ul>
            {visualReplayProof.boundaries.map((boundary) => (
              <li key={boundary}>{boundary}</li>
            ))}
          </ul>
        </section>
      </section>
      <section className="logic-factory" aria-labelledby="logic-factory-title">
        <div className="logic-factory-header">
          <div>
            <span className="label">M3 proof</span>
            <h2 id="logic-factory-title">Logic Factory compiler path</h2>
          </div>
          <p>
            Static read-only display of LF-T003 through LF-T005 fixture status.
          </p>
        </div>

        <dl className="logic-meta" aria-label="Logic Factory proof metadata">
          <div>
            <dt>Milestone</dt>
            <dd>{logicFactoryProof.milestone}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{logicFactoryProof.status}</dd>
          </div>
          <div>
            <dt>Execution</dt>
            <dd>None</dd>
          </div>
        </dl>

        <div className="proof-flow" aria-label="Logic Factory dry-run flow">
          {logicFactoryProof.proof_flow.map((step) => (
            <div key={step.label}>
              <span className="label">{step.label}</span>
              <strong>{step.value}</strong>
            </div>
          ))}
        </div>

        <div className="logic-card-grid" aria-label="LogicCard fixture statuses">
          {logicFactoryProof.logic_cards.map((card) => (
            <article className="logic-card" key={card.id}>
              <div className="logic-card-header">
                <div>
                  <span className="label">{card.id}</span>
                  <h3>{card.label}</h3>
                </div>
                <span className={`proof-status proof-status--${card.expected_status.toLowerCase()}`}>
                  {card.expected_status}
                </span>
              </div>
              <p>{card.reason}</p>
            </article>
          ))}
        </div>

        <section className="proof-artifacts" aria-labelledby="proof-artifacts-title">
          <span className="label">Artifacts</span>
          <h3 id="proof-artifacts-title">Read-only fixture references</h3>
          <ul>
            {logicFactoryProof.artifacts.map((artifact) => (
              <li key={artifact}>{artifact}</li>
            ))}
          </ul>
        </section>

        <section className="logic-boundaries" aria-labelledby="logic-boundaries-title">
          <span className="label">Boundaries</span>
          <h3 id="logic-boundaries-title">M3 non-claims</h3>
          <ul>
            {logicFactoryProof.boundaries.map((boundary) => (
              <li key={boundary}>{boundary}</li>
            ))}
          </ul>
        </section>
      </section>
      <section className="dataset-studio" aria-labelledby="dataset-studio-title">
        <div className="dataset-studio-header">
          <div>
            <span className="label">M2 proof</span>
            <h2 id="dataset-studio-title">DatasetCapabilityMap</h2>
          </div>
          <p>
            Static read-only display of the DCM-T002 dry-run output for the DS-T003 synthetic fixture.
          </p>
        </div>

        <dl className="dataset-meta" aria-label="Dataset capability map metadata">
          <div>
            <dt>Dataset</dt>
            <dd>{datasetCapabilityMap.dataset_id}</dd>
          </div>
          <div>
            <dt>Map version</dt>
            <dd>{datasetCapabilityMap.map_version}</dd>
          </div>
          <div>
            <dt>Provenance</dt>
            <dd>{datasetCapabilityMap.provenance_status}</dd>
          </div>
          <div>
            <dt>Manifest</dt>
            <dd>{datasetCapabilityMap.manifest_reference}</dd>
          </div>
        </dl>

        <div className="capability-grid" aria-label="Dataset capability statuses">
          {datasetCapabilityMap.capabilities.map((capability) => (
            <article className="capability-card" key={capability.capability_id}>
              <div className="capability-card-header">
                <h3>{capability.label}</h3>
                <span
                  className={`capability-status capability-status--${capability.status.toLowerCase()}`}
                >
                  {capability.status}
                </span>
              </div>
              <p>{capability.reason}</p>
              <ul>
                {capability.limits.map((limit) => (
                  <li key={limit}>{limit}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <section className="dataset-warnings" aria-labelledby="dataset-warnings-title">
          <span className="label">Warnings</span>
          <h3 id="dataset-warnings-title">Authority boundaries</h3>
          <ul>
            {datasetCapabilityMap.overall_warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
        </section>
      </section>

      <section className="bridge-smoke" aria-labelledby="bridge-smoke-title">
        <div className="bridge-smoke-header">
          <div>
            <span className="label">Command</span>
            <h2 id="bridge-smoke-title">engine.cli_help_smoke</h2>
          </div>
          <button type="button" onClick={runBridgeSmoke} disabled={isRunning}>
            {isRunning ? "Running" : "Run smoke"}
          </button>
        </div>

        {invokeError ? <p className="invoke-error">{invokeError}</p> : null}

        {result ? (
          <div className="bridge-result" aria-live="polite">
            <dl>
              <div>
                <dt>Status</dt>
                <dd className={`status-pill status-pill--${result.status.toLowerCase()}`}>
                  {result.status}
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
                <span className="label">Artifacts</span>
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
        ) : null}
      </section>

      <section className="boundary" aria-labelledby="boundary-title">
        <h2 id="boundary-title">Boundaries</h2>
        <ul>
          {boundaries.map((boundary) => (
            <li key={boundary}>{boundary}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
