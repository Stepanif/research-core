import type { BridgeSmokeResponse } from "../app/appState";
import { bridgeTone } from "../app/appState";
import { Badge } from "../ui/Badge";
import { Disclosure } from "../ui/Disclosure";
import { Panel } from "../ui/Panel";
import { PageCanvas } from "./PageCanvas";

export function EnginePage({
  result,
  invokeError,
  isRunning,
  onRunEngineCheck
}: {
  result: BridgeSmokeResponse | null;
  invokeError: string | null;
  isRunning: boolean;
  onRunEngineCheck: () => void;
}) {
  const status = isRunning ? "Checking" : result ? result.status : "Not checked";
  const tone = isRunning ? "waiting" : result ? bridgeTone(result.status) : "waiting";

  return (
    <PageCanvas page="engine" onPrimary={onRunEngineCheck}>
      <Panel variant="glass" className="engine-panel">
        <div>
          <span className="eyebrow">Availability check</span>
          <h2>{result ? "Latest check returned" : isRunning ? "Checking local engine" : "Engine check has not run"}</h2>
          <p>{result ? "The constrained bridge action returned a response." : "Use the primary action to check whether the local help surface can answer."}</p>
        </div>
        <div className="engine-meter">
          <Badge label={status} tone={tone} />
          {result ? <strong>{result.duration_ms} ms</strong> : <strong>Ready</strong>}
        </div>
      </Panel>
      {invokeError ? <p className="invoke-error">{invokeError}</p> : null}
      <Disclosure title="Bridge diagnostics" summary="Identifiers and output excerpts stay in secondary detail.">
        <dl className="diagnostic-grid">
          <div><dt>Command</dt><dd>engine.cli_help_smoke</dd></div>
          <div><dt>Bridge action</dt><dd>run_engine_cli_help_smoke</dd></div>
          <div><dt>Scope</dt><dd>Availability check only</dd></div>
          {result ? <div><dt>Bridge</dt><dd>{result.bridge_version}</dd></div> : null}
          {result ? <div><dt>Exit code</dt><dd>{result.exit_code ?? "n/a"}</dd></div> : null}
        </dl>
        {result ? (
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
        ) : null}
      </Disclosure>
    </PageCanvas>
  );
}