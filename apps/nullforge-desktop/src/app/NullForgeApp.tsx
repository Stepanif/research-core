import { invoke } from "@tauri-apps/api/core";
import { useEffect, useMemo, useState } from "react";
import { getStoredTheme, navigation, type BridgeSmokeResponse, type PageId, type ThemeId } from "./appState";
import { DataPage } from "../pages/DataPage";
import { EnginePage } from "../pages/EnginePage";
import { EvidencePage } from "../pages/EvidencePage";
import { HomePage } from "../pages/HomePage";
import { LogicPage } from "../pages/LogicPage";
import { ReadinessPage } from "../pages/ReadinessPage";
import { ReplayPage } from "../pages/ReplayPage";
import { ShellLayout } from "../shell/ShellLayout";

export function NullForgeApp() {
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

  const activeLabel = useMemo(() => navigation.find((item) => item.id === activePage)?.label ?? "Home", [activePage]);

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
    if (activePage === "home") return <HomePage onNavigate={setActivePage} onRunEngineCheck={runEngineCheck} />;
    if (activePage === "data") return <DataPage />;
    if (activePage === "logic") return <LogicPage />;
    if (activePage === "replay") return <ReplayPage />;
    if (activePage === "evidence") return <EvidencePage />;
    if (activePage === "engine") {
      return <EnginePage result={result} invokeError={invokeError} isRunning={isRunning} onRunEngineCheck={runEngineCheck} />;
    }
    return <ReadinessPage />;
  }

  return (
    <ShellLayout
      activePage={activePage}
      isEngineRunning={isRunning}
      settingsOpen={settingsOpen}
      theme={theme}
      onNavigate={setActivePage}
      onRunEngineCheck={runEngineCheck}
      onOpenSettings={() => setSettingsOpen(true)}
      onCloseSettings={() => setSettingsOpen(false)}
      onThemeChange={setTheme}
    >
      <div className="screen-reader-title" aria-live="polite">{activeLabel}</div>
      {renderPage()}
    </ShellLayout>
  );
}