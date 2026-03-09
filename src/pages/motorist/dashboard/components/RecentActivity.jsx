// FILE: src/pages/motorist/dashboard/components/RecentActivity.jsx
// ========================================
import React from 'react';
import { Eye, Star, CheckCircle, Activity } from 'lucide-react';

const getActivityIcon = (type) => {
  switch (type) {
    case 'scan': return <Eye className="w-5 h-5" />;
    case 'rating': return <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />;
    case 'report': return <CheckCircle className="w-5 h-5 text-green-500" />;
    default: return <Activity className="w-5 h-5" />;
  }
};

export const RecentActivity = ({ activities }) => (
  <div>
    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
      <Activity className="w-5 h-5 text-blue-600" />
      Recent Activity
    </h3>
    <div className="space-y-3">
      {activities.map((activity) => (
        <div key={activity.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
          <div className="p-2 bg-white rounded-lg">
            {getActivityIcon(activity.type)}
          </div>
          <div className="flex-1">
            <p className="font-semibold text-gray-800">{activity.description}</p>
            <p className="text-sm text-gray-600">{activity.location}</p>
            <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);