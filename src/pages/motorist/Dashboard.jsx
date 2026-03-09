// FILE: src/pages/motorist/Dashboard.jsx
// FIXED - Better error messaging and navigation

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Star, Activity, AlertCircle, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMotoristData } from './dashboard/hooks/useMotoristData';
import { TABS } from './dashboard/constants/dashboardConstants';
import { DashboardHeader } from './dashboard/components/DashboardHeader';
import { ProfileCompletionBanner } from './dashboard/components/ProfileCompletionBanner';
import { StatCard } from './dashboard/components/StatCard';
import { DashboardTabs } from './dashboard/components/DashboardTabs';
import { OverviewTab } from './dashboard/components/OverviewTab';
import { QRCodeTab } from './dashboard/components/QRCodeTab';
import { ReportsTab } from './dashboard/components/ReportsTab';
import { RatingsTab } from './dashboard/components/RatingsTab';
import { ProfileTab } from './dashboard/components/ProfileTab';
import { QRCodeModal } from './dashboard/components/QRCodeModal';

// Full page loading
const LoadingScreen = () => (
  <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
    <div className="text-center">
      <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
      <p className="text-gray-600 text-lg font-semibold">Loading your dashboard...</p>
    </div>
  </div>
);

export default function Dashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState(TABS.OVERVIEW);
  const [showQRModal, setShowQRModal] = useState(false);
  const { motoristData, recentActivity, reports, ratings, loading, refreshData } = useMotoristData();

  // Debug logging
  useEffect(() => {
    console.log('🔍 Dashboard mounted');
    console.log('📦 Motorist Data:', motoristData);
    console.log('🆔 Motorist ID:', motoristData?.id);
    console.log('👤 User ID:', motoristData?.user_id);
    console.log('⏳ Loading:', loading);
  }, [motoristData, loading]);

  const handleQRSave = (qrData) => {
    console.log('QR Code saved:', qrData);
  };

  const handleSwitchTab = (tab) => {
    console.log('Switching to tab:', tab);
    setActiveTab(tab);
  };

  const handleProfileClick = () => {
    console.log('Profile clicked! Switching to Profile tab');
    setActiveTab(TABS.PROFILE);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProfileUpdate = () => {
    console.log('Profile updated! Refreshing data...');
    refreshData();
  };

  const handleLogoutAndRedirect = async () => {
    await logout();
    navigate('/');
  };

  // Show loading screen while data is loading
  if (loading) {
    return <LoadingScreen />;
  }

  // Show error if no motorist data
  if (!motoristData?.id) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Profile Not Found</h2>
          <p className="text-gray-600 mb-4">
            We couldn't load your motorist profile. Please try logging out and back in.
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={handleLogoutAndRedirect}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Logout & Return Home
            </button>
            <button
              onClick={refreshData}
              className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const stats = motoristData.stats || {
    totalScans: 0,
    scansTrend: 0,
    averageRating: 0,
    ratingsTrend: 0,
    totalRatings: 0,
    ratingCountTrend: 0,
    reports: 0,
    activeReports: 0,
    reportsTrend: 0,
    resolvedReports: 0
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <DashboardHeader 
        motoristData={motoristData} 
        onProfileClick={handleProfileClick}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProfileCompletionBanner />
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard 
            icon={<Eye className="w-6 h-6 text-blue-600" />} 
            title="Total Scans"
            value={stats.totalScans?.toLocaleString() || '0'} 
            trend={stats.scansTrend || 0} 
            color="bg-blue-100" 
          />
          <StatCard 
            icon={<Star className="w-6 h-6 text-yellow-600" />} 
            title="Average Rating"
            value={stats.averageRating > 0 ? stats.averageRating.toFixed(1) : '0.0'} 
            trend={stats.ratingsTrend || 0} 
            color="bg-yellow-100" 
          />
          <StatCard 
            icon={<Activity className="w-6 h-6 text-green-600" />} 
            title="Total Ratings"
            value={stats.totalRatings || 0} 
            trend={stats.ratingCountTrend || 0} 
            color="bg-green-100" 
          />
          <StatCard 
            icon={<AlertCircle className="w-6 h-6 text-purple-600" />} 
            title="Active Reports"
            value={stats.activeReports || 0} 
            trend={stats.reportsTrend || 0} 
            color="bg-purple-100" 
          />
        </div>

        <div className="bg-white rounded-xl shadow-lg mb-6">
          <DashboardTabs activeTab={activeTab} setActiveTab={setActiveTab} />
          
          <div className="p-6">
            {activeTab === TABS.OVERVIEW && (
              <OverviewTab 
                activities={recentActivity} 
                onShowQRModal={() => setShowQRModal(true)}
                onSwitchTab={handleSwitchTab}
                loading={false}
              />
            )}
            
            {activeTab === TABS.QR_CODE && (
              <QRCodeTab 
                motoristData={motoristData} 
                onSave={handleQRSave}
              />
            )}
            
            {activeTab === TABS.REPORTS && (
              <ReportsTab 
                reports={reports} 
                loading={false}
              />
            )}
            
            {activeTab === TABS.RATINGS && (
              <RatingsTab 
                rating={stats.averageRating} 
                totalRatings={stats.totalRatings} 
                ratings={ratings}
                loading={false}
              />
            )}
            
            {activeTab === TABS.PROFILE && (
              <ProfileTab 
                motoristData={motoristData}
                onProfileUpdate={handleProfileUpdate}
              />
            )}
          </div>
        </div>
      </div>

      <QRCodeModal 
        isOpen={showQRModal} 
        onClose={() => setShowQRModal(false)}
        motoristData={motoristData}
        onSave={handleQRSave}
      />
    </div>
  );
}