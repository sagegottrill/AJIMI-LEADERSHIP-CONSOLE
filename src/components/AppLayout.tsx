import React, { useState } from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import DashboardOverview from './DashboardOverview';
import CampaignsSection from './CampaignsSection';
import EngagementSection from './EngagementSection';
import ProgramsSection from './ProgramsSection';
import LocalDataSection from './LocalDataSection';
import ReportsSection from './ReportsSection';
import SettingsSection from './SettingsSection';

export default function AppLayout() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const profileImage = 'https://d64gsuwffb70l.cloudfront.net/68fb44755bf8f54e99a0808b_1761297580658_52390558.webp';
  const emblem = 'https://d64gsuwffb70l.cloudfront.net/68fb44755bf8f54e99a0808b_1761297581401_a5063d71.webp';

  const renderSection = () => {
    switch(activeSection) {
      case 'dashboard': return <DashboardOverview />;
      case 'campaigns': return <CampaignsSection />;
      case 'engagement': return <EngagementSection />;
      case 'programs': return <ProgramsSection />;
      case 'localdata': return <LocalDataSection />;
      case 'reports': return <ReportsSection />;
      case 'settings': return <SettingsSection />;
      default: return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar 
        activeSection={activeSection} 
        onSectionChange={setActiveSection}
        isOpen={sidebarOpen}
      />
      
      <div className={`${sidebarOpen ? 'ml-64' : 'ml-20'} transition-all duration-300`}>
        <TopBar 
          profileImage={profileImage}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />
        
        <main className="p-6 lg:p-8 min-h-[calc(100vh-4rem)]">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-emerald-700 via-emerald-800 to-emerald-900 rounded-xl p-6 lg:p-8 mb-6 lg:mb-8 text-white shadow-xl border border-emerald-600">
            <div className="flex items-center gap-4 lg:gap-6">
              <img 
                src={emblem} 
                alt="Kaga LGA Emblem" 
                className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-white p-2 shadow-lg" 
              />
              <div className="flex-1">
                <h1 className="text-2xl lg:text-4xl font-bold mb-1 lg:mb-2">AJIMI LEADERSHIP CONSOLE</h1>
                <p className="text-emerald-100 text-sm lg:text-lg font-medium">KAGA LOCAL GOVERNMENT • OFFICE OF THE CHAIRMAN</p>
                <p className="text-emerald-200 text-xs lg:text-sm mt-1 lg:mt-2">Real-time Monitoring & Analytics Platform • Est. 2024</p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="animate-fadeIn">
            {renderSection()}
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-200 bg-white py-6 px-6 lg:px-8">
          <div className="flex items-center justify-center">
            <p className="text-sm text-gray-600">
              © {new Date().getFullYear()} Orivon Edge. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
