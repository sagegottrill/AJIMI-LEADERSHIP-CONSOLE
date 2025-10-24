import React, { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { FileText, Calendar, Download, Eye, Plus, BarChart3, DollarSign, Building2 } from 'lucide-react';

export default function ReportsSection() {
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  const reports = [
    { id: 1, title: 'Monthly Performance Report', type: 'Performance', date: '2025-10-01', status: 'ready', pages: 24 },
    { id: 2, title: 'Campaign Analytics Summary', type: 'Campaign', date: '2025-10-15', status: 'ready', pages: 18 },
    { id: 3, title: 'Community Engagement Report', type: 'Engagement', date: '2025-10-10', status: 'ready', pages: 32 },
    { id: 4, title: 'Program Implementation Review', type: 'Programs', date: '2025-10-05', status: 'ready', pages: 45 },
    { id: 5, title: 'Revenue Collection Analysis', type: 'Finance', date: '2025-10-20', status: 'ready', pages: 28 },
    { id: 6, title: 'Ward-Level Statistics', type: 'Data', date: '2025-10-12', status: 'ready', pages: 36 },
    { id: 7, title: 'Quarterly Development Report', type: 'Development', date: '2025-09-30', status: 'ready', pages: 52 },
    { id: 8, title: 'Annual Budget Review', type: 'Finance', date: '2025-09-15', status: 'ready', pages: 68 }
  ];

  const summaryCards = [
    { title: 'Total Reports', value: '127', Icon: FileText, color: 'bg-blue-50' },
    { title: 'This Month', value: '8', Icon: Calendar, color: 'bg-green-50' },
    { title: 'Downloads', value: '342', Icon: Download, color: 'bg-purple-50' },
    { title: 'Shared', value: '89', Icon: Eye, color: 'bg-amber-50' }
  ];

  const getTypeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      'Performance': 'bg-blue-100 text-blue-700',
      'Campaign': 'bg-amber-100 text-amber-700',
      'Engagement': 'bg-green-100 text-green-700',
      'Programs': 'bg-purple-100 text-purple-700',
      'Finance': 'bg-red-100 text-red-700',
      'Data': 'bg-cyan-100 text-cyan-700',
      'Development': 'bg-emerald-100 text-emerald-700'
    };
    return colors[type] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Reports & Analytics</h2>
        <Button className="bg-emerald-600 text-white hover:bg-emerald-700 flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Generate New Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {summaryCards.map((card, idx) => (
          <Card key={idx} className={`${card.color} p-5 border-0 shadow-sm`}>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-white/50 rounded-lg">
                <card.Icon className="w-6 h-6 text-gray-700" />
              </div>
            </div>
            <div className="text-sm text-gray-600 mb-1">{card.title}</div>
            <div className="text-3xl font-bold text-gray-900">{card.value}</div>
          </Card>
        ))}
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map(report => (
          <Card
            key={report.id} 
            className={`p-5 border-2 shadow-sm hover:shadow-md transition-all cursor-pointer ${
              selectedReport === report.id.toString() ? 'border-emerald-600' : 'border-gray-200'
            }`}
            onClick={() => setSelectedReport(report.id.toString())}
          >
            <div className="flex justify-between items-start mb-3">
              <Badge className={`${getTypeColor(report.type)} border-0 font-semibold`}>
                {report.type}
              </Badge>
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <FileText className="w-3 h-3" />
                {report.pages} pages
              </span>
            </div>
            
            <h3 className="font-bold text-gray-900 mb-2">{report.title}</h3>
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
              <Calendar className="w-4 h-4" />
              <span>{report.date}</span>
            </div>
            
            <div className="flex gap-2">
              <Button className="flex-1 bg-emerald-600 text-white hover:bg-emerald-700 text-sm flex items-center justify-center gap-1">
                <Download className="w-3 h-3" />
                Download
              </Button>
              <Button className="flex-1 bg-blue-600 text-white hover:bg-blue-700 text-sm flex items-center justify-center gap-1">
                <Eye className="w-3 h-3" />
                View
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Generate Section */}
      <Card className="p-6 border-0 shadow-sm">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Generate</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-emerald-600 hover:bg-emerald-50 transition-colors text-left">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-emerald-100 rounded-lg">
                <BarChart3 className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
            <div className="font-semibold text-gray-900">Performance Report</div>
            <div className="text-sm text-gray-600 mt-1">Campaign & engagement metrics</div>
          </button>
          <button className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-600 hover:bg-blue-50 transition-colors text-left">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-blue-100 rounded-lg">
                <DollarSign className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="font-semibold text-gray-900">Financial Report</div>
            <div className="text-sm text-gray-600 mt-1">Revenue & budget analysis</div>
          </button>
          <button className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-purple-600 hover:bg-purple-50 transition-colors text-left">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Building2 className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="font-semibold text-gray-900">Projects Report</div>
            <div className="text-sm text-gray-600 mt-1">Program implementation status</div>
          </button>
        </div>
      </Card>
    </div>
  );
}
