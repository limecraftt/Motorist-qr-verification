// FILE: src/pages/motorist/dashboard/components/ReportCard.jsx
// ========================================
import React from 'react';
import { Calendar, MapPin } from 'lucide-react';

export const ReportCard = ({ report }) => (
  <div className="bg-gray-50 rounded-lg p-6 border-l-4 border-purple-600">
    <div className="flex items-start justify-between mb-3">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <span className="font-bold text-gray-800">Report #{report.id}</span>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            report.status === 'resolved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
          }`}>
            {report.status === 'resolved' ? 'Resolved' : 'Pending Response'}
          </span>
        </div>
        <p className="text-sm text-gray-600 flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          {report.date}
        </p>
        <p className="text-sm text-gray-600 flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          {report.location}
        </p>
      </div>
    </div>
    
    <div className="mb-3">
      <p className="text-sm font-semibold text-gray-700 mb-1">Issue: {report.issue}</p>
      <p className="text-gray-600">{report.customerNote}</p>
    </div>

    {report.response && (
      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <p className="text-sm font-semibold text-gray-700 mb-1">Your Response:</p>
        <p className="text-gray-600">{report.response}</p>
      </div>
    )}

    {!report.response && (
      <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
        Respond to Report
      </button>
    )}
  </div>
);