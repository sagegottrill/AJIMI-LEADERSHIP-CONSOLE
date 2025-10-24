import React, { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Smile, Meh, Frown } from 'lucide-react';

export default function EngagementSection() {
  const [filterSentiment, setFilterSentiment] = useState('all');

  const feedback = [
    { id: 1, author: 'Aisha M.', ward: 'Kaga', message: 'The new healthcare center is excellent! Thank you Chairman.', sentiment: 'positive', date: '2025-10-24' },
    { id: 2, author: 'Ibrahim K.', ward: 'Azare', message: 'Road construction in our area is progressing well.', sentiment: 'positive', date: '2025-10-24' },
    { id: 3, author: 'Fatima S.', ward: 'Dankama', message: 'We need more water supply in our community.', sentiment: 'neutral', date: '2025-10-23' },
    { id: 4, author: 'Musa A.', ward: 'Nguru', message: 'Education program is transforming our children.', sentiment: 'positive', date: '2025-10-23' },
    { id: 5, author: 'Zainab H.', ward: 'Bulkachuwa', message: 'Street lights not working in our ward.', sentiment: 'negative', date: '2025-10-22' },
    { id: 6, author: 'Yusuf B.', ward: 'Gwaram', message: 'Agricultural support has been very helpful.', sentiment: 'positive', date: '2025-10-22' },
    { id: 7, author: 'Hauwa D.', ward: 'Kaga', message: 'Market renovation is taking too long.', sentiment: 'negative', date: '2025-10-21' },
    { id: 8, author: 'Sani M.', ward: 'Azare', message: 'Youth empowerment program needs expansion.', sentiment: 'neutral', date: '2025-10-21' }
  ];

  const polls = [
    { question: 'Priority Development Area', options: [
      { label: 'Healthcare', votes: 342, percentage: 38 },
      { label: 'Education', votes: 289, percentage: 32 },
      { label: 'Infrastructure', votes: 178, percentage: 20 },
      { label: 'Agriculture', votes: 91, percentage: 10 }
    ]},
  ];

  const sentimentData = {
    positive: 67,
    neutral: 21,
    negative: 12
  };

  const filteredFeedback = filterSentiment === 'all' ? feedback : feedback.filter(f => f.sentiment === filterSentiment);

  const getSentimentColor = (sentiment: string) => {
    switch(sentiment) {
      case 'positive': return 'bg-green-100 text-green-700';
      case 'negative': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch(sentiment) {
      case 'positive': return Smile;
      case 'negative': return Frown;
      default: return Meh;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Community Engagement</h2>
        <select 
          value={filterSentiment} 
          onChange={(e) => setFilterSentiment(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
        >
          <option value="all">All Feedback</option>
          <option value="positive">Positive</option>
          <option value="neutral">Neutral</option>
          <option value="negative">Negative</option>
        </select>
      </div>

      {/* Sentiment Gauge */}
      <Card className="p-6 border-0 shadow-sm">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Overall Sentiment</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="flex justify-center mb-2">
              <div className="p-3 bg-green-100 rounded-full">
                <Smile className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-green-600">{sentimentData.positive}%</div>
            <div className="text-sm text-gray-600 mt-1">Positive</div>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-center mb-2">
              <div className="p-3 bg-gray-100 rounded-full">
                <Meh className="w-8 h-8 text-gray-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-600">{sentimentData.neutral}%</div>
            <div className="text-sm text-gray-600 mt-1">Neutral</div>
          </div>
          <div className="text-center p-4 bg-red-50 rounded-lg">
            <div className="flex justify-center mb-2">
              <div className="p-3 bg-red-100 rounded-full">
                <Frown className="w-8 h-8 text-red-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-red-600">{sentimentData.negative}%</div>
            <div className="text-sm text-gray-600 mt-1">Negative</div>
          </div>
        </div>
      </Card>

      {/* Feedback Stream */}
      <Card className="p-6 border-0 shadow-sm">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Feedback ({filteredFeedback.length})</h3>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredFeedback.map(item => {
            const IconComponent = getSentimentIcon(item.sentiment);
            return (
              <div key={item.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900">{item.author}</span>
                    <span className="text-sm text-gray-500">• {item.ward}</span>
                  </div>
                  <Badge className={`${getSentimentColor(item.sentiment)} border-0 flex items-center gap-1`}>
                    <IconComponent className="w-3 h-3" />
                    <span>{item.sentiment}</span>
                  </Badge>
                </div>
                <p className="text-gray-700 mb-2">{item.message}</p>
                <p className="text-xs text-gray-500">{item.date}</p>
              </div>
            );
          })}
        </div>
      </Card>

      {/* SMS Poll Results */}
      <Card className="p-6 border-0 shadow-sm">
        <h3 className="text-xl font-bold text-gray-900 mb-4">SMS Poll: {polls[0].question}</h3>
        <div className="space-y-3">
          {polls[0].options.map((option, idx) => (
            <div key={idx}>
              <div className="flex justify-between mb-1">
                <span className="font-semibold text-gray-700">{option.label}</span>
                <span className="text-gray-600">{option.votes} votes ({option.percentage}%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-blue-500 h-3 rounded-full transition-all" style={{ width: `${option.percentage}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
