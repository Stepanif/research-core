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
  blocked: string;
};

type Panel = {
  id: string;
  label: string;
  status: string;
  detail: string;
  action: string;
  tone?: "ready" | "blocked" | "warn";
};

type Signal = { label: string; value: string; status: string };
type ProofRow = { id: string; label: string; state: string; source: string };

const themeOptions: Array<{ id: ThemeId; label: string }> = [
  { id: "slate", label: "Low-glare slate" },
  { id: "amber", label: "Amber desk" },
  { id: "graphite", label: "Graphite" }
];

const pages: Page[] = [
  {
    id: "home",
    label: "Workbench Home",
    short: "Home",
    eyebrow: "Local command center",
    title: "Research desk, not a slide deck",
    summary: "A quieter shell for checking readiness, blocked work, and owner-review tasks without activating new capabilities.",
    status: "Ready for owner review",
    next: "Review premium UI flow",
    blocked: "Workspace gate is still outside this milestone."
  },
  {
    id: "dataset",
    label: "Dataset Studio",
    short: "Dataset",
    eyebrow: "Workspace gate",
    title: "Dataset Studio",
    summary: "Prepare the intake surface while keeping local files and private data disconnected.",
    status: "Workspace not connected",
    next: "Next: workspace gate",
    blocked: "Dataset import is not authorized in M8U."
  },
  {
    id: "logic",
    label: "Logic Factory",
    short: "Logic",
    eyebrow: "Logic desk",
    title: "Logic Factory",
    summary: "Keep logic drafting, compiler posture, and control requirements separated from evidence claims.",
    status: "Compile pass is not evidence",
    next: "Review compiler boundary",
    blocked: "No engine workflow is connected here."
  },
  {
    id: "replay",
    label: "Visual Replay",
    short: "Replay",
    eyebrow: "Case review",
    title: "Visual Replay",
    summary: "Hold the replay surface as a case-review workspace with clear limits and no live artifact loading.",
    status: "Replay explains one case",
    next: "Inspect blocked replay states",
    blocked: "Interactive replay controls are not connected."
  },
  {
    id: "evidence",
    label: "Evidence Cards",
    short: "Evidence",
    eyebrow: "Evidence register",
    title: "Evidence Cards",
    summary: "Show evidence readiness, missing aggregate support, and source receipts in a compact review register.",
    status: "Aggregate evidence not recorded",
    next: "Review evidence gaps",
    blocked: "No real run recorded."
  },
  {
    id: "engine",
    label: "Engine Bridge",
    short: "Engine",
    eyebrow: "Bridge smoke",
    title: "Engine Bridge",
    summary: "Run the existing bridge smoke only; no broader ResearchCore Engine workflow is exposed.",
    status: "Bridge smoke available",
    next: "Run bridge smoke",
    blocked: "Only engine.cli_help_smoke is available."
  },
  {
    id: "package",
    label: "Package / Readiness",
    short: "Package",
    eyebrow: "Readiness",
    title: "Package / Readiness",
    summary: "Separate dev-command runnable status from packaged executable work that has not been created.",
    status: "Package not created",
    next: "Review package boundary",
    blocked: "Package work requires a separate gate."
  }
];

const scopeSignals: Signal[] = [
  { label: "Run mode", value: "Local dev app", status: "Dev-command runnable" },
  { label: "Workspace", value: "Disconnected", status: "Workspace not connected" },
  { label: "Evidence", value: "Unrecorded", status: "No real run recorded" },
  { label: "Package", value: "Not created", status: "Package not created" }
];

const panelsByPage: Record<PageId, Panel[]> = {
  home: [
    { id: "01", label: "Owner review lane", status: "Ready for owner review", detail: "Use this shell to judge navigation, density, theme, and page quality.", action: "Open review checklist", tone: "ready" },
    { id: "02", label: "Workspace gate", status: "Workspace not connected", detail: "The shell is prepared for local work, but no chooser or file access exists.", action: "Blocked: workspace gate", tone: "blocked" },
    { id: "03", label: "Evidence posture", status: "No real run recorded", detail: "The product surface stays honest about absent runtime evidence.", action: "Review proof register", tone: "warn" }
  ],
  dataset: [
    { id: "D1", label: "Workspace intake", status: "Workspace not connected", detail: "No local path picker, file scan, import, or dataset mutation is available.", action: "Connect workspace", tone: "blocked" },
    { id: "D2", label: "Capability map", status: "Capability not connected", detail: "Static reference posture only; runtime dataset capability is not connected.", action: "Review capability gap", tone: "warn" },
    { id: "D3", label: "Data boundary", status: "No real run recorded", detail: "Private/raw data remains outside this local UI polish milestone.", action: "Keep blocked", tone: "blocked" }
  ],
  logic: [
    { id: "L1", label: "Logic workspace", status: "Capability not connected", detail: "Drafting and generation controls are intentionally unavailable.", action: "Create logic", tone: "blocked" },
    { id: "L2", label: "Compiler posture", status: "Compile pass is not evidence", detail: "Compile feedback is structural only and is not a run result.", action: "Review compiler notes", tone: "warn" },
    { id: "L3", label: "Control requirements", status: "Evidence pending", detail: "Null and ablation controls remain required before evidence interpretation.", action: "Review required controls", tone: "warn" }
  ],
  replay: [
    { id: "R1", label: "Replay case", status: "Replay explains one case", detail: "One case can explain sequence and ambiguity; it does not create aggregate support.", action: "Open case review", tone: "warn" },
    { id: "R2", label: "Timeline controls", status: "Capability not connected", detail: "Scrubbing, artifact loading, and candle inspection are not connected.", action: "Blocked: replay gate", tone: "blocked" },
    { id: "R3", label: "Interpretation guard", status: "No real run recorded", detail: "Known-at-time and OHLC ambiguity remain visible boundaries.", action: "Review guard", tone: "warn" }
  ],
  evidence: [
    { id: "E1", label: "Evidence inbox", status: "No real run recorded", detail: "There are no recorded real runs to review in this app state.", action: "Await evidence", tone: "blocked" },
    { id: "E2", label: "Aggregate support", status: "Aggregate evidence not recorded", detail: "Aggregate metrics are absent and should stay visibly absent.", action: "Review gap", tone: "warn" },
    { id: "E3", label: "Decision gate", status: "Evidence pending", detail: "Owner observations can inform UI repair, not product-validation claims.", action: "Continue review", tone: "warn" }
  ],
  engine: [
    { id: "B1", label: "Bridge smoke", status: "Bridge smoke available", detail: "The accepted smoke command can be run from this page only.", action: "Run smoke", tone: "ready" },
    { id: "B2", label: "Engine workflow", status: "Capability not connected", detail: "Structured ResearchCore Engine workflows remain outside this milestone.", action: "Blocked: engine gate", tone: "blocked" },
    { id: "B3", label: "Artifacts", status: "Evidence pending", detail: "Returned artifact metadata is shown only if the smoke command returns it.", action: "Await smoke result", tone: "warn" }
  ],
  package: [
    { id: "P1", label: "Dev run path", status: "Dev-command runnable", detail: "Owner review uses the existing pnpm build and Tauri dev commands.", action: "Run local dev", tone: "ready" },
    { id: "P2", label: "Executable", status: "Package not created", detail: "No packaged executable or public distribution artifact exists.", action: "Blocked: package gate", tone: "blocked" },
    { id: "P3", label: "Release boundary", status: "Capability not connected", detail: "Packaging and release work require a separate authorization path.", action: "Keep gated", tone: "blocked" }
  ]
};
const proofRows: ProofRow[] = [
  { id: "M2", label: "Dataset Studio", state: "Capability not connected", source: "DatasetCapabilityMap reference" },
  { id: "M3", label: "Logic Factory", state: "Compile pass is not evidence", source: "Dry-run compiler posture" },
  { id: "M4", label: "Visual Replay", state: "Replay explains one case", source: "Single case review" },
  { id: "M5", label: "Evidence Cards", state: "Aggregate evidence not recorded", source: "EvidenceCard fixture posture" },
  { id: "M7", label: "Workbench flow", state: "No real run recorded", source: "Integrated flow reference" }
];

const boundaryNotes = [
  "Bridge surface is limited to engine.cli_help_smoke.",
  "Workspace, dataset import, package, and engine workflows remain gated.",
  "No real run, aggregate evidence, package, or release claim is recorded."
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

function SignalStrip() {
  return (
    <section className="signal-strip" aria-label="Current workbench state">
      {scopeSignals.map((signal) => (
        <div key={signal.label}>
          <span>{signal.label}</span>
          <strong>{signal.value}</strong>
          <StatusBadge status={signal.status} />
        </div>
      ))}
    </section>
  );
}

function PageHeader({ page }: { page: Page }) {
  return (
    <header className="page-header">
      <div className="page-header__copy">
        <span className="eyebrow">{page.eyebrow}</span>
        <h1>{page.title}</h1>
        <p>{page.summary}</p>
      </div>
      <aside className="next-action" aria-label="Next action">
        <StatusBadge status={page.status} />
        <div>
          <strong>{page.next}</strong>
          <span>{page.blocked}</span>
        </div>
      </aside>
    </header>
  );
}

function PanelCard({ panel }: { panel: Panel }) {
  const isBlocked = panel.tone === "blocked";
  return (
    <article className={`panel-card panel-card--${panel.tone ?? "warn"}`}>
      <div className="panel-card__topline">
        <span className="node-id">{panel.id}</span>
        <StatusBadge status={panel.status} />
      </div>
      <h3>{panel.label}</h3>
      <p>{panel.detail}</p>
      <button type="button" className={isBlocked ? "quiet-action" : "secondary-action"} disabled={isBlocked}>
        {panel.action}
      </button>
    </article>
  );
}

function PanelGrid({ pageId }: { pageId: PageId }) {
  return (
    <section className="panel-grid" aria-label="Page actions">
      {panelsByPage[pageId].map((panel) => (
        <PanelCard panel={panel} key={panel.id} />
      ))}
    </section>
  );
}

function ProofRegister() {
  return (
    <section className="proof-register" aria-label="Proof boundary register">
      <div className="section-heading section-heading--compact">
        <span className="eyebrow">Evidence register</span>
        <h2>Compact proof boundary</h2>
        <p>Source posture stays visible without turning the page into a proof memo.</p>
      </div>
      <div className="proof-table" role="table" aria-label="Current proof rows">
        {proofRows.map((row) => (
          <div className="proof-row" role="row" key={row.id}>
            <span>{row.id}</span>
            <strong>{row.label}</strong>
            <StatusBadge status={row.state} />
            <small>{row.source}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

function BoundaryPanel() {
  return (
    <section className="boundary-panel" aria-label="Scope boundaries">
      <div className="section-heading section-heading--compact">
        <span className="eyebrow">Scope</span>
        <h2>Local review only</h2>
        <p>Premium polish does not expand authority.</p>
      </div>
      <ul>
        {boundaryNotes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </section>
  );
}

function EmptyState({ page }: { page: Page }) {
  return (
    <section className="empty-state" aria-label="Blocked action reason">
      <div>
        <StatusBadge status={page.status} />
        <h2>{page.blocked}</h2>
        <p>Next implementation work must start from a separate scoped gate. This screen only prepares the review surface.</p>
      </div>
      <button type="button" className="quiet-action" disabled>
        Capability not connected
      </button>
    </section>
  );
}

function Section({ title, eyebrow, summary, children }: { title: string; eyebrow: string; summary: string; children: ReactNode }) {
  return (
    <section className="section-band">
      <div className="section-heading">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
        </div>
        <p>{summary}</p>
      </div>
      {children}
    </section>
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

  const selectedThemeLabel = useMemo(
    () => themeOptions.find((option) => option.id === theme)?.label ?? "Low-glare slate",
    [theme]
  );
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
        <Section title="Bridge smoke console" eyebrow="Existing command" summary="One local smoke command is available for owner review.">
          <div className="bridge-console">
            <div>
              <h3>engine.cli_help_smoke</h3>
              <p>Runs the accepted bridge smoke only. No additional command surface is exposed.</p>
            </div>
            <button type="button" className="primary-action" onClick={runBridgeSmoke} disabled={isRunning}>
              {isRunning ? "Running" : "Run smoke"}
            </button>
          </div>
          {invokeError ? <p className="invoke-error">{invokeError}</p> : null}
          {result ? (
            <div className="bridge-result" aria-live="polite">
              <dl className="bridge-metrics">
                <div><dt>Status</dt><dd><StatusBadge status={result.status} /></dd></div>
                <div><dt>Duration</dt><dd>{result.duration_ms} ms</dd></div>
                <div><dt>Exit code</dt><dd>{result.exit_code ?? "n/a"}</dd></div>
                <div><dt>Bridge</dt><dd>{result.bridge_version}</dd></div>
              </dl>
              <div className="output-grid">
                <section><h3>stdout</h3><pre>{result.stdout_excerpt || "No stdout captured."}</pre></section>
                <section><h3>stderr</h3><pre>{result.stderr_excerpt || "No stderr captured."}</pre></section>
              </div>
              <section className="artifact-metadata">
                <div><span className="eyebrow">Artifacts</span><h3>Returned metadata</h3></div>
                <span className="artifact-count">{result.artifacts.length}</span>
                {result.artifacts.length > 0 ? <ul>{result.artifacts.map((artifact, index) => <li key={`${artifact}-${index}`}>{artifact}</li>)}</ul> : <p>No artifacts were returned by this bridge smoke.</p>}
              </section>
              {result.warnings.length > 0 ? <ul className="note-list">{result.warnings.map((warning) => <li key={warning}>{warning}</li>)}</ul> : null}
              {result.errors.length > 0 ? <ul className="error-list">{result.errors.map((error) => <li key={error.code}><strong>{error.code}</strong><span>{error.message}</span></li>)}</ul> : null}
            </div>
          ) : <div className="bridge-empty"><StatusBadge status="Evidence pending" /><p>Bridge smoke has not been run in this view.</p></div>}
        </Section>
        <PanelGrid pageId="engine" />
        <BoundaryPanel />
      </div>
    );
  }

  function renderHomePage() {
    return (
      <div className="page-stack">
        <section className="home-hero">
          <div>
            <span className="eyebrow">Premium polish pass</span>
            <h2>Focused pages, compact boundaries, fewer explanations.</h2>
            <p>Use the rail to inspect one surface at a time. Missing capabilities are shown as blocked work, not filler copy.</p>
          </div>
          <div className="home-hero__status">
            <StatusBadge status="Ready for owner review" />
            <strong>Low-glare slate</strong>
            <span>Theme persists locally. No added package or permission.</span>
          </div>
        </section>
        <PanelGrid pageId="home" />
        <section className="page-map" aria-label="Workbench pages">
          {pages.filter((page) => page.id !== "home").map((page) => (
            <button type="button" className="page-jump" key={page.id} onClick={() => setActivePage(page.id)}>
              <span>{page.eyebrow}</span>
              <strong>{page.label}</strong>
              <StatusBadge status={page.status} />
            </button>
          ))}
        </section>
        <BoundaryPanel />
      </div>
    );
  }

  function renderPage() {
    if (activePage === "engine") return renderEnginePage();
    if (activePage === "home") return renderHomePage();
    return (
      <div className="page-stack">
        <PanelGrid pageId={activePage} />
        {activePage === "evidence" ? <ProofRegister /> : <EmptyState page={active} />}
        {activePage === "package" ? <BoundaryPanel /> : null}
      </div>
    );
  }

  return (
    <main className="workbench-shell">
      <aside className="context-rail" aria-label="NullForge workbench navigation">
        <div className="brand-lockup"><span className="brand-mark">NF</span><div><strong>NullForge</strong><span>Local Workbench</span></div></div>
        <nav className="rail-nav" aria-label="Workbench pages">
          {pages.map((page) => (
            <button type="button" key={page.id} className={page.id === activePage ? "rail-nav__item rail-nav__item--active" : "rail-nav__item"} aria-current={page.id === activePage ? "page" : undefined} onClick={() => setActivePage(page.id)}>
              <span>{page.short}</span>
              <small>{page.status}</small>
            </button>
          ))}
        </nav>
        <section className="theme-panel" aria-labelledby="theme-panel-title">
          <div><span className="eyebrow">Theme</span><h2 id="theme-panel-title">{selectedThemeLabel}</h2></div>
          <label htmlFor="theme-select">Workbench colors</label>
          <select id="theme-select" value={theme} onChange={(event) => setTheme(event.target.value as ThemeId)}>
            {themeOptions.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
          </select>
        </section>
      </aside>
      <section className="workbench-main">
        <div className="top-strip"><span>M8U Premium Polish</span><span>Local dev app</span><span>Bridge smoke available</span></div>
        <PageHeader page={active} />
        <SignalStrip />
        <section className="active-page"><h2 className="sr-only">{active.label}</h2>{renderPage()}</section>
      </section>
    </main>
  );
}
