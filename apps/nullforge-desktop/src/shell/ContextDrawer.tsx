import { contextNotes, pageIntros, type PageId } from "../app/appState";
import { Badge } from "../ui/Badge";

export function ContextDrawer({ activePage }: { activePage: PageId }) {
  const intro = pageIntros[activePage];
  const context = contextNotes[activePage];

  return (
    <aside className="context-drawer" aria-label="Page context">
      <div className="context-drawer__topline">
        <span className="eyebrow">Context</span>
        <Badge label={intro.status} tone={intro.tone} />
      </div>
      <h2>{context.title}</h2>
      <p>{context.body}</p>
      <div className="context-next">
        <span>Next</span>
        <strong>{context.next}</strong>
      </div>
      <details className="context-more">
        <summary>Local boundaries</summary>
        <ul>
          {context.details.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </details>
    </aside>
  );
}