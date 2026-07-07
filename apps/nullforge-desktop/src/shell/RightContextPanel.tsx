import { navPages, pageContexts, type PageId } from "../data/appModel";
import { StatusChip } from "../ui/StatusChip";

export function RightContextPanel({ activePage }: { activePage: PageId }) {
  const page = navPages.find((item) => item.id === activePage) ?? navPages[0];
  const context = pageContexts[page.id];

  return (
    <aside className="right-context" aria-label="Page context">
      <div className="right-context__header">
        <span className="eyebrow">Context</span>
        <StatusChip status={page.status} tone={page.tone} />
      </div>
      <h2>{context.title}</h2>
      <p>{context.body}</p>
      <dl className="context-facts">
        <div>
          <dt>Next</dt>
          <dd>{context.next}</dd>
        </div>
        <div>
          <dt>Surface</dt>
          <dd>{page.label}</dd>
        </div>
      </dl>
      <details className="context-details">
        <summary>Local boundaries</summary>
        <ul>
          {context.boundaries.map((boundary) => <li key={boundary}>{boundary}</li>)}
        </ul>
      </details>
    </aside>
  );
}