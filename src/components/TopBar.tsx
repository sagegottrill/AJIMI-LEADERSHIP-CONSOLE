import React, { useState, useEffect } from 'react';
import { MapPin, Bell, Menu } from 'lucide-react';

interface TopBarProps {
  profileImage: string;
  onToggleSidebar: () => void;
}

export default function TopBar({ profileImage, onToggleSidebar }: TopBarProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [notifications] = useState(7);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button 
          onClick={onToggleSidebar} 
          className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 p-2 rounded-lg transition-all"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-2 bg-emerald-50 px-3 py-2 rounded-lg border border-emerald-200">
          <MapPin className="w-5 h-5 text-emerald-600" />
          <span className="font-semibold text-gray-800">Kaga LGA</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="text-right hidden md:block">
          <div className="text-sm font-semibold text-gray-900">{formatTime(currentTime)}</div>
          <div className="text-xs text-gray-500">{formatDate(currentTime)}</div>
        </div>
        
        <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors group">
          <Bell className="w-6 h-6 text-gray-600 group-hover:text-emerald-600 transition-colors" />
          {notifications > 0 && (
            <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold animate-pulse">
              {notifications}
            </span>
          )}
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
          <img 
            src={profileImage} 
            alt="Engr. Ajimi" 
            className="w-10 h-10 rounded-full object-cover border-2 border-emerald-600 shadow-md hover:scale-110 transition-transform cursor-pointer" 
          />
          <div className="hidden lg:block">
            <div className="text-sm font-bold text-gray-900">Engr. Ajimi Lawan</div>
            <div className="text-xs text-gray-500">Chairman, Kaga LGA</div>
          </div>
        </div>
      </div>
    </div>
  );
}
