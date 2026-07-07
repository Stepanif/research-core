import { invoke } from "@tauri-apps/api/core";
import { useEffect, useMemo, useState } from "react";
import { getStoredTheme, navPages, type BridgeSmokeResponse, type PageId, type ThemeId } from "../data/appModel";
import { DataPage } from "../pages/DataPage";
import { EnginePage } from "../pages/EnginePage";
import { EvidencePage } from "../pages/EvidencePage";
import { HomePage } from "../pages/HomePage";
import { LogicPage } from "../pages/LogicPage";
import { ReadinessPage } from "../pages/ReadinessPage";
import { ReplayPage } from "../pages/ReplayPage";
import { LeftRail } from "./LeftRail";
import { RightContextPanel } from "./RightContextPanel";
import { TopCommandBar } from "./TopCommandBar";

export function AppShell() {
  const [theme, setTheme] = useState<ThemeId>(() => getStoredTheme());
  const [activePage, setActivePage] = useState<PageId>("home");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [result, setResult] = useState<BridgeSmokeResponse | null>(null);
  const [invokeError, setInvokeError] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("nullforge-theme", theme);
  }, [theme]);

  const active = useMemo(() => navPages.find((page) => page.id === activePage) ?? navPages[0], [activePage]);

  async function runEngineCheck() {
    setIsRunning(true);
    setInvokeError(null);
    try {
      setResult(await invoke<BridgeSmokeResponse>("run_engine_cli_help_smoke"));
    } catch (error) {
      setInvokeError(error instanceof Error ? error.message : String(error));
    } finally {
      setIsRunning(false);
    }
  }

  function renderPage() {
    if (activePage === "home") return <HomePage page={active} onNavigate={setActivePage} />;
    if (activePage === "data") return <DataPage page={active} onNavigate={setActivePage} />;
    if (activePage === "logic") return <LogicPage page={active} onNavigate={setActivePage} />;
    if (activePage === "replay") return <ReplayPage page={active} onNavigate={setActivePage} />;
    if (activePage === "evidence") return <EvidencePage page={active} onNavigate={setActivePage} />;
    if (activePage === "engine") {
      return (
        <EnginePage
          page={active}
          result={result}
          invokeError={invokeError}
          isRunning={isRunning}
          onEngineCheck={runEngineCheck}
          onNavigate={setActivePage}
        />
      );
    }
    return <ReadinessPage page={active} onNavigate={setActivePage} />;
  }

  return (
    <main className="app-frame">
      <LeftRail activePage={activePage} onNavigate={setActivePage} />
      <section className="workbench-shell">
        <TopCommandBar
          onNavigate={setActivePage}
          settingsOpen={settingsOpen}
          onToggleSettings={() => setSettingsOpen((open) => !open)}
          theme={theme}
          onThemeChange={setTheme}
        />
        <section className="workspace-layout" aria-label={active.label + " page"}>
          <div className="workspace-layout__main">{renderPage()}</div>
          <RightContextPanel activePage={activePage} />
        </section>
      </section>
    </main>
  );
}