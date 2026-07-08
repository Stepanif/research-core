import { themeOptions, type ThemeId } from "../app/appState";
import { Button } from "../ui/Button";

export function SettingsDialog({
  open,
  theme,
  onClose,
  onThemeChange
}: {
  open: boolean;
  theme: ThemeId;
  onClose: () => void;
  onThemeChange: (theme: ThemeId) => void;
}) {
  if (!open) return null;

  return (
    <div className="settings-layer" role="presentation">
      <section className="settings-dialog" role="dialog" aria-modal="true" aria-labelledby="settings-title">
        <div className="settings-dialog__header">
          <div>
            <span className="eyebrow">Settings</span>
            <h2 id="settings-title">Appearance</h2>
          </div>
          <Button variant="quiet" onClick={onClose}>Close</Button>
        </div>
        <div className="theme-list" role="radiogroup" aria-label="Appearance theme">
          {themeOptions.map((option) => (
            <button
              type="button"
              key={option.id}
              className={option.id === theme ? "theme-option theme-option--active" : "theme-option"}
              role="radio"
              aria-checked={option.id === theme}
              onClick={() => onThemeChange(option.id)}
            >
              <span className={"theme-option__swatch theme-option__swatch--" + option.id} aria-hidden="true" />
              <span>
                <strong>{option.label}</strong>
                <small>{option.detail}</small>
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}