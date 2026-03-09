// FILE: src/pages/motorist/dashboard/components/StatCard.jsx
// ========================================
import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export const StatCard = ({ icon, title, value, trend, color }) => {
  // Determine if this is a new user (value is 0)
  const isNewUser = value === 0 || value === '0' || value === '0.0';
  
  // Format trend display
  const getTrendIcon = () => {
    if (trend === 0) return <Minus className="w-4 h-4" />;
    if (trend > 0) return <TrendingUp className="w-4 h-4" />;
    return <TrendingDown className="w-4 h-4" />;
  };
  
  const getTrendColor = () => {
    // For reports, negative is good
    if (title.toLowerCase().includes('report')) {
      if (trend < 0) return 'text-green-600';
      if (trend > 0) return 'text-red-600';
      return 'text-gray-500';
    }
    
    // For everything else, positive is good
    if (trend > 0) return 'text-green-600';
    if (trend < 0) return 'text-red-600';
    return 'text-gray-500';
  };
  
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-gray-600 text-sm mb-1 font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-800 mb-2">
            {value}
          </p>
          
          {/* Show different message for new users vs trend */}
          {isNewUser ? (
            <div className="flex items-center gap-1 text-sm text-gray-400 italic">
              <span>No data yet</span>
            </div>
          ) : trend !== undefined && trend !== null ? (
            <div className={`text-sm flex items-center gap-1 font-medium ${getTrendColor()}`}>
              {getTrendIcon()}
              <span>
                {trend > 0 ? '+' : ''}{trend}% this month
              </span>
            </div>
          ) : null}
        </div>
        
        <div className={`p-3 rounded-lg ${color} transition-transform hover:scale-110 duration-300`}>
          {icon}
        </div>
      </div>
      
      {/* Optional: Progress bar for new users */}
      {isNewUser && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-500">
            Share your QR code to start tracking
          </p>
        </div>
      )}
    </div>
  );
};