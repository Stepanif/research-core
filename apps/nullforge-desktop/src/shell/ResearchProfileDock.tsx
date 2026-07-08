import { profileRows } from "../app/appState";
import { Badge } from "../ui/Badge";

export function ResearchProfileDock() {
  return (
    <details className="profile-dock">
      <summary>
        <span>
          <strong>Research Profile</strong>
          <small>No workspace selected</small>
        </span>
        <Badge label="Local" tone="neutral" />
      </summary>
      <div className="profile-dock__body">
        {profileRows.map((row) => (
          <article className="profile-line" key={row.label}>
            <div>
              <strong>{row.label}</strong>
              <p>{row.detail}</p>
            </div>
            <Badge label={row.state} tone={row.tone} />
          </article>
        ))}
      </div>
    </details>
  );
}