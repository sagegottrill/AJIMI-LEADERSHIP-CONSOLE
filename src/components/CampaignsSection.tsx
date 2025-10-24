import React, { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { MapPin, Calendar, Users, TrendingUp, Facebook, Twitter, Instagram, MessageCircle, Send, Phone, Shield, CheckCircle2, AlertTriangle, Target, Megaphone } from 'lucide-react';

export default function CampaignsSection() {
  const [filter, setFilter] = useState('all');

  const events = [
    { id: 1, title: 'Town Hall Meeting', ward: 'Kaga', date: '2025-10-28', attendance: 342, status: 'upcoming' },
    { id: 2, title: 'Youth Empowerment Rally', ward: 'Azare', date: '2025-10-30', attendance: 567, status: 'upcoming' },
    { id: 3, title: 'Women Forum', ward: 'Dankama', date: '2025-11-02', attendance: 289, status: 'upcoming' },
    { id: 4, title: 'Community Outreach', ward: 'Nguru', date: '2025-10-26', attendance: 421, status: 'completed' },
    { id: 5, title: 'Agricultural Workshop', ward: 'Gwaram', date: '2025-10-25', attendance: 198, status: 'completed' },
    { id: 6, title: 'Healthcare Campaign', ward: 'Bulkachuwa', date: '2025-11-05', attendance: 0, status: 'upcoming' }
  ];

  const socialMedia = [
    { platform: 'Facebook', reach: 45230, engagement: 3421, growth: '+15.2%', Icon: Facebook, color: 'bg-blue-100 text-blue-600' },
    { platform: 'Twitter', reach: 28940, engagement: 2156, growth: '+8.7%', Icon: Twitter, color: 'bg-sky-100 text-sky-600' },
    { platform: 'Instagram', reach: 19876, engagement: 1834, growth: '+22.4%', Icon: Instagram, color: 'bg-pink-100 text-pink-600' },
    { platform: 'WhatsApp', reach: 12450, engagement: 987, growth: '+11.3%', Icon: MessageCircle, color: 'bg-green-100 text-green-600' }
  ];

  const wardAttendance = [
    { ward: 'Kaga', attendance: 1245 },
    { ward: 'Azare', attendance: 1089 },
    { ward: 'Dankama', attendance: 967 },
    { ward: 'Nguru', attendance: 876 },
    { ward: 'Gwaram', attendance: 754 }
  ];

  const eCampaignChannels = [
    { 
      channel: 'Bulk SMS', 
      sent: 125430, 
      delivered: 122156, 
      optOuts: 234,
      costPerUnit: '₦1.80',
      status: 'active',
      compliance: 'NCC Approved',
      Icon: Send,
      color: 'bg-emerald-100 text-emerald-600'
    },
    { 
      channel: 'Voice Calls (Robocall)', 
      sent: 45280, 
      delivered: 43891, 
      optOuts: 189,
      costPerUnit: '₦21.00',
      status: 'active',
      compliance: 'NDPA Compliant',
      Icon: Phone,
      color: 'bg-blue-100 text-blue-600'
    },
    { 
      channel: 'WhatsApp Broadcast', 
      sent: 28940, 
      delivered: 28567, 
      optOuts: 45,
      costPerUnit: 'Free',
      status: 'active',
      compliance: 'Opt-in Required',
      Icon: MessageCircle,
      color: 'bg-green-100 text-green-600'
    }
  ];

  const messagingMatrix = [
    {
      issue: 'IDP Resettlement & Durable Solutions',
      promise: 'Sustainable returns and LGA resettlement plan support',
      audience: 'IDPs, Returnees, Host Communities',
      languages: 'Kanuri, Hausa',
      channel: 'Voice Call, WhatsApp',
      priority: 'high'
    },
    {
      issue: 'Health & WASH Infrastructure',
      promise: 'Address non-functional facilities, water supply, sanitation',
      audience: 'Women, Families, Community Leaders',
      languages: 'Hausa, English',
      channel: 'SMS Updates, Facebook',
      priority: 'high'
    },
    {
      issue: 'Youth Employment/Economic Rejuvenation',
      promise: 'Programs tied to 10-Year Strategic Transformation Plan',
      audience: 'Youth (16-35), Artisans',
      languages: 'English, Hausa',
      channel: 'WhatsApp, Facebook, Instagram',
      priority: 'medium'
    },
    {
      issue: 'Security/Stabilization',
      promise: 'Peace-building and collaboration with security agencies',
      audience: 'Elders, Town Chiefs, Volunteers',
      languages: 'Kanuri, Hausa',
      channel: 'Voice Call, SMS',
      priority: 'high'
    }
  ];

  const complianceChecklist = [
    { item: 'Explicit Consent (Opt-In)', status: 'completed', channel: 'All Channels' },
    { item: 'Functional Opt-Out Mechanism', status: 'completed', channel: 'SMS, Robocalls' },
    { item: 'NCC Template Registration', status: 'completed', channel: 'Bulk SMS' },
    { item: 'Clear Campaign Identification', status: 'completed', channel: 'All Channels' },
    { item: 'Local Language Fact-Checking', status: 'in-progress', channel: 'WhatsApp, Social Media' }
  ];

  const filteredEvents = filter === 'all' ? events : events.filter(e => e.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Campaign Management</h2>
        <select 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
        >
          <option value="all">All Events</option>
          <option value="upcoming">Upcoming</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredEvents.map(event => (
          <Card key={event.id} className="p-5 border-0 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-bold text-gray-900">{event.title}</h3>
              <Badge className={`${event.status === 'upcoming' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'} border-0`}>
                {event.status}
              </Badge>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{event.ward} Ward</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>{event.date}</span>
              </div>
              {event.attendance > 0 && (
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600">
                  <Users className="w-4 h-4" />
                  <span>{event.attendance} attendees</span>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Social Media Performance */}
      <Card className="p-6 border-0 shadow-sm">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Social Media Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {socialMedia.map(platform => (
            <div key={platform.platform} className="border border-gray-200 rounded-lg p-4 hover:border-emerald-300 transition-colors">
              <div className="flex items-center gap-2 mb-3">
                <div className={`p-2 ${platform.color} rounded-lg`}>
                  <platform.Icon className="w-5 h-5" />
                </div>
                <span className="font-bold text-gray-700">{platform.platform}</span>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{platform.reach.toLocaleString()}</div>
              <div className="text-sm text-gray-600 mb-1">{platform.engagement.toLocaleString()} engagements</div>
              <div className="flex items-center gap-1 text-sm font-semibold text-green-600">
                <TrendingUp className="w-3 h-3" />
                <span>{platform.growth}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* E-Campaigns Section */}
      <Card className="p-6 border-0 shadow-sm bg-gradient-to-br from-emerald-50 to-white">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-emerald-600 rounded-lg">
            <Megaphone className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">E-Campaigns: Digital Outreach Strategy</h3>
            <p className="text-sm text-gray-600">Comprehensive Mass Communication for Kaga LGA</p>
          </div>
        </div>

        {/* Campaign Channels Overview */}
        <div className="mb-8">
          <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-emerald-600" />
            Active Digital Channels
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {eCampaignChannels.map(channel => (
              <Card key={channel.channel} className="p-5 border-2 border-gray-200 hover:border-emerald-400 transition-all">
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 ${channel.color} rounded-lg`}>
                    <channel.Icon className="w-5 h-5" />
                  </div>
                  <Badge className="bg-green-100 text-green-700 border-0">
                    {channel.status}
                  </Badge>
                </div>
                <h5 className="font-bold text-gray-900 mb-2">{channel.channel}</h5>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sent:</span>
                    <span className="font-semibold text-gray-900">{channel.sent.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivered:</span>
                    <span className="font-semibold text-emerald-600">{channel.delivered.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Opt-outs:</span>
                    <span className="font-semibold text-gray-900">{channel.optOuts}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-200">
                    <span className="text-gray-600">Cost/Unit:</span>
                    <span className="font-bold text-emerald-600">{channel.costPerUnit}</span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <Badge className="bg-blue-50 text-blue-700 text-xs border-0">
                    <Shield className="w-3 h-3 mr-1" />
                    {channel.compliance}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Localized Messaging Matrix */}
        <div className="mb-8">
          <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-blue-600" />
            Kaga LGA Issue-Based Messaging Matrix
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-emerald-600 text-white">
                  <th className="px-4 py-3 text-left text-sm font-bold">Core Issue</th>
                  <th className="px-4 py-3 text-left text-sm font-bold">Campaign Promise</th>
                  <th className="px-4 py-3 text-left text-sm font-bold">Target Audience</th>
                  <th className="px-4 py-3 text-left text-sm font-bold">Languages</th>
                  <th className="px-4 py-3 text-left text-sm font-bold">Channel</th>
                  <th className="px-4 py-3 text-center text-sm font-bold">Priority</th>
                </tr>
              </thead>
              <tbody>
                {messagingMatrix.map((msg, idx) => (
                  <tr key={idx} className={`border-b border-gray-200 hover:bg-emerald-50 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                    <td className="px-4 py-3 font-semibold text-gray-900 text-sm">{msg.issue}</td>
                    <td className="px-4 py-3 text-gray-700 text-sm">{msg.promise}</td>
                    <td className="px-4 py-3 text-gray-600 text-sm">{msg.audience}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {msg.languages.split(', ').map(lang => (
                          <Badge key={lang} className="bg-purple-100 text-purple-700 text-xs border-0">
                            {lang}
                          </Badge>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600 text-sm">{msg.channel}</td>
                    <td className="px-4 py-3 text-center">
                      <Badge className={`${msg.priority === 'high' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'} border-0 text-xs font-bold`}>
                        {msg.priority.toUpperCase()}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Regulatory Compliance Checklist */}
        <div className="mb-8">
          <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-600" />
            Regulatory Compliance Status (NDPA & NCC)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {complianceChecklist.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 bg-white border border-gray-200 rounded-lg hover:border-emerald-300 transition-colors">
                {item.status === 'completed' ? (
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                )}
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 text-sm">{item.item}</p>
                  <p className="text-xs text-gray-600 mt-1">{item.channel}</p>
                  <Badge className={`mt-2 text-xs border-0 ${item.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {item.status === 'completed' ? 'Completed' : 'In Progress'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Strategy Highlights */}
        <div className="bg-white rounded-lg border-2 border-emerald-200 p-6">
          <h4 className="text-lg font-bold text-gray-900 mb-4">Strategic Framework Highlights</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-emerald-50 rounded-lg">
              <div className="text-3xl font-bold text-emerald-600 mb-1">3</div>
              <div className="text-sm text-gray-700 font-semibold">Languages</div>
              <div className="text-xs text-gray-600 mt-1">Kanuri, Hausa, English</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600 mb-1">97.4%</div>
              <div className="text-sm text-gray-700 font-semibold">Delivery Rate</div>
              <div className="text-xs text-gray-600 mt-1">Across all channels</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-3xl font-bold text-purple-600 mb-1">199,650</div>
              <div className="text-sm text-gray-700 font-semibold">Total Reach</div>
              <div className="text-xs text-gray-600 mt-1">Unique contacts</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600 mb-1">100%</div>
              <div className="text-sm text-gray-700 font-semibold">NDPA Compliant</div>
              <div className="text-xs text-gray-600 mt-1">All opt-in verified</div>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h5 className="font-bold text-gray-900 mb-3">Implementation Phases</h5>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <Badge className="bg-green-100 text-green-700 border-0 text-xs">Phase 1</Badge>
                <span className="text-sm text-gray-700"><strong>Setup & Compliance</strong> - Infrastructure, consent acquisition, multilingual content</span>
              </div>
              <div className="flex items-center gap-3">
                <Badge className="bg-blue-100 text-blue-700 border-0 text-xs">Phase 2</Badge>
                <span className="text-sm text-gray-700"><strong>Targeted Outreach</strong> - Micro-targeting, A/B testing, WhatsApp governance</span>
              </div>
              <div className="flex items-center gap-3">
                <Badge className="bg-purple-100 text-purple-700 border-0 text-xs">Phase 3</Badge>
                <span className="text-sm text-gray-700"><strong>GOTV Mobilization</strong> - High-volume deployment, election day reminders</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white">
              <Send className="w-4 h-4 mr-2" />
              Launch Campaign
            </Button>
            <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
              <Phone className="w-4 h-4 mr-2" />
              Test Voice Broadcast
            </Button>
            <Button className="flex-1 border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50">
              View Full Strategy
            </Button>
          </div>
        </div>
      </Card>

      {/* Ward Attendance Chart */}
      <Card className="p-6 border-0 shadow-sm">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Top 5 Wards by Attendance</h3>
        <div className="space-y-3">
          {wardAttendance.map((item, idx) => (
            <div key={item.ward} className="flex items-center gap-4">
              <div className="w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                {idx + 1}
              </div>
              <div className="flex-1">
                <div className="flex justify-between mb-1">
                  <span className="font-semibold text-gray-700">{item.ward}</span>
                  <span className="text-gray-600">{item.attendance}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${(item.attendance / 1245) * 100}%` }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
