import { invoke } from "@tauri-apps/api/core";
import { useEffect, useMemo, useState, type ReactNode } from "react";

type BridgeStatus = "OK" | "ERROR" | "TIMEOUT" | "BLOCKED";
type ThemeId = "slate" | "amber" | "graphite";
type PageId = "home" | "dataset" | "logic" | "replay" | "evidence" | "engine" | "package";

type BridgeSmokeResponse = {
  request_id: string;
  bridge_version: string;
  command_id: "engine.cli_help_smoke";
  status: BridgeStatus;
  duration_ms: number;
  exit_code: number | null;
  stdout_excerpt: string;
  stderr_excerpt: string;
  engine: { name: string; version: string | null; mode: string };
  artifacts: string[];
  warnings: string[];
  errors: Array<{ code: string; message: string; stderr_excerpt: string | null; repair_hint: string | null }>;
};

type Page = {
  id: PageId;
  label: string;
  short: string;
  eyebrow: string;
  title: string;
  summary: string;
  status: string;
  next: string;
};

type Card = { id: string; label: string; status: string; source: string; detail: string };
type Metric = { label: string; value: string; note: string };

const themeOptions: Array<{ id: ThemeId; label: string }> = [
  { id: "slate", label: "Low-glare slate" },
  { id: "amber", label: "Amber desk" },
  { id: "graphite", label: "Graphite" }
];

const pages: Page[] = [
  ["home", "Workbench Home", "Home", "Product shell", "Workbench command center", "Focused local desktop shell with page-level workbench surfaces instead of one stacked page.", "Ready for owner UI review", "Review navigation, theme switching, and proof-boundary clarity."],
  ["dataset", "Dataset Studio", "Dataset", "M2 proof slice", "Dataset Studio", "Synthetic DatasetCapabilityMap posture and data capability boundaries without local import.", "Synthetic proof only", "Confirm the page explains what exists, what is blocked, and why import is unavailable."],
  ["logic", "Logic Factory", "Logic", "M3 proof slice", "Logic Factory", "LogicCard and compile-proof posture as a controlled design surface, not executable strategy behavior.", "Compile pass  not evidence", "Check that compile status is framed as proof boundary language only."],
  ["replay", "Visual Replay", "Replay", "M4 proof slice", "Visual Replay", "Single synthetic replay case with known-at-time framing and unresolved ambiguity visible.", "Replay explains one case", "Confirm replay copy does not imply aggregate evidence or exact intrabar truth."],
  ["evidence", "Evidence Cards", "Evidence", "M5 proof slice", "Evidence Cards", "Synthetic EvidenceCard receipt model, missing aggregate metrics, and decision-gate placeholders.", "Aggregate evidence not recorded", "Review whether evidence gaps are visible before any owner claim is made."],
  ["engine", "Engine Bridge", "Engine", "Existing bridge", "Engine Bridge", "The accepted engine.cli_help_smoke action remains isolated as the only bridge surface.", "Local-only", "Run the smoke check only if local dev bridge confirmation is needed."],
  ["package", "Package / Readiness", "Package", "Readiness boundary", "Package / Readiness", "Local dev status, open gates, and explicit absence of packaged executable proof.", "No packaged executable", "Use this page to decide whether the next repair is UI iteration or a separately authorized package task."]
].map(([id, label, short, eyebrow, title, summary, status, next]) => ({ id: id as PageId, label, short, eyebrow, title, summary, status, next }));

const proofLane: Card[] = [
  { id: "M2", label: "DatasetCapabilityMap", status: "Synthetic proof only", source: "docs/nullforge/milestones/M2/M2_SYNTHETIC_FIXTURE_DATASET_CAPABILITY_MAP.json", detail: "Tiny synthetic OHLCV capability map with visible limits; no runtime dataset import." },
  { id: "M3", label: "Logic Factory compiler path", status: "Compile pass  not evidence", source: "fixtures/nullforge/m3/testplans/testplan_valid_breakout_dry_run.json", detail: "Handwritten candidate, dry-run compiled spec, and controls declared but not executed." },
  { id: "M4", label: "Visual Replay render state", status: "Replay explains one case", source: "fixtures/nullforge/m4/render_states/synthetic_breakout_render_state.json", detail: "One synthetic replay episode with known-at-time notes and OHLC ambiguity preserved." },
  { id: "M5", label: "EvidenceCard fixture", status: "Aggregate evidence not recorded", source: "fixtures/nullforge/m5/evidence_cards/synthetic_evidence_card.json", detail: "Audit-card fixture surfaces traceability, missing real run, missing aggregate metrics, and gaps." },
  { id: "M7", label: "Integrated workbench flow", status: "Synthetic proof only", source: "fixtures/nullforge/m7/mvp_trace/m7_synthetic_end_to_end_trace_manifest.json", detail: "Read-only sequence tying M2-M5 proof slices together for owner inspection." }
];

const cardsByPage: Record<Exclude<PageId, "home" | "engine" | "package">, Card[]> = {
  dataset: [
    { id: "D1", label: "Capability map", status: "Synthetic proof only", source: "M2 Dataset Studio proof", detail: "Dedicated view for the tiny synthetic capability map." },
    { id: "D2", label: "Import control", status: "Blocked by data capability", source: "Data gate", detail: "No chooser, file read, workspace permission, dataset import, or private-data path is added." },
    { id: "D3", label: "Empty state", status: "Placeholder only", source: "M8T focused page UX", detail: "Explains why import is unavailable without pretending a workflow exists." }
  ],
  logic: [
    { id: "L1", label: "LogicCard contract", status: "Synthetic proof only", source: "M3 Logic Factory proof", detail: "Displays the design posture for handwritten LogicCard fixtures." },
    { id: "L2", label: "Compile status", status: "Compile pass  not evidence", source: "M3 dry-run proof", detail: "Frames compile output as structural proof only, not strategy evidence." },
    { id: "L3", label: "Control lane", status: "Evidence pending", source: "M3 control policy", detail: "Null and ablation controls remain declared but not executed." }
  ],
  replay: [
    { id: "R1", label: "Known-at-time notes", status: "Replay explains one case", source: "M4 Visual Replay proof", detail: "Replay content is framed as a single synthetic explanation surface." },
    { id: "R2", label: "Frame inspector", status: "Placeholder only", source: "M8T page placeholder", detail: "Future inspector controls are represented as an empty state, not implemented tooling." },
    { id: "R3", label: "Ambiguity callout", status: "Evidence pending", source: "M4 non-claim policy", detail: "OHLC-only ambiguity remains visible instead of hidden under polished copy." }
  ],
  evidence: [
    { id: "E1", label: "EvidenceCard receipt", status: "Synthetic proof only", source: "M5 EvidenceCard proof", detail: "Shows traceability, source artifact posture, required panels, and missing real-run fields." },
    { id: "E2", label: "Aggregate status", status: "Aggregate evidence not recorded", source: "M5 limitation", detail: "No aggregate metrics are implied or presented as complete." },
    { id: "E3", label: "Decision summary", status: "Evidence pending", source: "M8 owner protocol", detail: "Owner evidence and product-validation results are not recorded by this UI milestone." }
  ]
};

const metricsByPage: Partial<Record<PageId, Metric[]>> = {
  dataset: [
    { label: "Dataset source", value: "Synthetic", note: "No raw or private data read by the app." },
    { label: "Capability view", value: "Static", note: "Source refs only; no runtime fixture loading." },
    { label: "Import status", value: "Blocked", note: "Data capability remains gated." }
  ],
  logic: [
    { label: "LogicCard mode", value: "Handwritten", note: "No generator or model activation." },
    { label: "Compiler proof", value: "Dry run", note: "Compile pass  not evidence." },
    { label: "Controls", value: "Declared", note: "Null and ablation controls are not executed here." }
  ],
  replay: [
    { label: "Replay scope", value: "One case", note: "Replay explains one case." },
    { label: "Data posture", value: "Synthetic", note: "No real run or private dataset." },
    { label: "Ambiguity", value: "Visible", note: "OHLC intrabar limits remain explicit." }
  ],
  evidence: [
    { label: "EvidenceCard", value: "Fixture", note: "Synthetic proof only." },
    { label: "Aggregate metrics", value: "Missing", note: "Aggregate evidence not recorded." },
    { label: "Decision gate", value: "Pending", note: "Evidence pending until owner-approved evidence exists." }
  ],
  package: [
    { label: "Run mode", value: "Dev app", note: "Owner review path uses pnpm and Tauri dev." },
    { label: "Package", value: "Absent", note: "No packaged executable." },
    { label: "Authority", value: "Local-only", note: "No new permissions, bridge commands, or release work." }
  ]
};

const readinessCards: Card[] = [
  { id: "P1", label: "Owner review path", status: "Ready for owner UI review", source: "pnpm --dir apps/nullforge-desktop tauri dev", detail: "The app opens as a local dev review surface after build proof passes." },
  { id: "P2", label: "Package status", status: "No packaged executable", source: "M8R/M8S carryforward", detail: "No packaged executable or release artifact is created." },
  { id: "P3", label: "Next scope", status: "Evidence pending", source: "M8T owner review", detail: "The next decision should be based on owner UI review, not promoted claims." }
];

const homeCards: Card[] = [
  { id: "IA", label: "Navigation must change the page", status: "Repair required", source: "M8S owner feedback", detail: "The left rail now controls the active page, heading, content, status, and next action." },
  { id: "PV", label: "Production value must rise", status: "Ready for owner UI review", source: "M8T product-grade UI shell", detail: "Spacing, hierarchy, density, active states, and empty states are rebuilt around a desktop workbench model." },
  { id: "PB", label: "Proof boundaries stay visible", status: "Local-only", source: "M8S carryforward", detail: "The repair changes presentation only; it does not expand bridge, workspace, dataset, package, or engine behavior." }
];

const boundaryNotes = [
  "Only apps/nullforge-desktop/src/App.tsx and apps/nullforge-desktop/src/styles.css change app behavior.",
  "The existing engine.cli_help_smoke action remains the only bridge command surface.",
  "Static proof content remains hardcoded in the app; no fixture files, datasets, or private paths are read at runtime.",
  "Owner validation results are not recorded by this milestone, and product validation is not claimed."
];

function getStoredTheme(): ThemeId {
  const stored = window.localStorage.getItem("nullforge-theme");
  return themeOptions.some((theme) => theme.id === stored) ? (stored as ThemeId) : "slate";
}

function statusClass(status: string) {
  return status.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function StatusBadge({ status }: { status: string }) {
  return <span className={`status-badge status-badge--${statusClass(status)}`}>{status}</span>;
}

function WorkbenchCard({ item }: { item: Card }) {
  return (
    <article className="workbench-card">
      <div className="workbench-card__topline"><span className="node-id">{item.id}</span><StatusBadge status={item.status} /></div>
      <h3>{item.label}</h3>
      <p>{item.detail}</p>
      <strong>{item.source}</strong>
    </article>
  );
}

function MetricStrip({ metrics }: { metrics: Metric[] }) {
  return <dl className="metric-strip">{metrics.map((metric) => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd><span>{metric.note}</span></div>)}</dl>;
}

function EmptySurface({ title, status, children }: { title: string; status: string; children: ReactNode }) {
  return <section className="empty-surface"><StatusBadge status={status} /><h3>{title}</h3><p>{children}</p></section>;
}

function PageHeader({ page }: { page: Page }) {
  return (
    <header className="page-header">
      <div className="page-header__copy"><span className="eyebrow">{page.eyebrow}</span><h1>{page.title}</h1><p>{page.summary}</p></div>
      <aside className="next-action"><StatusBadge status={page.status} /><strong>Next action</strong><span>{page.next}</span></aside>
    </header>
  );
}

export function App() {
  const [theme, setTheme] = useState<ThemeId>(() => getStoredTheme());
  const [activePage, setActivePage] = useState<PageId>("home");
  const [result, setResult] = useState<BridgeSmokeResponse | null>(null);
  const [invokeError, setInvokeError] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("nullforge-theme", theme);
  }, [theme]);

  const selectedThemeLabel = useMemo(() => themeOptions.find((option) => option.id === theme)?.label ?? "Low-glare slate", [theme]);
  const active = pages.find((page) => page.id === activePage) ?? pages[0];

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

  function renderEnginePage() {
    return (
      <div className="page-stack">
        <section className="bridge-panel">
          <div className="bridge-panel__header">
            <div><span className="eyebrow">Existing command</span><h2>engine.cli_help_smoke</h2><p>Fixed dev-only smoke surface from the accepted bridge behavior. It may return OK, BLOCKED, ERROR, or TIMEOUT.</p></div>
            <button type="button" className="primary-action" onClick={runBridgeSmoke} disabled={isRunning}>{isRunning ? "Running" : "Run smoke"}</button>
          </div>
          {invokeError ? <p className="invoke-error">{invokeError}</p> : null}
          {result ? (
            <div className="bridge-result" aria-live="polite">
              <dl className="bridge-metrics"><div><dt>Status</dt><dd><StatusBadge status={result.status} /></dd></div><div><dt>Duration</dt><dd>{result.duration_ms} ms</dd></div><div><dt>Exit code</dt><dd>{result.exit_code ?? "n/a"}</dd></div><div><dt>Bridge</dt><dd>{result.bridge_version}</dd></div></dl>
              <section className="artifact-metadata"><div><span className="eyebrow">Artifacts</span><h3>Read-only metadata</h3></div><span className="artifact-count">{result.artifacts.length}</span>{result.artifacts.length > 0 ? <ul>{result.artifacts.map((artifact, index) => <li key={`${artifact}-${index}`}>{artifact}</li>)}</ul> : <p>No artifacts were returned by this bridge smoke.</p>}</section>
              <div className="output-grid"><section><h3>stdout</h3><pre>{result.stdout_excerpt || "No stdout captured."}</pre></section><section><h3>stderr</h3><pre>{result.stderr_excerpt || "No stderr captured."}</pre></section></div>
              {result.warnings.length > 0 ? <ul className="note-list">{result.warnings.map((warning) => <li key={warning}>{warning}</li>)}</ul> : null}
              {result.errors.length > 0 ? <ul className="error-list">{result.errors.map((error) => <li key={error.code}><strong>{error.code}</strong><span>{error.message}</span></li>)}</ul> : null}
            </div>
          ) : <div className="bridge-empty"><StatusBadge status="Evidence pending" /><p>Bridge smoke has not been run in this view.</p></div>}
        </section>
        <EmptySurface title="No additional bridge controls are implemented" status="Local-only">The Engine Bridge page does not add commands, process behavior, workspace access, or engine workflow execution.</EmptySurface>
      </div>
    );
  }

  function renderPage() {
    if (activePage === "engine") return renderEnginePage();
    if (activePage === "home") {
      return <div className="page-stack"><section className="home-hero"><div><span className="eyebrow">M8T shell repair</span><h2>Seven focused workbench pages, one proof-bound shell</h2><p>The left rail now behaves like navigation. Each click changes the page, heading, content, and next action.</p></div><div className="home-hero__status"><StatusBadge status="Ready for owner UI review" /><strong>Default theme: Low-glare slate</strong><span>Non-white background, localStorage persistence, no theme dependency.</span></div></section><section className="receipt-strip">{["Local-only", "Synthetic proof only", "Evidence pending", "No packaged executable", "Placeholder only"].map((receipt) => <span key={receipt}>{receipt}</span>)}</section><Section title="M8S issues translated into UI repairs" eyebrow="Owner feedback import" summary="Information architecture, production value, and proof-boundary preservation without broad app work."><CardGrid cards={homeCards} /></Section><section className="page-map"><div className="section-heading"><span className="eyebrow">Pages</span><h2>Focused surfaces in the shell</h2><p>Use the rail to open one workbench surface at a time.</p></div><div className="page-map__grid">{pages.filter((page) => page.id !== "home").map((page) => <button type="button" className="page-jump" key={page.id} onClick={() => setActivePage(page.id)}><span>{page.eyebrow}</span><strong>{page.label}</strong><small>{page.status}</small></button>)}</div></section></div>;
    }
    if (activePage === "package") {
      return <div className="page-stack"><MetricStrip metrics={metricsByPage.package ?? []} /><Section title="Local dev review, not a packaged product" eyebrow="Readiness posture" summary="Runnable path and current limitations without release or product-validation claims."><CardGrid cards={readinessCards} /></Section><section className="boundary-list"><div className="section-heading"><span className="eyebrow">Proof boundaries</span><h2>Authority that remains unchanged</h2><p>These limits are part of the UI repair, not hidden release notes.</p></div><ul>{boundaryNotes.map((note) => <li key={note}>{note}</li>)}</ul></section></div>;
    }
    const cards = cardsByPage[activePage as keyof typeof cardsByPage];
    return <div className="page-stack"><MetricStrip metrics={metricsByPage[activePage] ?? []} /><Section title={active.title === "Dataset Studio" ? "Synthetic capability map, no import workflow" : active.title === "Logic Factory" ? "Compiler proof without strategy promotion" : active.title === "Visual Replay" ? "A single-case explanation surface" : "Traceable cards with visible gaps"} eyebrow={`${active.short} posture`} summary={active.summary}><CardGrid cards={cards} /></Section>{activePage === "evidence" ? <Section title="Accepted slices at a glance" eyebrow="Proof lane" summary="Static, read-only source references. No runtime fixture reads or new app capabilities."><CardGrid cards={proofLane} wide /></Section> : <EmptySurface title={`${active.label} runtime workflow is not implemented`} status="Placeholder only">This focused page is a designed placeholder surface inside the local UI shell; it does not add runtime capability.</EmptySurface>}</div>;
  }

  return (
    <main className="workbench-shell">
      <aside className="context-rail" aria-label="NullForge workbench navigation">
        <div className="brand-lockup"><span className="brand-mark">NF</span><div><strong>NullForge</strong><span>Local Desktop Workbench</span></div></div>
        <nav className="rail-nav" aria-label="Workbench pages">{pages.map((page) => <button type="button" key={page.id} className={page.id === activePage ? "rail-nav__item rail-nav__item--active" : "rail-nav__item"} aria-current={page.id === activePage ? "page" : undefined} onClick={() => setActivePage(page.id)}><span>{page.short}</span><small>{page.status}</small></button>)}</nav>
        <section className="theme-panel"><div><span className="eyebrow">Theme</span><h2>{selectedThemeLabel}</h2></div><label htmlFor="theme-select">Workbench colors</label><select id="theme-select" value={theme} onChange={(event) => setTheme(event.target.value as ThemeId)}>{themeOptions.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}</select></section>
      </aside>
      <section className="workbench-main"><div className="top-strip"><span>M8T Product-Grade Workbench Shell</span><span>Local-only</span><span>Theme selector enabled</span></div><PageHeader page={active} /><section className="active-page"><h2 className="sr-only">{active.label}</h2>{renderPage()}</section></section>
    </main>
  );
}

function Section({ title, eyebrow, summary, children }: { title: string; eyebrow: string; summary: string; children: ReactNode }) {
  return <section className="section-band"><div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{summary}</p></div>{children}</section>;
}

function CardGrid({ cards, wide = false }: { cards: Card[]; wide?: boolean }) {
  return <div className={wide ? "card-grid card-grid--five" : "card-grid card-grid--three"}>{cards.map((card) => <WorkbenchCard item={card} key={card.id} />)}</div>;
}
