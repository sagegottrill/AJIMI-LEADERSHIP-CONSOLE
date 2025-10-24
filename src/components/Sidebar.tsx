import React from 'react';
import { LayoutDashboard, Megaphone, MessageSquare, FolderKanban, Database, FileText, Settings, Landmark } from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  isOpen: boolean;
}

export default function Sidebar({ activeSection, onSectionChange, isOpen }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard },
    { id: 'campaigns', label: 'Campaigns', Icon: Megaphone },
    { id: 'engagement', label: 'Engagement', Icon: MessageSquare },
    { id: 'programs', label: 'Programs', Icon: FolderKanban },
    { id: 'localdata', label: 'Local Data', Icon: Database },
    { id: 'reports', label: 'Reports', Icon: FileText },
    { id: 'settings', label: 'Settings', Icon: Settings }
  ];

  return (
    <div className={`${isOpen ? 'w-64' : 'w-20'} bg-[#1B4332] text-white h-screen fixed left-0 top-0 transition-all duration-300 z-40 shadow-2xl`}>
      <div className="p-6 border-b border-emerald-700">
        <div className="flex items-center gap-3">
          <Landmark className="w-8 h-8 text-emerald-400 flex-shrink-0" />
          {isOpen && (
            <div>
              <h2 className="font-bold text-lg">AJIMI CONSOLE</h2>
              <p className="text-xs text-emerald-300">Kaga LGA</p>
            </div>
          )}
        </div>
      </div>
      <nav className="mt-4 px-2">
        {menuItems.map(item => (
          <button
            key={item.id}
            onClick={() => onSectionChange(item.id)}
            className={`w-full flex items-center gap-4 px-4 py-3 mb-1 rounded-lg transition-all duration-200 ${
              activeSection === item.id 
                ? 'bg-emerald-600 text-white shadow-lg scale-105' 
                : 'hover:bg-emerald-800 hover:translate-x-1'
            }`}
            title={!isOpen ? item.label : ''}
          >
            <item.Icon className="w-5 h-5 flex-shrink-0" />
            {isOpen && <span className="font-medium text-sm">{item.label}</span>}
          </button>
        ))}
      </nav>
    </div>
  );
}
