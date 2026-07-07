import { profileRows } from "../data/appModel";
import { StatusChip } from "../ui/StatusChip";

export function ResearchProfileDock() {
  return (
    <details className="profile-dock">
      <summary>
        <span>
          <strong>Research Profile</strong>
          <small>No workspace selected</small>
        </span>
        <StatusChip status="Closed" tone="neutral" />
      </summary>
      <div className="profile-dock__body">
        {profileRows.map((row) => (
          <div className="profile-row" key={row.label}>
            <span>{row.label}</span>
            <strong className={"tone-" + row.tone}>{row.value}</strong>
          </div>
        ))}
      </div>
    </details>
  );
}