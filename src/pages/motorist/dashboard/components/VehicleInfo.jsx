// FILE: src/pages/motorist/dashboard/components/VehicleInfo.jsx
// ========================================
import React from 'react';
import { Car, CheckCircle, Edit } from 'lucide-react';

export const VehicleInfo = ({ vehicle }) => (
  <div className="space-y-4">
    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
      <Car className="w-5 h-5 text-blue-600" />
      Vehicle Information
    </h3>
    
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-6">
      <div className="bg-white rounded-lg p-4 mb-4">
        <p className="text-3xl font-bold text-center text-gray-800">{vehicle.plateNumber}</p>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-gray-600">Make & Model</span>
          <span className="font-semibold">{vehicle.make} {vehicle.model}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Year</span>
          <span className="font-semibold">{vehicle.year}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Color</span>
          <span className="font-semibold">{vehicle.color}</span>
        </div>
      </div>
    </div>

    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
      <div className="flex items-center gap-2 mb-2">
        <CheckCircle className="w-5 h-5 text-green-600" />
        <span className="font-bold text-green-900">Insurance Status</span>
      </div>
      <p className="text-sm text-green-800">{vehicle.insurance}</p>
    </div>

    <button className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2">
      <Edit className="w-5 h-5" />
      Edit Vehicle Details
    </button>
  </div>
);n