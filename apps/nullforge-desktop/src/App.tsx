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
const evidenceCardProof = {
  milestone: "M5 EvidenceCard Proof",
  ticket: "WB-T005",
  evidence_card_id: "evidencecard.m5.synthetic.breakout.v1",
  title: "Synthetic breakout EvidenceCard fixture",
  schema_version: "m5.evidencecard.fixture.v1",
  authority_status: "SYNTHETIC_ONLY",
  decision_state: "CONTINUE_TESTING",
  audit_status: "READY_FOR_AUDIT",
  execution_status: "NOT_RUN_PLACEHOLDER_ONLY",
  candidate: {
    id: "logiccard.m3.synthetic.valid.breakout.v1",
    title: "Synthetic two-bar close breakout fixture",
    logic_card_ref: "fixtures/nullforge/m3/logiccards/valid_synthetic_breakout_logiccard.json",
    compiled_spec_ref: "fixtures/nullforge/m3/compiled/compiled_spec_valid_breakout_dry_run.json",
    test_plan_ref: "fixtures/nullforge/m3/testplans/testplan_valid_breakout_dry_run.json"
  },
  dataset: {
    id: "nullforge-m2-synthetic-ohlcv-tiny",
    manifest_ref: "fixtures/nullforge/m2/synthetic_ohlcv_tiny.manifest.json",
    capability_map_ref: "docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_DATASET_CAPABILITY_MAP.json",
    boundary: "Synthetic fixture only; no ES.zip, ES-derived rows, private data, or broker/live data."
  },
  panels: [
    {
      label: "Sample size",
      value: "5 synthetic replay bars",
      state: "No real trades or engine runs",
      gate: "No statistical inference"
    },
    {
      label: "Metrics",
      value: "Traceability complete",
      state: "Contract demonstration only",
      gate: "No performance metrics"
    },
    {
      label: "Nulls and baselines",
      value: "Declared, not executed",
      state: "Required controls visible",
      gate: "Promotion blocked"
    },
    {
      label: "Ablations",
      value: "Remove volume condition",
      state: "Declared, not executed",
      gate: "Promotion blocked"
    },
    {
      label: "Replay links",
      value: "ReplayCard + RenderState",
      state: "Explanatory only",
      gate: "Not aggregate evidence"
    },
    {
      label: "Failures",
      value: "Missing real run",
      state: "Missing real aggregate metrics",
      gate: "Continue testing only"
    },
    {
      label: "Limitations",
      value: "Synthetic-only data basis",
      state: "OHLC ambiguity remains",
      gate: "No market-edge claim"
    },
    {
      label: "Audit decision",
      value: "READY_FOR_AUDIT",
      state: "CONTINUE_TESTING",
      gate: "M6 paused"
    }
  ],
  source_artifacts: [
    "docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_DATASET_CAPABILITY_MAP.json",
    "fixtures/nullforge/m3/logiccards/valid_synthetic_breakout_logiccard.json",
    "fixtures/nullforge/m3/compiled/compiled_spec_valid_breakout_dry_run.json",
    "fixtures/nullforge/m3/testplans/testplan_valid_breakout_dry_run.json",
    "fixtures/nullforge/m3/controls/required_controls_valid_breakout.json",
    "fixtures/nullforge/m4/replay/synthetic_breakout_replay_card.json",
    "fixtures/nullforge/m4/render_states/synthetic_breakout_render_state.json",
    "fixtures/nullforge/m5/evidence_cards/synthetic_evidence_card.json"
  ],
  replay_links: [
    {
      label: "ReplayCard",
      path: "fixtures/nullforge/m4/replay/synthetic_breakout_replay_card.json",
      scope: "EXPLANATORY_ONLY"
    },
    {
      label: "RenderState",
      path: "fixtures/nullforge/m4/render_states/synthetic_breakout_render_state.json",
      scope: "EXPLANATORY_ONLY"
    }
  ],
  blocked_actions: [
    "PROMOTE_FOR_NEXT_TEST",
    "claim market edge",
    "claim financial advice safety",
    "start M6",
    "release/export/share as product evidence"
  ],
  limitations: [
    "Real ResearchCore Engine run artifact is missing and not authorized.",
    "Nulls, baselines, and ablations are declared but not executed.",
    "Metrics are display/contract fields only, not performance evidence.",
    "Visual Replay explains one synthetic episode and is not aggregate evidence.",
    "This viewer is static and does not read fixture files at runtime."
  ],
  non_claims: [
    "audit card, not marketing card",
    "not market-edge proof",
    "not financial advice",
    "not a real ResearchCore Engine run",
    "not a real backtest",
    "not product validation",
    "not release readiness",
    "not M6 authorization"
  ]
};
const mvpIntegrationFlow = {
  milestone: "M7 Narrow MVP Integration",
  ticket: "WB-T006",
  status: "READ_ONLY_SYNTHETIC_FLOW",
  trace_manifest: "fixtures/nullforge/m7/mvp_trace/m7_synthetic_end_to_end_trace_manifest.json",
  traceability_receipt: "fixtures/nullforge/m7/mvp_trace/m7_traceability_receipt.json",
  m8_status: "M8_PAUSED_PENDING_HUMAN_REVIEW_AND_SEPARATE_AUTHORIZATION",
  steps: [
    {
      id: "M2",
      label: "DatasetCapabilityMap",
      source: "docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_DATASET_CAPABILITY_MAP.json",
      state: "ACCEPTED_SYNTHETIC_REFERENCE",
      visible_result: "Capabilities and limitations for the tiny synthetic OHLCV fixture."
    },
    {
      id: "M3",
      label: "LogicCard and dry-run TestPlan",
      source: "fixtures/nullforge/m3/testplans/testplan_valid_breakout_dry_run.json",
      state: "DRY_RUN_REFERENCE_ONLY",
      visible_result: "Handwritten candidate, compiled dry-run reference, and declared controls."
    },
    {
      id: "M4",
      label: "Visual Replay",
      source: "fixtures/nullforge/m4/render_states/synthetic_breakout_render_state.json",
      state: "EXPLANATORY_REPLAY_REFERENCE",
      visible_result: "One synthetic replay episode with known-at-time and ambiguity notes."
    },
    {
      id: "M5",
      label: "EvidenceCard",
      source: "fixtures/nullforge/m5/evidence_cards/synthetic_evidence_card.json",
      state: "SYNTHETIC_EVIDENCECARD_REFERENCE",
      visible_result: "Audit-card fixture showing missing real run, controls, and aggregate evidence."
    },
    {
      id: "M7",
      label: "Integrated flow",
      source: "fixtures/nullforge/m7/mvp_trace/m7_synthetic_end_to_end_trace_manifest.json",
      state: "READ_ONLY_VIEWER",
      visible_result: "One static product-facing sequence that keeps all no-claim gates visible."
    }
  ],
  receipts: [
    "TRACEABLE_WITH_NOT_RUN_PLACEHOLDERS",
    "No real ResearchCore Engine run",
    "No ES.zip/private data",
    "No owner validation",
    "No release readiness"
  ],
  blocked_claims: [
    "market edge",
    "trading validity",
    "financial advice",
    "product validation",
    "private alpha readiness",
    "public release readiness"
  ],
  runtime_boundaries: [
    "Static constants only; no fixture file reads at runtime.",
    "No bridge call is added for the integrated flow.",
    "No Tauri permission, capability, config, sidecar, process, workspace, filesystem, dependency, or network expansion.",
    "The existing engine.cli_help_smoke action remains the only bridge command surface.",
    "M8 owner validation remains paused."
  ]
};const boundaries = [
  "Only one temporary DA-T004 bridge command is implemented: engine.cli_help_smoke.",
  "The command uses fixed app-owned arguments for python -m research_core.cli --help inside .venv-qa-t005.",
  "No sidecar, workspace behavior, or structured engine operation exists.",
  "The DatasetCapabilityMap panel is static M2 proof metadata copied from the audited DCM-T002 output; it does not read files, import datasets, call the bridge, or request permissions.",
  "The Logic Factory panel is static M3 proof metadata copied from audited LF-T001 through LF-T005 artifacts; it does not read files, execute compiler logic, execute TestPlans, call the bridge, or request permissions.",
  "The Visual Replay panel is static M4 proof metadata copied from audited synthetic render-state fixtures; it does not read files, render runtime charts, import data, call the bridge, or request permissions.",
  "The EvidenceCard panel is static M5 proof metadata copied from the synthetic EC-T003 fixture; it does not read files, run validation, call the bridge, or promote evidence.",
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
        <p className="ticket">WB-T006</p>
        <h1 id="nullforge-title">NullForge integrated MVP flow proof</h1>
        <p className="summary">
          Local Tauri shell with one static M7 flow view across the accepted synthetic DatasetCapabilityMap, Logic Factory, Visual Replay, and EvidenceCard proof slices.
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
          <span className="label">M7</span>
          <strong>Integrated flow</strong>
        </div>
        <div>
          <span className="label">M8</span>
          <strong>Paused</strong>
        </div>
      </section>
      <section className="mvp-flow" aria-labelledby="mvp-flow-title">
        <div className="mvp-flow-header">
          <div>
            <span className="label">M7 proof</span>
            <h2 id="mvp-flow-title">Synthetic MVP integration flow</h2>
          </div>
          <p>
            Static read-only sequence linking accepted M2 through M5 proof slices with M7 traceability and M8 hold status visible.
          </p>
        </div>

        <dl className="mvp-flow-meta" aria-label="MVP integration metadata">
          <div>
            <dt>Milestone</dt>
            <dd>{mvpIntegrationFlow.milestone}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{mvpIntegrationFlow.status}</dd>
          </div>
          <div>
            <dt>Trace</dt>
            <dd>{mvpIntegrationFlow.trace_manifest}</dd>
          </div>
          <div>
            <dt>M8</dt>
            <dd>{mvpIntegrationFlow.m8_status}</dd>
          </div>
        </dl>

        <div className="mvp-flow-steps" aria-label="Integrated synthetic flow steps">
          {mvpIntegrationFlow.steps.map((step) => (
            <article className="mvp-flow-step" key={step.id}>
              <div className="mvp-flow-step-header">
                <span className="flow-step-id">{step.id}</span>
                <span className="flow-step-state">{step.state}</span>
              </div>
              <h3>{step.label}</h3>
              <p>{step.visible_result}</p>
              <strong>{step.source}</strong>
            </article>
          ))}
        </div>

        <div className="mvp-flow-detail-grid">
          <section aria-labelledby="mvp-receipts-title">
            <span className="label">Receipt</span>
            <h3 id="mvp-receipts-title">Traceability status</h3>
            <p className="receipt-source">{mvpIntegrationFlow.traceability_receipt}</p>
            <ul>
              {mvpIntegrationFlow.receipts.map((receipt) => (
                <li key={receipt}>{receipt}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="mvp-blocked-claims-title">
            <span className="label">Blocked claims</span>
            <h3 id="mvp-blocked-claims-title">Not proven by M7</h3>
            <ul>
              {mvpIntegrationFlow.blocked_claims.map((claim) => (
                <li key={claim}>{claim}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mvp-runtime-boundaries" aria-labelledby="mvp-runtime-boundaries-title">
          <span className="label">Runtime boundary</span>
          <h3 id="mvp-runtime-boundaries-title">No new authority</h3>
          <ul>
            {mvpIntegrationFlow.runtime_boundaries.map((boundary) => (
              <li key={boundary}>{boundary}</li>
            ))}
          </ul>
        </section>
      </section>

      <section className="evidence-card" aria-labelledby="evidence-card-title">
        <div className="evidence-card-header">
          <div>
            <span className="label">M5 proof</span>
            <h2 id="evidence-card-title">EvidenceCard synthetic fixture</h2>
          </div>
          <p>
            Static read-only display of a synthetic audit card with visible traceability, controls, limitations, and decision state.
          </p>
        </div>

        <dl className="evidence-meta" aria-label="EvidenceCard metadata">
          <div>
            <dt>EvidenceCard</dt>
            <dd>{evidenceCardProof.evidence_card_id}</dd>
          </div>
          <div>
            <dt>Authority</dt>
            <dd>{evidenceCardProof.authority_status}</dd>
          </div>
          <div>
            <dt>Decision</dt>
            <dd>{evidenceCardProof.decision_state}</dd>
          </div>
          <div>
            <dt>Execution</dt>
            <dd>{evidenceCardProof.execution_status}</dd>
          </div>
        </dl>

        <div className="evidence-source-grid" aria-label="EvidenceCard source summary">
          <div>
            <span className="label">Candidate</span>
            <strong>{evidenceCardProof.candidate.id}</strong>
          </div>
          <div>
            <span className="label">Dataset</span>
            <strong>{evidenceCardProof.dataset.id}</strong>
          </div>
          <div>
            <span className="label">Fixture</span>
            <strong>fixtures/nullforge/m5/evidence_cards/synthetic_evidence_card.json</strong>
          </div>
        </div>

        <div className="evidence-panel-grid" aria-label="EvidenceCard required panels">
          {evidenceCardProof.panels.map((panel) => (
            <article className="evidence-panel" key={panel.label}>
              <span className="label">{panel.label}</span>
              <strong>{panel.value}</strong>
              <p>{panel.state}</p>
              <em>{panel.gate}</em>
            </article>
          ))}
        </div>

        <div className="evidence-detail-grid">
          <section aria-labelledby="evidence-sources-title">
            <span className="label">Traceability</span>
            <h3 id="evidence-sources-title">Source artifacts</h3>
            <ul className="evidence-list">
              {evidenceCardProof.source_artifacts.map((artifact) => (
                <li key={artifact}>{artifact}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="evidence-replay-title">
            <span className="label">Replay links</span>
            <h3 id="evidence-replay-title">Explanatory only</h3>
            <ul className="replay-link-list">
              {evidenceCardProof.replay_links.map((link) => (
                <li key={link.label}>
                  <strong>{link.label}</strong>
                  <span>{link.scope}</span>
                  <p>{link.path}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="evidence-detail-grid">
          <section aria-labelledby="evidence-limitations-title">
            <span className="label">Limitations</span>
            <h3 id="evidence-limitations-title">Blocked claims and gaps</h3>
            <ul className="evidence-list">
              {evidenceCardProof.limitations.map((limitation) => (
                <li key={limitation}>{limitation}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="evidence-decision-title">
            <span className="label">Decision state</span>
            <h3 id="evidence-decision-title">Continue testing only</h3>
            <div className="decision-box">
              <strong>{evidenceCardProof.audit_status}</strong>
              <span className={`decision-pill decision-pill--${evidenceCardProof.decision_state.toLowerCase()}`}>
                {evidenceCardProof.decision_state}
              </span>
            </div>
            <ul className="evidence-list">
              {evidenceCardProof.blocked_actions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="evidence-non-claims" aria-labelledby="evidence-non-claims-title">
          <span className="label">Non-claims</span>
          <h3 id="evidence-non-claims-title">Audit card boundaries</h3>
          <ul>
            {evidenceCardProof.non_claims.map((claim) => (
              <li key={claim}>{claim}</li>
            ))}
          </ul>
        </section>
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
