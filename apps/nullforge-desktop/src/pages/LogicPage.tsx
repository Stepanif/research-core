import { Badge } from "../ui/Badge";
import { Disclosure } from "../ui/Disclosure";
import { Panel } from "../ui/Panel";
import { PageCanvas } from "./PageCanvas";

const logicPath = [
  { label: "Idea", state: "Empty" },
  { label: "Controls", state: "Required" },
  { label: "Test plan", state: "Unavailable" },
  { label: "Artifacts", state: "Waiting" }
];

export function LogicPage() {
  return (
    <PageCanvas page="logic">
      <Panel variant="glass" className="logic-composer">
        <div>
          <span className="eyebrow">Logic path</span>
          <h2>No research idea is active.</h2>
          <p>The page shows structure without opening generation, compile, or runtime behavior.</p>
        </div>
        <div className="logic-path" aria-label="Logic structure">
          {logicPath.map((item) => (
            <article className="logic-path__node" key={item.label}>
              <strong>{item.label}</strong>
              <span>{item.state}</span>
            </article>
          ))}
        </div>
      </Panel>
      <Disclosure title="Builder requirements" summary="Creation, compile, and execution remain unavailable until prior context exists.">
        <div className="requirement-list">
          <article className="requirement-row">
            <div><strong>Workspace and data context</strong><p>Logic needs accepted local context before a card can be created.</p></div>
            <Badge label="Required" tone="waiting" />
          </article>
          <article className="requirement-row">
            <div><strong>Compiler path</strong><p>Compile and test-plan actions are intentionally closed in this shell.</p></div>
            <Badge label="Not connected" tone="closed" />
          </article>
        </div>
      </Disclosure>
    </PageCanvas>
  );
}