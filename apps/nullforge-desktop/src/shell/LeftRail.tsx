import { NullForgeLogo } from "../brand/NullForgeLogo";
import { navPages, type PageId } from "../data/appModel";
import { ResearchProfileDock } from "./ResearchProfileDock";

export function LeftRail({ activePage, onNavigate }: { activePage: PageId; onNavigate: (page: PageId) => void }) {
  return (
    <aside className="left-rail" aria-label="NullForge navigation">
      <div className="rail-brand">
        <NullForgeLogo />
      </div>
      <nav className="rail-nav" aria-label="Workbench pages">
        {navPages.map((page) => (
          <button
            type="button"
            key={page.id}
            className={page.id === activePage ? "rail-nav__item rail-nav__item--active" : "rail-nav__item"}
            aria-current={page.id === activePage ? "page" : undefined}
            onClick={() => onNavigate(page.id)}
          >
            <span>{page.label}</span>
            {page.id === activePage ? <small>{page.status}</small> : null}
          </button>
        ))}
      </nav>
      <div className="rail-spacer" />
      <ResearchProfileDock />
    </aside>
  );
}