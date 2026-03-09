// FILE: src/pages/motorist/dashboard/components/ReportsTab.jsx
// ========================================
import React from 'react';
import { ReportCard } from './ReportCard';

export const ReportsTab = ({ reports }) => (
  <div className="space-y-4">
    <h3 className="text-xl font-bold mb-4">Customer Reports</h3>
    {reports.map((report) => (
      <ReportCard key={report.id} report={report} />
    ))}
  </div>
);