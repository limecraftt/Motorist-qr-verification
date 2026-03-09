// FILE: src/pages/motorist/dashboard/components/OverviewTab.jsx
// ========================================
import React from 'react';
import { RecentActivity } from './RecentActivity';
import { QuickActions } from './QuickActions';

export const OverviewTab = ({ activities, onShowQRModal, onSwitchTab }) => (
  <div className="space-y-6">
    <div className="grid md:grid-cols-2 gap-6">
      <RecentActivity activities={activities} />
      <QuickActions 
        onShowQRModal={onShowQRModal}
        onSwitchTab={onSwitchTab}
      />
    </div>
  </div>
);