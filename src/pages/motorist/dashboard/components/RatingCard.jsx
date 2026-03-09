// FILE: src/pages/motorist/dashboard/components/RatingCard.jsx
// ========================================
import React from 'react';
import { Star } from 'lucide-react';

export const RatingCard = ({ rating }) => (
  <div className="bg-white border border-gray-200 rounded-lg p-4">
    <div className="flex items-center justify-between mb-2">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} className={`w-5 h-5 ${
            star <= rating.stars ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
          }`} />
        ))}
      </div>
      <span className="text-sm text-gray-600">{rating.date}</span>
    </div>
    <p className="text-gray-700">{rating.comment}</p>
  </div>
);