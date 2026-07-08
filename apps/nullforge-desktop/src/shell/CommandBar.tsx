import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

export function CommandBar({ onRunEngineCheck, onOpenSettings, isEngineRunning }: { onRunEngineCheck: () => void; onOpenSettings: () => void; isEngineRunning: boolean }) {
  return (
    <header className="command-bar">
      <div className="command-search" role="search" aria-label="Command search">
        <span className="command-search__glass" aria-hidden="true" />
        <span>Command or search</span>
        <kbd>Ctrl K</kbd>
      </div>
      <div className="state-cluster" aria-label="App state">
        <Badge label="No workspace selected" tone="closed" />
        <Badge label="Local only" tone="neutral" />
        <button type="button" className="text-button" onClick={onRunEngineCheck} disabled={isEngineRunning}>
          {isEngineRunning ? "Checking" : "Engine check"}
        </button>
      </div>
      <Button variant="secondary" onClick={onOpenSettings}>Settings</Button>
    </header>
  );
}