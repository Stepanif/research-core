import { invoke } from "@tauri-apps/api/core";
import { useEffect, useMemo, useState, type ReactNode } from "react";

type BridgeStatus = "OK" | "ERROR" | "TIMEOUT" | "BLOCKED";
type ThemeId = "slate" | "amber" | "graphite";
type PageId = "home" | "data" | "logic" | "replay" | "evidence" | "engine" | "readiness";
type StatusTone = "available" | "pending" | "blocked" | "neutral";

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
  tone: StatusTone;
  primaryAction: string;
  primaryDisabled?: boolean;
  next: string;
};

type WorkCard = {
  id: string;
  title: string;
  status: string;
  tone: StatusTone;
  detail: string;
  action: string;
  disabled?: boolean;
};

type ReadinessItem = {
  area: string;
  status: string;
  tone: StatusTone;
  detail: string;
};

const themeOptions: Array<{ id: ThemeId; label: string }> = [
  { id: "slate", label: "Low-glare slate" },
  { id: "amber", label: "Amber desk" },
  { id: "graphite", label: "Graphite" }
];

const pages: Page[] = [
  {
    id: "home",
    label: "Home",
    short: "Home",
    eyebrow: "Local workbench",
    title: "NullForge Workbench",
    summary: "A focused desktop shell for checking local readiness before any real research workflow is connected.",
    status: "Local only",
    tone: "neutral",
    primaryAction: "Review workspace state",
    next: "Start with the workspace readiness panel."
  },
  {
    id: "data",
    label: "Data",
    short: "Data",
    eyebrow: "Dataset Studio",
    title: "Prepare local data",
    summary: "Set up the place where datasets will be reviewed once workspace access is available.",
    status: "Needs workspace",
    tone: "blocked",
    primaryAction: "Choose workspace",
    primaryDisabled: true,
    next: "Requires workspace access before dataset intake."
  },
  {
    id: "logic",
    label: "Logic",
    short: "Logic",
    eyebrow: "Logic Factory",
    title: "Structure research ideas",
    summary: "Keep hypotheses, controls, and compile readiness organized before tests can run.",
    status: "Not connected",
    tone: "blocked",
    primaryAction: "Create logic",
    primaryDisabled: true,
    next: "Requires a connected research workflow."
  },
  {
    id: "replay",
    label: "Replay",
    short: "Replay",
    eyebrow: "Visual Replay",
    title: "Inspect run examples",
    summary: "Replay will help examine individual cases after run artifacts exist.",
    status: "Evidence pending",
    tone: "pending",
    primaryAction: "Open replay",
    primaryDisabled: true,
    next: "No research run is available for replay."
  },
  {
    id: "evidence",
    label: "Evidence",
    short: "Evidence",
    eyebrow: "Evidence Cards",
    title: "Review evidence status",
    summary: "Track what evidence is present, missing, or blocked before any decision is made.",
    status: "Evidence pending",
    tone: "pending",
    primaryAction: "Review evidence",
    primaryDisabled: true,
    next: "No aggregate evidence has been recorded."
  },
  {
    id: "engine",
    label: "Engine",
    short: "Engine",
    eyebrow: "ResearchCore Engine",
    title: "Check local engine availability",
    summary: "Run the existing local availability check without opening broader engine actions.",
    status: "Check available",
    tone: "available",
    primaryAction: "Check ResearchCore Engine",
    next: "Use the check to confirm the local bridge can answer."
  },
  {
    id: "readiness",
    label: "Readiness",
    short: "Ready",
    eyebrow: "Readiness",
    title: "See what is available now",
    summary: "Separate the current local preview from capabilities that require a later build step.",
    status: "No package yet",
    tone: "pending",
    primaryAction: "Review readiness",
    next: "Desktop packaging remains outside this build."
  }
];

const readinessSignals: ReadinessItem[] = [
  { area: "Preview", status: "Local only", tone: "neutral", detail: "Runs from the local development command path." },
  { area: "Workspace", status: "Needs workspace", tone: "blocked", detail: "No local workspace selector is connected." },
  { area: "Research runs", status: "Evidence pending", tone: "pending", detail: "No research run has been recorded." },
  { area: "Desktop package", status: "No package yet", tone: "pending", detail: "No packaged executable exists." }
];

const cardsByPage: Record<PageId, WorkCard[]> = {
  home: [
    {
      id: "01",
      title: "Workspace readiness",
      status: "Needs workspace",
      tone: "blocked",
      detail: "No local workspace is selected. Workspace access is required before data intake or artifact review.",
      action: "Choose workspace",
      disabled: true
    },
    {
      id: "02",
      title: "Engine availability",
      status: "Check available",
      tone: "available",
      detail: "A narrow ResearchCore Engine availability check is available on the Engine page.",
      action: "Go to Engine"
    },
    {
      id: "03",
      title: "Readiness overview",
      status: "Local only",
      tone: "neutral",
      detail: "The shell is ready for local review of navigation, states, theme, and clarity.",
      action: "Open Readiness"
    }
  ],
  data: [
    {
      id: "D1",
      title: "No workspace selected",
      status: "Needs workspace",
      tone: "blocked",
      detail: "Choose a local workspace before importing or reviewing datasets.",
      action: "Choose workspace",
      disabled: true
    },
    {
      id: "D2",
      title: "Dataset intake",
      status: "Not connected",
      tone: "blocked",
      detail: "File selection, scanning, import, and mutation are not connected in this build.",
      action: "Requires next build step",
      disabled: true
    },
    {
      id: "D3",
      title: "Capability view",
      status: "Evidence pending",
      tone: "pending",
      detail: "Dataset capability will remain empty until a workspace and dataset source are available.",
      action: "Review readiness"
    }
  ],
  logic: [
    {
      id: "L1",
      title: "Idea workspace",
      status: "Not connected",
      tone: "blocked",
      detail: "Logic creation is not connected yet, so this page only shows the intended working surface.",
      action: "Create logic",
      disabled: true
    },
    {
      id: "L2",
      title: "Compile readiness",
      status: "Requires next build step",
      tone: "pending",
      detail: "Structural checks can help later, but they will not be treated as evidence.",
      action: "Review requirement"
    },
    {
      id: "L3",
      title: "Controls",
      status: "Evidence pending",
      tone: "pending",
      detail: "Null and ablation controls remain required before interpretation.",
      action: "Keep visible"
    }
  ],
  replay: [
    {
      id: "R1",
      title: "No run artifacts",
      status: "Evidence pending",
      tone: "pending",
      detail: "Replay needs recorded run artifacts before an example can be inspected.",
      action: "Open replay",
      disabled: true
    },
    {
      id: "R2",
      title: "Timeline controls",
      status: "Not connected",
      tone: "blocked",
      detail: "Scrubbing, candle inspection, and artifact loading are not connected.",
      action: "Requires next build step",
      disabled: true
    },
    {
      id: "R3",
      title: "Case limits",
      status: "Local only",
      tone: "neutral",
      detail: "A single replay can explain one case, but it cannot stand in for aggregate evidence.",
      action: "Review evidence status"
    }
  ],
  evidence: [
    {
      id: "E1",
      title: "No research run yet",
      status: "Evidence pending",
      tone: "pending",
      detail: "Evidence Cards will remain empty until a real run produces reviewable output.",
      action: "Await run output",
      disabled: true
    },
    {
      id: "E2",
      title: "Aggregate support",
      status: "Evidence pending",
      tone: "pending",
      detail: "Aggregate metrics and control comparisons have not been recorded.",
      action: "Review readiness"
    },
    {
      id: "E3",
      title: "Decision posture",
      status: "Local only",
      tone: "neutral",
      detail: "This screen can organize review state, but it does not make product or market claims.",
      action: "Keep boundaries visible"
    }
  ],
  engine: [
    {
      id: "G1",
      title: "Engine check",
      status: "Check available",
      tone: "available",
      detail: "Run the existing ResearchCore Engine availability check from this page.",
      action: "Check ResearchCore Engine"
    },
    {
      id: "G2",
      title: "Research workflow",
      status: "Not connected",
      tone: "blocked",
      detail: "Structured research runs are not exposed in this shell.",
      action: "Requires next build step",
      disabled: true
    },
    {
      id: "G3",
      title: "Returned artifacts",
      status: "Evidence pending",
      tone: "pending",
      detail: "Artifact metadata appears only if the availability check returns it.",
      action: "Await check result",
      disabled: true
    }
  ],
  readiness: [
    {
      id: "P1",
      title: "Local preview",
      status: "Local only",
      tone: "neutral",
      detail: "This build supports local review of the product shell and disconnected states.",
      action: "Review current state"
    },
    {
      id: "P2",
      title: "Desktop package",
      status: "No package yet",
      tone: "pending",
      detail: "There is no packaged executable, installer, signing, or update flow.",
      action: "Requires next build step",
      disabled: true
    },
    {
      id: "P3",
      title: "Connected workspace",
      status: "Needs workspace",
      tone: "blocked",
      detail: "Workspace selection, file access, and dataset import remain unconnected.",
      action: "Requires workspace access build",
      disabled: true
    }
  ]
};

const evidenceRows: ReadinessItem[] = [
  { area: "Data", status: "Needs workspace", tone: "blocked", detail: "No workspace or dataset source is connected." },
  { area: "Logic", status: "Not connected", tone: "blocked", detail: "No research logic has been created in this shell." },
  { area: "Replay", status: "Evidence pending", tone: "pending", detail: "No run artifact is available for replay." },
  { area: "Evidence", status: "Evidence pending", tone: "pending", detail: "No aggregate evidence is recorded." },
  { area: "Readiness", status: "Local only", tone: "neutral", detail: "Current state is a local preview build only." }
];

const boundaryNotes = [
  "Workspace selection, dataset import, and package creation are not connected in this build.",
  "ResearchCore Engine access is limited to the availability check on the Engine page.",
  "No research run, aggregate evidence, desktop package, or release claim is recorded."
];

function getStoredTheme(): ThemeId {
  const stored = window.localStorage.getItem("nullforge-theme");
  return themeOptions.some((theme) => theme.id === stored) ? (stored as ThemeId) : "slate";
}

function statusClass(status: string) {
  return status.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function StatusBadge({ status, tone }: { status: string; tone?: StatusTone }) {
  return <span className={`status-badge status-badge--${tone ?? statusClass(status)}`}>{status}</span>;
}

function SignalStrip() {
  return (
    <section className="signal-strip" aria-label="Current workbench state">
      {readinessSignals.map((signal) => (
        <div key={signal.area}>
          <span>{signal.area}</span>
          <strong>{signal.status}</strong>
          <small>{signal.detail}</small>
        </div>
      ))}
    </section>
  );
}

function PageHeader({ page, onPrimary }: { page: Page; onPrimary: () => void }) {
  return (
    <header className="page-header">
      <div className="page-header__copy">
        <span className="eyebrow">{page.eyebrow}</span>
        <h1>{page.title}</h1>
        <p>{page.summary}</p>
      </div>
      <aside className="next-action" aria-label="Current page action">
        <StatusBadge status={page.status} tone={page.tone} />
        <div>
          <strong>{page.next}</strong>
          <button type="button" className="primary-action" onClick={onPrimary} disabled={page.primaryDisabled}>
            {page.primaryAction}
          </button>
        </div>
      </aside>
    </header>
  );
}

function WorkCardView({ card, onAction }: { card: WorkCard; onAction?: () => void }) {
  return (
    <article className={`work-card work-card--${card.tone}`}>
      <div className="work-card__topline">
        <span className="node-id">{card.id}</span>
        <StatusBadge status={card.status} tone={card.tone} />
      </div>
      <h3>{card.title}</h3>
      <p>{card.detail}</p>
      <button
        type="button"
        className={card.disabled ? "quiet-action" : "secondary-action"}
        disabled={card.disabled}
        onClick={onAction}
      >
        {card.action}
      </button>
    </article>
  );
}

function WorkGrid({ pageId, onNavigate, onEngineCheck }: { pageId: PageId; onNavigate: (page: PageId) => void; onEngineCheck?: () => void }) {
  return (
    <section className="work-grid" aria-label="Page actions">
      {cardsByPage[pageId].map((card) => {
        const action =
          card.title === "Engine check" ? onEngineCheck
          : card.title === "Engine availability" ? () => onNavigate("engine")
          : card.title === "Readiness overview" || card.action === "Review readiness" ? () => onNavigate("readiness")
          : card.action === "Review evidence status" ? () => onNavigate("evidence")
          : undefined;
        return <WorkCardView card={card} key={card.id} onAction={action} />;
      })}
    </section>
  );
}

function EvidenceRegister() {
  return (
    <section className="evidence-register" aria-label="Evidence status register">
      <div className="section-heading section-heading--compact">
        <div>
          <span className="eyebrow">Evidence status</span>
          <h2>Readiness register</h2>
        </div>
        <p>Only connected, reviewable outputs should appear as evidence.</p>
      </div>
      <div className="evidence-table" role="table" aria-label="Current evidence readiness rows">
        {evidenceRows.map((row) => (
          <div className="evidence-row" role="row" key={row.area}>
            <strong>{row.area}</strong>
            <StatusBadge status={row.status} tone={row.tone} />
            <small>{row.detail}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

function ReadinessPanel() {
  return (
    <section className="readiness-panel" aria-label="Readiness status">
      <div className="section-heading section-heading--compact">
        <div>
          <span className="eyebrow">Readiness status</span>
          <h2>Current limits</h2>
        </div>
        <p>Clear limits keep the local preview honest without turning the product surface into a report.</p>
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
    <section className="empty-state" aria-label="Unavailable state">
      <div>
        <StatusBadge status={page.status} tone={page.tone} />
        <h2>{page.next}</h2>
        <p>This area is shaped as a real work surface, but the required capability is not connected yet.</p>
      </div>
      <button type="button" className="quiet-action" disabled>
        Requires next build step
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

  async function runEngineCheck() {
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

  function handlePrimaryAction() {
    if (activePage === "engine") {
      void runEngineCheck();
    } else if (activePage === "home") {
      setActivePage("readiness");
    }
  }

  function renderEnginePage() {
    return (
      <div className="page-stack">
        <Section title="Engine availability" eyebrow="Local check" summary="One constrained check is available. Broader research actions stay closed.">
          <div className="engine-console">
            <div>
              <h3>ResearchCore Engine check</h3>
              <p>Confirms that the local bridge can reach the engine help surface.</p>
            </div>
            <button type="button" className="primary-action" onClick={runEngineCheck} disabled={isRunning}>
              {isRunning ? "Checking" : "Check ResearchCore Engine"}
            </button>
          </div>
          <details className="diagnostics">
            <summary>Diagnostics</summary>
            <dl>
              <div>
                <dt>Command ID</dt>
                <dd>engine.cli_help_smoke</dd>
              </div>
              <div>
                <dt>Bridge action</dt>
                <dd>run_engine_cli_help_smoke</dd>
              </div>
            </dl>
          </details>
          {invokeError ? <p className="invoke-error">{invokeError}</p> : null}
          {result ? (
            <div className="engine-result" aria-live="polite">
              <dl className="engine-metrics">
                <div><dt>Status</dt><dd><StatusBadge status={result.status} tone={result.status === "OK" ? "available" : "pending"} /></dd></div>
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
                {result.artifacts.length > 0 ? <ul>{result.artifacts.map((artifact, index) => <li key={`${artifact}-${index}`}>{artifact}</li>)}</ul> : <p>No artifacts were returned by this check.</p>}
              </section>
              {result.warnings.length > 0 ? <ul className="note-list">{result.warnings.map((warning) => <li key={warning}>{warning}</li>)}</ul> : null}
              {result.errors.length > 0 ? <ul className="error-list">{result.errors.map((error) => <li key={error.code}><strong>{error.code}</strong><span>{error.message}</span></li>)}</ul> : null}
            </div>
          ) : <div className="engine-empty"><StatusBadge status="Evidence pending" tone="pending" /><p>The engine check has not been run in this view.</p></div>}
        </Section>
        <WorkGrid pageId="engine" onNavigate={setActivePage} onEngineCheck={runEngineCheck} />
        <ReadinessPanel />
      </div>
    );
  }

  function renderHomePage() {
    return (
      <div className="page-stack">
        <section className="home-hero">
          <div>
            <span className="eyebrow">First run</span>
            <h2>A local research workbench with honest readiness states.</h2>
            <p>Use the rail to inspect each workspace surface. Unavailable actions explain what is missing without exposing internal build scaffolding.</p>
          </div>
          <div className="home-hero__status">
            <StatusBadge status="Local only" tone="neutral" />
            <strong>Low-glare slate</strong>
            <span>Theme persists on this machine with no added package or permission.</span>
          </div>
        </section>
        <WorkGrid pageId="home" onNavigate={setActivePage} />
        <section className="page-map" aria-label="Workbench pages">
          {pages.filter((page) => page.id !== "home").map((page) => (
            <button type="button" className="page-jump" key={page.id} onClick={() => setActivePage(page.id)}>
              <span>{page.eyebrow}</span>
              <strong>{page.label}</strong>
              <StatusBadge status={page.status} tone={page.tone} />
            </button>
          ))}
        </section>
        <ReadinessPanel />
      </div>
    );
  }

  function renderPage() {
    if (activePage === "engine") return renderEnginePage();
    if (activePage === "home") return renderHomePage();
    return (
      <div className="page-stack">
        <WorkGrid pageId={activePage} onNavigate={setActivePage} />
        {activePage === "evidence" ? <EvidenceRegister /> : <EmptyState page={active} />}
        {activePage === "readiness" ? <ReadinessPanel /> : null}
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
        <div className="top-strip"><span>NullForge Workbench</span><span>Local preview build</span><span>Engine check available</span></div>
        <PageHeader page={active} onPrimary={handlePrimaryAction} />
        <SignalStrip />
        <section className="active-page"><h2 className="sr-only">{active.label}</h2>{renderPage()}</section>
      </section>
    </main>
  );
}
