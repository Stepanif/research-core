import type { ReactNode } from "react";

export function DisclosurePanel({
  eyebrow,
  title,
  summary,
  children,
  defaultOpen = false
}: {
  eyebrow?: string;
  title: string;
  summary: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details className="disclosure-panel" open={defaultOpen}>
      <summary>
        <span className="disclosure-copy">
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <strong>{title}</strong>
          <small>{summary}</small>
        </span>
        <span className="disclosure-control" aria-hidden="true" />
      </summary>
      <div className="disclosure-body">{children}</div>
    </details>
  );
}