import type { PageId, ThemeId } from "../data/appModel";
import { Button } from "../ui/Button";
import { StatusChip } from "../ui/StatusChip";
import { SettingsPopover } from "./SettingsPopover";

export function TopCommandBar({
  onNavigate,
  settingsOpen,
  onToggleSettings,
  theme,
  onThemeChange
}: {
  onNavigate: (page: PageId) => void;
  settingsOpen: boolean;
  onToggleSettings: () => void;
  theme: ThemeId;
  onThemeChange: (theme: ThemeId) => void;
}) {
  return (
    <header className="top-command-bar">
      <div className="command-box" aria-label="Command search">
        <span className="command-box__icon" aria-hidden="true" />
        <span>Command or search</span>
        <kbd>Ctrl K</kbd>
      </div>
      <div className="top-state" aria-label="Current local state">
        <StatusChip status="No workspace selected" tone="blocked" />
        <StatusChip status="No package yet" tone="pending" />
        <button type="button" className="mini-button" onClick={() => onNavigate("engine")}>Engine check</button>
      </div>
      <div className="settings-wrap">
        <Button variant="secondary" onClick={onToggleSettings}>Settings</Button>
        {settingsOpen ? <SettingsPopover theme={theme} onThemeChange={onThemeChange} /> : null}
      </div>
    </header>
  );
}