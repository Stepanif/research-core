import type { ReactNode } from "react";
import { navigation, type PageId, type ThemeId } from "../app/appState";
import { CommandBar } from "./CommandBar";
import { ContextDrawer } from "./ContextDrawer";
import { SettingsDialog } from "./SettingsDialog";
import { Sidebar } from "./Sidebar";

export function ShellLayout({
  activePage,
  children,
  isEngineRunning,
  settingsOpen,
  theme,
  onNavigate,
  onRunEngineCheck,
  onOpenSettings,
  onCloseSettings,
  onThemeChange
}: {
  activePage: PageId;
  children: ReactNode;
  isEngineRunning: boolean;
  settingsOpen: boolean;
  theme: ThemeId;
  onNavigate: (page: PageId) => void;
  onRunEngineCheck: () => void;
  onOpenSettings: () => void;
  onCloseSettings: () => void;
  onThemeChange: (theme: ThemeId) => void;
}) {
  return (
    <main className="app-shell">
      <Sidebar activePage={activePage} items={navigation} onNavigate={onNavigate} />
      <section className="product-stage">
        <CommandBar onRunEngineCheck={onRunEngineCheck} onOpenSettings={onOpenSettings} isEngineRunning={isEngineRunning} />
        <div className="stage-grid">
          <section className="stage-main" aria-label="Active page">
            {children}
          </section>
          <ContextDrawer activePage={activePage} />
        </div>
      </section>
      <SettingsDialog open={settingsOpen} theme={theme} onClose={onCloseSettings} onThemeChange={onThemeChange} />
    </main>
  );
}