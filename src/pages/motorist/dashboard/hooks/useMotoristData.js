// FILE: src/pages/motorist/dashboard/hooks/useMotoristData.js
// FIXED - Better loading state management

import { useState, useEffect } from 'react';
import { useAuth } from '../../../../context/AuthContext';
import { 
  getUserStats, 
  getRecentActivity, 
  getReports, 
  getRatings 
} from '../../../../services/statsService';
import { calculateProfileCompletion } from '../../../../services/profileService';

export const useMotoristData = () => {
  const { user, motoristProfile, loading: authLoading, initialized } = useAuth();
  const [loading, setLoading] = useState(true);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [stats, setStats] = useState(null);
  const [recentActivity, setRecentActivity] = useState([]);
  const [reports, setReports] = useState([]);
  const [ratings, setRatings] = useState([]);

  // Load user data
  useEffect(() => {
    const loadData = async () => {
      // Wait for auth to be initialized
      if (!initialized) {
        console.log('⏳ Waiting for auth to initialize...');
        return;
      }

      // Wait for auth to finish loading
      if (authLoading) {
        console.log('⏳ Auth still loading...');
        setLoading(true);
        return;
      }

      // If no user or motorist profile, stop loading
      if (!user?.id || !motoristProfile?.id) {
        console.warn('⚠️ No user or motorist profile found');
        console.log('User:', user);
        console.log('Motorist Profile:', motoristProfile);
        setLoading(false);
        setDataLoaded(true);
        return;
      }

      // If data already loaded for this profile, don't reload
      if (dataLoaded && motoristProfile?.id) {
        console.log('ℹ️ Data already loaded for this profile');
        return;
      }

      try {
        console.log('📥 Loading data for motorist:', motoristProfile.id);
        setLoading(true);
        
        // Load all data in parallel
        const [userStats, activity, userReports, userRatings] = await Promise.all([
          getUserStats(motoristProfile.id),
          getRecentActivity(motoristProfile.id, 10),
          getReports(motoristProfile.id),
          getRatings(motoristProfile.id)
        ]);
        
        console.log('✅ All data loaded successfully');
        console.log('📊 Stats:', userStats);
        console.log('📋 Recent Activity:', activity?.length || 0, 'items');
        console.log('⭐ Ratings:', userRatings?.length || 0, 'ratings');
        console.log('🚨 Reports:', userReports?.length || 0, 'reports');
        
        setStats(userStats);
        setRecentActivity(activity || []);
        setReports(userReports || []);
        setRatings(userRatings || []);
        setDataLoaded(true);
        
      } catch (error) {
        console.error('❌ Error loading user data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user?.id, motoristProfile?.id, authLoading, initialized, dataLoaded]);

  // Refresh data function
  const refreshData = async () => {
    if (!user?.id || !motoristProfile?.id) {
      console.warn('⚠️ Cannot refresh: No user or motorist profile');
      return;
    }
    
    try {
      console.log('🔄 Refreshing data...');
      setDataLoaded(false); // Force reload
      
      const [userStats, activity, userReports, userRatings] = await Promise.all([
        getUserStats(motoristProfile.id),
        getRecentActivity(motoristProfile.id, 10),
        getReports(motoristProfile.id),
        getRatings(motoristProfile.id)
      ]);
      
      setStats(userStats);
      setRecentActivity(activity || []);
      setReports(userReports || []);
      setRatings(userRatings || []);
      setDataLoaded(true);
      
      console.log('✅ Data refreshed');
    } catch (error) {
      console.error('❌ Error refreshing data:', error);
    }
  };

  // Build motorist data object
  const motoristData = motoristProfile ? {
    // Use the motorist table's primary key ID
    id: motoristProfile.id,
    user_id: user?.id || null,
    
    // Personal information
    name: motoristProfile.name || '',
    email: motoristProfile.email || user?.email || '',
    phone: motoristProfile.phone || '',
    profile_photo: motoristProfile.profile_photo || null,
    created_at: motoristProfile.created_at || new Date().toISOString(),
    verified: motoristProfile.verified || false,
    active: motoristProfile.active !== false,
    
    // Vehicle information
    vehicle_plate: motoristProfile.vehicle_plate || '',
    vehicle_make: motoristProfile.vehicle_make || '',
    vehicle_model: motoristProfile.vehicle_model || '',
    vehicle_year: motoristProfile.vehicle_year || '',
    vehicle_color: motoristProfile.vehicle_color || '',
    vehicle_insurance: motoristProfile.vehicle_insurance || '',
    
    // License information
    license_number: motoristProfile.license_number || '',
    license_expiry_date: motoristProfile.license_expiry_date || '',
    
    // Computed fields
    profileCompletion: calculateProfileCompletion(motoristProfile),
    
    // Stats
    stats: stats || {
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
    },
    
    // QR Code identifier
    qrCode: `QR-${motoristProfile.id}`
  } : null;

  return {
    motoristData,
    recentActivity,
    reports,
    ratings,
    loading: loading || authLoading || !initialized,
    refreshData
  };
};