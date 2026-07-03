import React, { useState } from 'react';
import { AppProvider, useApp } from './components/AppContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardPanel } from './components/DashboardPanel';
import { ClassesPanel } from './components/ClassesPanel';
import { StudentsPanel } from './components/StudentsPanel';
import { CoinManagementPanel } from './components/CoinManagementPanel';
import { MissionsPanel } from './components/MissionsPanel';
import { RewardsPanel } from './components/RewardsPanel';
import { LeaderboardPanel } from './components/LeaderboardPanel';
import { ReportsPanel } from './components/ReportsPanel';
import { AuditLogPanel } from './components/AuditLogPanel';
import { SettingsPanel } from './components/SettingsPanel';
import { GiveCoinModal } from './components/GiveCoinModal';
import { CreateMissionModal } from './components/CreateMissionModal';

function MainAppContent() {
  const { activeTab } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Modals state
  const [isGiveCoinOpen, setIsGiveCoinOpen] = useState(false);
  const [isGiveCoinDeduct, setIsGiveCoinDeduct] = useState(false);
  const [isCreateMissionOpen, setIsCreateMissionOpen] = useState(false);

  // Render the appropriate panel based on activeTab
  const renderActivePanel = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardPanel
            onOpenGiveCoin={() => {
              setIsGiveCoinDeduct(false);
              setIsGiveCoinOpen(true);
            }}
            onOpenCreateMission={() => setIsCreateMissionOpen(true)}
            onOpenGiveCoinDeduct={() => {
              setIsGiveCoinDeduct(true);
              setIsGiveCoinOpen(true);
            }}
          />
        );
      case 'classes':
        return <ClassesPanel />;
      case 'students':
        return <StudentsPanel />;
      case 'coin-management':
        return <CoinManagementPanel />;
      case 'missions':
        return <MissionsPanel />;
      case 'rewards':
        return <RewardsPanel />;
      case 'leaderboard':
        return <LeaderboardPanel />;
      case 'reports':
        return <ReportsPanel />;
      case 'audit-log':
        return <AuditLogPanel />;
      case 'settings':
        return <SettingsPanel />;
      default:
        return (
          <DashboardPanel
            onOpenGiveCoin={() => {
              setIsGiveCoinDeduct(false);
              setIsGiveCoinOpen(true);
            }}
            onOpenCreateMission={() => setIsCreateMissionOpen(true)}
            onOpenGiveCoinDeduct={() => {
              setIsGiveCoinDeduct(true);
              setIsGiveCoinOpen(true);
            }}
          />
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-background text-on-background antialiased font-sans">
      {/* Sidebar navigation */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Container */}
      <div className="flex flex-1 flex-col md:pl-72 min-w-0">
        {/* Top Navbar */}
        <Header onMenuOpen={() => setSidebarOpen(true)} />

        {/* Dynamic Panel Content container */}
        <main className="flex-1 p-6 md:p-12 overflow-y-auto max-w-7xl w-full mx-auto">
          {renderActivePanel()}
        </main>
      </div>

      {/* Interactive Modals */}
      {isGiveCoinOpen && (
        <GiveCoinModal
          isOpen={isGiveCoinOpen}
          onClose={() => setIsGiveCoinOpen(false)}
        />
      )}

      {isCreateMissionOpen && (
        <CreateMissionModal
          isOpen={isCreateMissionOpen}
          onClose={() => setIsCreateMissionOpen(false)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
