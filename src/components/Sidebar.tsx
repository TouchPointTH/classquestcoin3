import React from 'react';
import { useApp } from './AppContext';
import {
  LayoutDashboard,
  School,
  Users,
  Coins,
  ClipboardList,
  Trophy,
  Award,
  BarChart3,
  History,
  Settings,
  X
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { activeTab, setActiveTab } = useApp();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'classes', label: 'Classes', icon: School },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'coin-management', label: 'Coin Management', icon: Coins },
    { id: 'missions', label: 'Missions', icon: ClipboardList },
    { id: 'rewards', label: 'Rewards', icon: Trophy },
    { id: 'leaderboard', label: 'Leaderboard', icon: Award },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'audit-log', label: 'Audit Log', icon: History },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-outline-variant bg-surface-container-lowest shadow-sm transition-transform duration-300 md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header Branding */}
        <div className="flex h-16 items-center justify-between border-b border-outline-variant px-6">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-primary font-sans">
              ClassQuest Coin
            </h1>
            <p className="text-xs text-on-surface-variant font-medium">
              Academic Management
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-container md:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  onClose();
                }}
                className={`flex w-full items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'text-primary bg-surface-container border-r-4 border-primary'
                    : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
                }`}
              >
                <IconComponent className={`h-5 w-5 ${isActive ? 'fill-primary/10' : ''}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer Profile */}
        <div className="border-t border-outline-variant p-4">
          <div className="flex items-center gap-3">
            <img
              className="h-10 w-10 rounded-full object-cover ring-2 ring-primary/20"
              alt="Prof. Sarah Jenkins"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2824FfEL-q0WvIfODXCAACtCovMaQdD65Zgv_zoP84t89ELsyRu_XAZ07HMonU_v5aQ2URW3EtLfzAV10xD8BPxiVnBzUFfzeERXRxF8BQEDEKX7zf7jOOtByItdn6uySAvOgeDe_4R9Swc5MomScs9LtHaE8jhc9dWkO0FAwW-eECmzZ-Hv4XIytZqaX_vgdtPD8a9qkiQc8xKMa3XSNuFa7rZOOwOhtXY3guL2Je-bg8LCoKrym"
              referrerPolicy="no-referrer"
            />
            <div>
              <p className="text-sm font-semibold text-on-background">
                Prof. Sarah Jenkins
              </p>
              <p className="text-xs text-on-surface-variant font-medium">
                Computer Science
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
