// FILE: src/pages/motorist/dashboard/components/DashboardTabs.jsx
// ========================================
import React from 'react';
import { TABS, TAB_LABELS } from '../constants/dashboardConstants';

export const DashboardTabs = ({ activeTab, setActiveTab }) => (
  <div className="border-b border-gray-200">
    <div className="flex overflow-x-auto">
      {Object.values(TABS).map((tab) => (
        <button key={tab} onClick={() => setActiveTab(tab)}
          className={`px-6 py-4 font-semibold whitespace-nowrap transition ${
            activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-gray-800'
          }`}>
          {TAB_LABELS[tab]}
        </button>
      ))}
    </div>
  </div>
);
