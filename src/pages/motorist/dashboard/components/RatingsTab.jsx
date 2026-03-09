// FILE: src/pages/motorist/dashboard/components/RatingsTab.jsx
// ========================================
import React from 'react';
import { Star } from 'lucide-react';
import { RatingCard } from './RatingCard';

export const RatingsTab = ({ rating, totalRatings, ratings }) => (
  <div>
    <div className="mb-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 mb-1">Your Average Rating</p>
          <p className="text-5xl font-bold text-gray-800">{rating}</p>
          <p className="text-gray-600 mt-1">Based on {totalRatings} reviews</p>
        </div>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} className={`w-8 h-8 ${
              star <= Math.round(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`} />
          ))}
        </div>
      </div>
    </div>

    <h3 className="text-xl font-bold mb-4">Recent Reviews</h3>
    <div className="space-y-4">
      {ratings.map((rating, idx) => (
        <RatingCard key={idx} rating={rating} />
      ))}
    </div>
  </div>
);
