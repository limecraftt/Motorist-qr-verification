// FILE: src/pages/motorist/dashboard/components/PersonalInfo.jsx
// ========================================
import React from 'react';
import { User, Mail, Phone, Calendar, Shield } from 'lucide-react';

export const PersonalInfo = ({ motoristData }) => (
  <div className="space-y-4">
    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
      <User className="w-5 h-5 text-blue-600" />
      Personal Information
    </h3>
    
    <div className="bg-gray-50 rounded-lg p-4">
      <div className="flex items-center gap-4 mb-4">
        <img src={motoristData.profilePhoto} alt={motoristData.name}
          className="w-20 h-20 rounded-full border-4 border-white shadow-lg" />
        <div>
          <p className="font-bold text-lg">{motoristData.name}</p>
          {motoristData.verified && (
            <div className="flex items-center gap-1 text-green-600 text-sm">
              <Shield className="w-4 h-4" />
              Verified Account
            </div>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-3 text-gray-700">
          <Mail className="w-5 h-5 text-gray-400" />
          <span>{motoristData.email}</span>
        </div>
        <div className="flex items-center gap-3 text-gray-700">
          <Phone className="w-5 h-5 text-gray-400" />
          <span>{motoristData.phone}</span>
        </div>
        <div className="flex items-center gap-3 text-gray-700">
          <Calendar className="w-5 h-5 text-gray-400" />
          <span>Member since {motoristData.joinDate}</span>
        </div>
      </div>
    </div>

    <div className="bg-gray-50 rounded-lg p-4">
      <h4 className="font-bold mb-3">Driver's License</h4>
      <p className="text-sm text-gray-600 mb-1">License Number</p>
      <p className="font-semibold mb-3">{motoristData.license.number}</p>
      <p className="text-sm text-gray-600 mb-1">Expiry Date</p>
      <p className="font-semibold">{motoristData.license.expiryDate}</p>
    </div>
  </div>
);

