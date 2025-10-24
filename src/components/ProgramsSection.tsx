import React, { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Heart, GraduationCap, Building2, Sprout, Droplets, Calendar, ArrowRight } from 'lucide-react';

export default function ProgramsSection() {
  const [selectedSector, setSelectedSector] = useState('all');

  const projects = [
    { id: 1, title: 'Primary Healthcare Centers', sector: 'Health', budget: 15000000, spent: 11700000, progress: 78, status: 'active', timeline: 'Q4 2025' },
    { id: 2, title: 'School Renovation Program', sector: 'Education', budget: 22000000, spent: 14300000, progress: 65, status: 'active', timeline: 'Q1 2026' },
    { id: 3, title: 'Road Network Expansion', sector: 'Infrastructure', budget: 45000000, spent: 36900000, progress: 82, status: 'active', timeline: 'Q4 2025' },
    { id: 4, title: 'Agricultural Extension Services', sector: 'Agriculture', budget: 8500000, spent: 6035000, progress: 71, status: 'active', timeline: 'Q2 2026' },
    { id: 5, title: 'Water Borehole Projects', sector: 'Water', budget: 12000000, spent: 10680000, progress: 89, status: 'active', timeline: 'Q4 2025' },
    { id: 6, title: 'Market Modernization', sector: 'Infrastructure', budget: 18000000, spent: 7200000, progress: 40, status: 'planning', timeline: 'Q3 2026' },
    { id: 7, title: 'Youth Skills Training', sector: 'Education', budget: 6000000, spent: 2400000, progress: 40, status: 'planning', timeline: 'Q2 2026' },
    { id: 8, title: 'Maternal Health Initiative', sector: 'Health', budget: 9500000, spent: 8550000, progress: 90, status: 'active', timeline: 'Q4 2025' }
  ];

  const sectorSummary = [
    { sector: 'Health', projects: 2, budget: 24500000, completion: 84, Icon: Heart, color: 'bg-red-100 text-red-600' },
    { sector: 'Education', projects: 2, budget: 28000000, completion: 53, Icon: GraduationCap, color: 'bg-blue-100 text-blue-600' },
    { sector: 'Infrastructure', projects: 2, budget: 63000000, completion: 61, Icon: Building2, color: 'bg-purple-100 text-purple-600' },
    { sector: 'Agriculture', projects: 1, budget: 8500000, completion: 71, Icon: Sprout, color: 'bg-green-100 text-green-600' },
    { sector: 'Water', projects: 1, budget: 12000000, completion: 89, Icon: Droplets, color: 'bg-cyan-100 text-cyan-600' }
  ];

  const filteredProjects = selectedSector === 'all' ? projects : projects.filter(p => p.sector === selectedSector);

  const getSectorIcon = (sector: string) => {
    const iconMap: { [key: string]: any } = {
      'Health': Heart,
      'Education': GraduationCap,
      'Infrastructure': Building2,
      'Agriculture': Sprout,
      'Water': Droplets
    };
    return iconMap[sector] || Building2;
  };

  const getSectorColor = (sector: string) => {
    const colorMap: { [key: string]: string } = {
      'Health': 'bg-red-100 text-red-600',
      'Education': 'bg-blue-100 text-blue-600',
      'Infrastructure': 'bg-purple-100 text-purple-600',
      'Agriculture': 'bg-green-100 text-green-600',
      'Water': 'bg-cyan-100 text-cyan-600'
    };
    return colorMap[sector] || 'bg-gray-100 text-gray-600';
  };

  const getStatusColor = (status: string) => {
    return status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Development Programs</h2>
        <select 
          value={selectedSector} 
          onChange={(e) => setSelectedSector(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
        >
          <option value="all">All Sectors</option>
          <option value="Health">Health</option>
          <option value="Education">Education</option>
          <option value="Infrastructure">Infrastructure</option>
          <option value="Agriculture">Agriculture</option>
          <option value="Water">Water</option>
        </select>
      </div>

      {/* Sector Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {sectorSummary.map(item => (
          <Card key={item.sector} className="p-5 border-0 shadow-sm hover:shadow-md transition-shadow">
            <div className={`p-3 ${item.color} rounded-lg w-fit mb-3`}>
              <item.Icon className="w-6 h-6" />
            </div>
            <div className="font-bold text-gray-900 mb-1">{item.sector}</div>
            <div className="text-sm text-gray-600 mb-2">{item.projects} projects</div>
            <div className="text-lg font-bold text-emerald-600">₦{(item.budget / 1000000).toFixed(1)}M</div>
            <div className="text-sm text-gray-600">{item.completion}% complete</div>
          </Card>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredProjects.map(project => {
          const IconComponent = getSectorIcon(project.sector);
          return (
            <Card key={project.id} className="p-6 border-0 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-2 ${getSectorColor(project.sector)} rounded-lg`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-gray-900">{project.title}</h3>
                </div>
                <Badge className={`${getStatusColor(project.status)} border-0`}>
                  {project.status}
                </Badge>
              </div>
              
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Progress</span>
                  <span className="font-semibold text-gray-900">{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-emerald-500 h-3 rounded-full transition-all" style={{ width: `${project.progress}%` }}></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <div className="text-xs text-gray-500 mb-1">Budget</div>
                  <div className="font-semibold text-gray-900">₦{(project.budget / 1000000).toFixed(1)}M</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Spent</div>
                  <div className="font-semibold text-gray-900">₦{(project.spent / 1000000).toFixed(1)}M</div>
                </div>
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>{project.timeline}</span>
                </div>
                <button className="flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-semibold text-sm">
                  View Details
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
