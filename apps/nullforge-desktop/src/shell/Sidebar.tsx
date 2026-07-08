import { NullForgeBrand } from "../brand/NullForgeBrand";
import type { NavItem, PageId } from "../app/appState";
import { ResearchProfileDock } from "./ResearchProfileDock";

export function Sidebar({ activePage, items, onNavigate }: { activePage: PageId; items: NavItem[]; onNavigate: (page: PageId) => void }) {
  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <div className="sidebar__brand">
        <NullForgeBrand />
      </div>
      <nav className="sidebar-nav" aria-label="NullForge sections">
        {items.map((item) => (
          <button
            type="button"
            key={item.id}
            className={item.id === activePage ? "sidebar-nav__item sidebar-nav__item--active" : "sidebar-nav__item"}
            aria-current={item.id === activePage ? "page" : undefined}
            onClick={() => onNavigate(item.id)}
          >
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar__fill" />
      <ResearchProfileDock />
    </aside>
  );
}