import type { BridgeSmokeResponse, PageDefinition, PageId } from "../data/appModel";
import { bridgeTone } from "../data/appModel";
import { engineScopeCards } from "../data/pageContent";
import { DisclosurePanel } from "../ui/DisclosurePanel";
import { StatusChip } from "../ui/StatusChip";
import { CardGrid, PageHero } from "./pageParts";

export function EnginePage({
  page,
  result,
  invokeError,
  isRunning,
  onEngineCheck,
  onNavigate
}: {
  page: PageDefinition;
  result: BridgeSmokeResponse | null;
  invokeError: string | null;
  isRunning: boolean;
  onEngineCheck: () => void;
  onNavigate: (page: PageId) => void;
}) {
  const currentStatus = isRunning ? "Checking" : result ? result.status : "Not checked";
  const currentTone = isRunning ? "pending" : result ? bridgeTone(result.status) : "pending";

  return (
    <div className="page-stack">
      <PageHero page={page} onPrimary={onEngineCheck} />
      <section className="engine-state" aria-label="Engine check state">
        <div>
          <StatusChip status={currentStatus} tone={currentTone} />
          <h2>{isRunning ? "Checking engine availability" : result ? "Latest check result" : "Engine check has not run"}</h2>
          <p>{isRunning ? "Waiting for the local bridge response." : result ? "The local bridge returned a response for the constrained availability check." : "Use the primary action to confirm whether the local engine help surface can answer."}</p>
        </div>
        {result ? (
          <dl className="engine-summary">
            <div>
              <dt>Duration</dt>
              <dd>{result.duration_ms} ms</dd>
            </div>
            <div>
              <dt>Exit code</dt>
              <dd>{result.exit_code ?? "n/a"}</dd>
            </div>
          </dl>
        ) : null}
      </section>
      {invokeError ? <p className="invoke-error">{invokeError}</p> : null}
      <DisclosurePanel eyebrow="Diagnostics" title="Bridge command details" summary="Command and bridge identifiers are kept in tertiary detail.">
        <dl className="detail-grid">
          <div>
            <dt>Command ID</dt>
            <dd>engine.cli_help_smoke</dd>
          </div>
          <div>
            <dt>Bridge action</dt>
            <dd>run_engine_cli_help_smoke</dd>
          </div>
          <div>
            <dt>Bridge scope</dt>
            <dd>Availability check only</dd>
          </div>
        </dl>
      </DisclosurePanel>
      {result ? (
        <DisclosurePanel eyebrow="Latest result" title="Returned check details" summary="Output excerpts and returned metadata from the constrained availability check.">
          <dl className="detail-grid">
            <div>
              <dt>Status</dt>
              <dd><StatusChip status={result.status} tone={bridgeTone(result.status)} /></dd>
            </div>
            <div>
              <dt>Bridge</dt>
              <dd>{result.bridge_version}</dd>
            </div>
            <div>
              <dt>Engine</dt>
              <dd>{result.engine.name}</dd>
            </div>
            <div>
              <dt>Mode</dt>
              <dd>{result.engine.mode}</dd>
            </div>
          </dl>
          <div className="output-grid">
            <section>
              <h3>stdout</h3>
              <pre>{result.stdout_excerpt || "No stdout captured."}</pre>
            </section>
            <section>
              <h3>stderr</h3>
              <pre>{result.stderr_excerpt || "No stderr captured."}</pre>
            </section>
          </div>
          <section className="artifact-panel">
            <div>
              <span className="eyebrow">Artifacts</span>
              <h3>Returned metadata</h3>
            </div>
            <StatusChip status={String(result.artifacts.length) + " returned"} tone={result.artifacts.length > 0 ? "available" : "neutral"} />
            {result.artifacts.length > 0 ? (
              <ul>{result.artifacts.map((artifact, index) => <li key={artifact + String(index)}>{artifact}</li>)}</ul>
            ) : (
              <p>No artifacts were returned by this check.</p>
            )}
          </section>
          {result.warnings.length > 0 ? <ul className="note-list">{result.warnings.map((warning) => <li key={warning}>{warning}</li>)}</ul> : null}
          {result.errors.length > 0 ? <ul className="error-list">{result.errors.map((error) => <li key={error.code}><strong>{error.code}</strong><span>{error.message}</span></li>)}</ul> : null}
        </DisclosurePanel>
      ) : null}
      <DisclosurePanel eyebrow="Engine scope" title="Available and closed engine surfaces" summary="The check remains reachable while broader engine actions stay closed.">
        <CardGrid cards={engineScopeCards} onNavigate={onNavigate} onEngineCheck={onEngineCheck} />
      </DisclosurePanel>
    </div>
  );
}