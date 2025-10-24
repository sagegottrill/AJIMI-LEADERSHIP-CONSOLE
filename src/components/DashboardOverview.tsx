import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { TrendingUp, TrendingDown, Users, Target, CheckCircle, Calendar, Droplets, AlertTriangle, DollarSign, Heart } from 'lucide-react';

export default function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* Executive Overview - "Five-Second Rule" Dashboard */}
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-900">AJIMI LEADERSHIP CONSOLE</h2>
        <p className="text-sm text-gray-600">Strategic Data Blueprint for Kaga LGA Governance (2024–2028)</p>
      </div>

      {/* Top Stats Cards - Core KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1 - Population & Citizens */}
        <Card className="p-6 bg-white border-0 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <div className="space-y-1">
            <p className="text-sm text-gray-500 font-medium">LGA Population</p>
            <p className="text-3xl font-bold text-gray-900">89,996</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs text-blue-600 font-semibold">2,800 sq km</span>
              <span className="text-xs text-gray-400">Kaga LGA Area</span>
            </div>
          </div>
        </Card>

        {/* Card 2 - Citizen Approval Index */}
        <Card className="p-6 bg-white border-0 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-emerald-100 rounded-lg">
              <Target className="w-6 h-6 text-emerald-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <div className="space-y-1">
            <p className="text-sm text-gray-500 font-medium">Citizen Approval Index</p>
            <p className="text-3xl font-bold text-gray-900">75%</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs text-green-600 font-semibold">+8.2%</span>
              <span className="text-xs text-gray-400">Target: 70%</span>
            </div>
          </div>
        </Card>

        {/* Card 3 - WASH Coverage Critical */}
        <Card className="p-6 bg-white border-0 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-100 rounded-lg">
              <Droplets className="w-6 h-6 text-orange-600" />
            </div>
            <AlertTriangle className="w-5 h-5 text-red-500" />
          </div>
          <div className="space-y-1">
            <p className="text-sm text-gray-500 font-medium">WASH Coverage</p>
            <p className="text-3xl font-bold text-gray-900">42%</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs text-red-600 font-semibold">Critical Level</span>
              <span className="text-xs text-gray-400">Target: 80%</span>
            </div>
          </div>
        </Card>

        {/* Card 4 - IGR Collection */}
        <Card className="p-6 bg-white border-0 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-purple-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <div className="space-y-1">
            <p className="text-sm text-gray-500 font-medium">Monthly IGR</p>
            <p className="text-3xl font-bold text-gray-900">₦4.2M</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs text-green-600 font-semibold">+16.4%</span>
              <span className="text-xs text-gray-400">vs last month</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Development Programs */}
        <div className="lg:col-span-2 space-y-6">
          {/* Module Scorecards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Total Development Projects Card */}
            <Card className="p-6 bg-gradient-to-br from-emerald-600 to-emerald-700 border-0 shadow-md text-white">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-emerald-100 text-sm mb-2">Development Projects (LGDP)</p>
                  <p className="text-5xl font-bold">37</p>
                </div>
                <div className="p-3 bg-white/20 rounded-full">
                  <CheckCircle className="w-6 h-6" />
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4">
                <div className="p-1 bg-white/20 rounded">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <span className="text-sm text-emerald-50">5 new projects initiated</span>
              </div>
            </Card>

            {/* Module Performance Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4 bg-white border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <div className="w-5 h-5 text-green-600 font-bold flex items-center justify-center">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-1">18</p>
                <p className="text-xs text-gray-500">Completed Projects</p>
                <p className="text-xs text-green-600 font-semibold mt-1">48.6% completion rate</p>
              </Card>

              <Card className="p-4 bg-white border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <div className="w-5 h-5 text-blue-600 font-bold flex items-center justify-center">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-1">14</p>
                <p className="text-xs text-gray-500">Active Projects</p>
                <p className="text-xs text-blue-600 font-semibold mt-1">On schedule</p>
              </Card>

              <Card className="p-4 bg-white border border-gray-200 shadow-sm col-span-2">
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <div className="w-5 h-5 text-orange-600 font-bold flex items-center justify-center">
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-1">5</p>
                <p className="text-xs text-gray-500">Pending/Delayed Projects</p>
                <p className="text-xs text-orange-600 font-semibold mt-1">Requires intervention</p>
              </Card>
            </div>
          </div>

          {/* Budget Implementation by COFOG */}
          <Card className="p-6 bg-white border-0 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Budget Implementation (COFOG Classification)</h3>
              <div className="flex gap-2">
                <Badge variant="outline" className="text-xs">Q1</Badge>
                <Badge variant="outline" className="text-xs">Q2</Badge>
                <Badge variant="outline" className="text-xs bg-emerald-50 text-emerald-700 border-emerald-200">Q3</Badge>
              </div>
            </div>
            <div className="flex items-end justify-around h-48 border-b border-l border-gray-200 pb-4 pl-4">
              {/* Bar Chart - Budget Execution */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-lg" style={{ height: '165px' }}></div>
                <span className="text-xs text-gray-500 font-semibold">Health</span>
                <span className="text-xs text-gray-400">82%</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-lg" style={{ height: '145px' }}></div>
                <span className="text-xs text-gray-500 font-semibold">Education</span>
                <span className="text-xs text-gray-400">72%</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 bg-gradient-to-t from-purple-600 to-purple-400 rounded-t-lg" style={{ height: '120px' }}></div>
                <span className="text-xs text-gray-500 font-semibold">WASH</span>
                <span className="text-xs text-gray-400">60%</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 bg-gradient-to-t from-orange-600 to-orange-400 rounded-t-lg" style={{ height: '90px' }}></div>
                <span className="text-xs text-gray-500 font-semibold">Security</span>
                <span className="text-xs text-gray-400">45%</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-t-lg" style={{ height: '155px' }}></div>
                <span className="text-xs text-gray-500 font-semibold">Agric</span>
                <span className="text-xs text-gray-400">77%</span>
              </div>
            </div>
          </Card>

          {/* Critical Ward Monitoring */}
          <Card className="p-6 bg-white border-0 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Ward Performance & Political Vulnerability</h3>
              <Button variant="outline" size="sm" className="text-xs">View All Wards</Button>
            </div>
            <div className="space-y-3">
              {[
                { ward: 'Benisheikh (Ward 01)', cai: 75, status: 'Medium', project: 'Water System Rehabilitation', color: 'bg-yellow-100 text-yellow-700', icon: Droplets },
                { ward: 'Mainok (Ward 09)', cai: 60, status: 'High Risk', project: 'IDP Resettlement Support', color: 'bg-red-100 text-red-700', icon: AlertTriangle },
                { ward: 'Ngamdu (Ward 11)', cai: 65, status: 'Medium-High', project: 'Security Infrastructure', color: 'bg-orange-100 text-orange-700', icon: AlertTriangle },
                { ward: 'Galangi (Ward 04)', cai: 82, status: 'Stable', project: 'Primary Healthcare Center', color: 'bg-green-100 text-green-700', icon: Heart }
              ].map((ward, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-emerald-100 rounded-lg">
                      <ward.icon className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{ward.ward}</p>
                      <p className="text-xs text-gray-500">{ward.project}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className={`${ward.color} border-0 text-xs mb-1`}>{ward.status}</Badge>
                    <p className="text-xs text-gray-600">CAI: <span className="font-bold">{ward.cai}%</span></p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Column - Real-Time Monitoring & Alerts */}
        <div className="space-y-6">
          {/* Security & Operational Accessibility */}
          <Card className="p-6 bg-white border-0 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Security Alerts</h3>
            </div>
            <div className="space-y-3">
              {[
                { title: 'Maiduguri-Damaturu Road', status: 'Open', time: 'Last checked: 2 hours ago', severity: 'low', Icon: CheckCircle },
                { title: 'Benisheikh Checkpoint', status: 'Operational', time: 'Active monitoring', severity: 'low', Icon: CheckCircle },
                { title: 'Mainok Ward NSAG Alert', status: 'Elevated Risk', time: '6 hours ago', severity: 'high', Icon: AlertTriangle },
                { title: 'Ngamdu Settlement Stability', status: 'Monitoring', time: 'Continuous', severity: 'medium', Icon: Target },
                { title: 'IDP Movement: Galangi', status: '692 displaced', time: 'Yesterday', severity: 'high', Icon: Users }
              ].map((alert, idx) => (
                <div key={idx} className={`flex items-start gap-3 p-3 rounded-lg transition-colors cursor-pointer ${
                  alert.severity === 'high' ? 'bg-red-50 hover:bg-red-100' :
                  alert.severity === 'medium' ? 'bg-yellow-50 hover:bg-yellow-100' :
                  'bg-green-50 hover:bg-green-100'
                }`}>
                  <div className={`p-2 rounded-lg ${
                    alert.severity === 'high' ? 'bg-red-100' :
                    alert.severity === 'medium' ? 'bg-yellow-100' :
                    'bg-green-100'
                  }`}>
                    <alert.Icon className={`w-4 h-4 ${
                      alert.severity === 'high' ? 'text-red-600' :
                      alert.severity === 'medium' ? 'text-yellow-600' :
                      'text-green-600'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{alert.title}</p>
                    <p className="text-xs text-gray-600 mt-0.5">{alert.status}</p>
                    <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Budget Implementation Progress */}
          <Card className="p-6 bg-white border-0 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Budget Implementation Rate</h3>
            <div className="relative pt-12">
              {/* Circular Progress */}
              <div className="w-48 h-48 mx-auto relative">
                <svg className="transform -rotate-90 w-48 h-48">
                  <circle
                    cx="96"
                    cy="96"
                    r="80"
                    stroke="#e5e7eb"
                    strokeWidth="16"
                    fill="none"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="80"
                    stroke="#10b981"
                    strokeWidth="16"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 80 * 0.68} ${2 * Math.PI * 80}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-gray-900">68%</p>
                    <p className="text-sm text-gray-500 mt-1">Q3 2025</p>
                  </div>
                </div>
              </div>
              
              {/* Budget Breakdown */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                    <span className="text-gray-600">Social Sector (COFOG)</span>
                  </div>
                  <span className="font-semibold text-gray-900">₦245M (72%)</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-600">Economic Services</span>
                  </div>
                  <span className="font-semibold text-gray-900">₦89M (64%)</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span className="text-gray-600">Administration</span>
                  </div>
                  <span className="font-semibold text-gray-900">₦52M (58%)</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Grievance Redressal Mechanism */}
          <Card className="p-6 bg-gradient-to-br from-emerald-700 to-emerald-900 border-0 shadow-md text-white">
            <h3 className="text-lg font-semibold mb-4">Grievance Redressal Mechanism (GRM)</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/20">
                <div>
                  <p className="text-2xl font-bold">234</p>
                  <p className="text-sm text-emerald-100">Total Submissions</p>
                </div>
                <div className="p-3 bg-white/20 rounded-lg">
                  <CheckCircle className="w-6 h-6" />
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-emerald-100">Resolved (30 days)</span>
                  <span className="font-bold">187 (80%)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-emerald-100">Pending Review</span>
                  <span className="font-bold">32 (14%)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-emerald-100">GBV/SEA (Confidential)</span>
                  <span className="font-bold">15 (6%)</span>
                </div>
              </div>
              <div className="pt-3 border-t border-white/20">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full" style={{ width: '80%' }}></div>
                  </div>
                  <span className="text-xs">80%</span>
                </div>
                <p className="text-xs text-emerald-100">Resolution Rate Target: 75%</p>
              </div>
              <Button className="w-full bg-white text-emerald-700 hover:bg-emerald-50 mt-4">
                View GRM Console
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
