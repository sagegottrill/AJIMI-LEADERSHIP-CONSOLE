import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Users, Vote, Home, Briefcase, DollarSign, BarChart3, ShoppingCart, BookOpen, Download, FileText } from 'lucide-react';

export default function LocalDataSection() {
  const [timeRange, setTimeRange] = useState('month');

  const metrics = [
    { label: 'Total Population', value: '287,456', change: '+2.3%', Icon: Users },
    { label: 'Registered Voters', value: '164,892', change: '+5.7%', Icon: Vote },
    { label: 'Households', value: '52,341', change: '+1.8%', Icon: Home },
    { label: 'Employment Rate', value: '68.4%', change: '+3.2%', Icon: Briefcase },
    { label: 'Monthly Revenue', value: '₦24.8M', change: '+8.1%', Icon: DollarSign },
    { label: 'Tax Collection', value: '₦18.2M', change: '+6.4%', Icon: BarChart3 },
    { label: 'Market Vendors', value: '3,847', change: '+4.1%', Icon: ShoppingCart },
    { label: 'School Enrollment', value: '42,156', change: '+7.9%', Icon: BookOpen }
  ];

  const wardData = [
    { ward: 'Kaga', population: 28450, revenue: 3200000, voters: 16234 },
    { ward: 'Azare', population: 26780, revenue: 2950000, voters: 15421 },
    { ward: 'Dankama', population: 24320, revenue: 2680000, voters: 14012 },
    { ward: 'Nguru', population: 23890, revenue: 2540000, voters: 13789 },
    { ward: 'Bulkachuwa', population: 22150, revenue: 2420000, voters: 12890 },
    { ward: 'Gwaram', population: 21340, revenue: 2310000, voters: 12456 },
    { ward: 'Garin Dogo', population: 20890, revenue: 2180000, voters: 11987 },
    { ward: 'Jarkasa', population: 19670, revenue: 2050000, voters: 11345 },
    { ward: 'Dogon Kawo', population: 18950, revenue: 1980000, voters: 10876 },
    { ward: 'Maimadi', population: 18230, revenue: 1890000, voters: 10543 },
    { ward: 'Shettimari', population: 17560, revenue: 1820000, voters: 10234 },
    { ward: 'Dagona', population: 16226, revenue: 1780000, voters: 9405 }
  ];

  const revenueBySource = [
    { source: 'Market Fees', amount: 8400000, percentage: 34 },
    { source: 'Property Tax', amount: 6200000, percentage: 25 },
    { source: 'Business Permits', amount: 4800000, percentage: 19 },
    { source: 'Vehicle Licensing', amount: 3200000, percentage: 13 },
    { source: 'Other Sources', amount: 2200000, percentage: 9 }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Local Government Data</h2>
        <select 
          value={timeRange} 
          onChange={(e) => setTimeRange(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
        >
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="quarter">This Quarter</option>
          <option value="year">This Year</option>
        </select>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {metrics.map((metric, idx) => (
          <Card key={idx} className="p-5 border-0 shadow-sm hover:shadow-md transition-shadow">
            <div className={`p-3 bg-emerald-100 rounded-lg w-fit mb-3`}>
              <metric.Icon className="w-6 h-6 text-emerald-600" />
            </div>
            <div className="text-sm text-gray-600 mb-1">{metric.label}</div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</div>
            <div className="text-xs font-semibold text-green-600">{metric.change}</div>
          </Card>
        ))}
      </div>

      {/* Ward Statistics Table */}
      <Card className="p-6 border-0 shadow-sm">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Ward-Level Statistics</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Ward</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Population</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Revenue</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Voters</th>
              </tr>
            </thead>
            <tbody>
              {wardData.map((ward, idx) => (
                <tr key={ward.ward} className={`border-b border-gray-100 hover:bg-gray-50 ${idx < 3 ? 'bg-emerald-50' : ''}`}>
                  <td className="py-3 px-4 font-medium text-gray-900">{ward.ward}</td>
                  <td className="py-3 px-4 text-right text-gray-700">{ward.population.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right text-gray-700">₦{(ward.revenue / 1000000).toFixed(2)}M</td>
                  <td className="py-3 px-4 text-right text-gray-700">{ward.voters.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Revenue Sources */}
      <Card className="p-6 border-0 shadow-sm">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Revenue by Source</h3>
        <div className="space-y-4">
          {revenueBySource.map((item, idx) => (
            <div key={idx}>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-gray-700">{item.source}</span>
                <span className="text-gray-600">₦{(item.amount / 1000000).toFixed(1)}M ({item.percentage}%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-purple-500 h-3 rounded-full transition-all" style={{ width: `${item.percentage}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Data Export */}
      <div className="flex gap-4">
        <Button className="bg-emerald-600 text-white hover:bg-emerald-700 flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export Data (Excel)
        </Button>
        <Button className="bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-2">
          <FileText className="w-4 h-4" />
          Generate Report
        </Button>
      </div>
    </div>
  );
}
