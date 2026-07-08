import type { ReactNode } from "react";
import type { PageId } from "../app/appState";
import { pageIntros } from "../app/appState";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Panel } from "../ui/Panel";

export function PageCanvas({
  page,
  children,
  onPrimary,
  onSecondary
}: {
  page: PageId;
  children: ReactNode;
  onPrimary?: () => void;
  onSecondary?: () => void;
}) {
  const intro = pageIntros[page];
  const disabled = intro.primaryState === "disabled";

  return (
    <div className="page-canvas">
      <Panel variant="hero" className="page-hero">
        <div className="page-hero__copy">
          <span className="eyebrow">{intro.eyebrow}</span>
          <h1>{intro.title}</h1>
          <p>{intro.summary}</p>
        </div>
        <aside className="hero-action" aria-label="Primary action">
          <Badge label={intro.status} tone={intro.tone} />
          <Button disabled={disabled} onClick={disabled ? undefined : onPrimary}>{intro.primary}</Button>
          {intro.secondary ? <Button variant="secondary" onClick={onSecondary}>{intro.secondary}</Button> : null}
        </aside>
      </Panel>
      {children}
    </div>
  );
}