import { themeOptions, type ThemeId } from "../data/appModel";

export function SettingsPopover({ theme, onThemeChange }: { theme: ThemeId; onThemeChange: (theme: ThemeId) => void }) {
  return (
    <section className="settings-popover" aria-label="Settings">
      <div className="settings-popover__heading">
        <span className="eyebrow">Settings</span>
        <h2>Appearance</h2>
      </div>
      <div className="theme-choice-list" role="radiogroup" aria-label="Appearance theme">
        {themeOptions.map((option) => (
          <button
            type="button"
            key={option.id}
            className={option.id === theme ? "theme-choice theme-choice--active" : "theme-choice"}
            role="radio"
            aria-checked={option.id === theme}
            onClick={() => onThemeChange(option.id)}
          >
            <span className={"theme-swatch theme-swatch--" + option.id} aria-hidden="true" />
            <span>
              <strong>{option.label}</strong>
              <small>{option.detail}</small>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}