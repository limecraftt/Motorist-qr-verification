// FILE: src/services/statsService.js
// FIXED - Properly fetches real stats from Supabase

import { getMotoristStats, getMotoristRatings, getMotoristReports } from './motoristService';

/**
 * Calculate percentage change
 */
const calculateTrend = (currentCount, previousCount) => {
  if (previousCount === 0) {
    return currentCount > 0 ? 100 : 0;
  }
  return Math.round(((currentCount - previousCount) / previousCount) * 100);
};

/**
 * Get comprehensive user statistics from Supabase
 */
export const getUserStats = async (motoristId) => {
  if (!motoristId) {
    console.warn('⚠️ No motoristId provided to getUserStats');
    return {
      totalScans: 0,
      scansTrend: 0,
      averageRating: 0,
      ratingsTrend: 0,
      totalRatings: 0,
      ratingCountTrend: 0,
      activeReports: 0,
      reportsTrend: 0,
      totalReports: 0,
      resolvedReports: 0
    };
  }

  try {
    console.log('📊 Fetching real stats from Supabase for:', motoristId);
    
    // Fetch stats from Supabase
    const { data: statsData, error } = await getMotoristStats(motoristId);
    
    if (error) {
      console.error('Error fetching stats:', error);
      return {
        totalScans: 0,
        scansTrend: 0,
        averageRating: 0,
        ratingsTrend: 0,
        totalRatings: 0,
        ratingCountTrend: 0,
        activeReports: 0,
        reportsTrend: 0,
        totalReports: 0,
        resolvedReports: 0
      };
    }

    // Fetch reports to count active ones
    const { data: reports } = await getMotoristReports(motoristId);
    const activeReports = reports?.filter(r => r.status === 'pending').length || 0;
    const resolvedReports = reports?.filter(r => r.status === 'resolved').length || 0;

    console.log('✅ Stats fetched:', statsData);

    return {
      totalScans: 0, // You'll need to implement scan tracking
      scansTrend: 0,
      averageRating: parseFloat(statsData?.averageRating) || 0,
      ratingsTrend: 0, // Calculate if you have historical data
      totalRatings: statsData?.totalRatings || 0,
      ratingCountTrend: 0, // Calculate if you have historical data
      activeReports: activeReports,
      reportsTrend: 0, // Calculate if you have historical data
      totalReports: statsData?.totalReports || 0,
      resolvedReports: resolvedReports
    };
  } catch (error) {
    console.error('Error in getUserStats:', error);
    return {
      totalScans: 0,
      scansTrend: 0,
      averageRating: 0,
      ratingsTrend: 0,
      totalRatings: 0,
      ratingCountTrend: 0,
      activeReports: 0,
      reportsTrend: 0,
      totalReports: 0,
      resolvedReports: 0
    };
  }
};

/**
 * Get recent activity from Supabase
 */
export const getRecentActivity = async (motoristId, limit = 10) => {
  if (!motoristId) {
    console.warn('⚠️ No motoristId provided to getRecentActivity');
    return [];
  }

  try {
    console.log('📋 Fetching recent activity for:', motoristId);
    
    // Fetch recent ratings and reports
    const [ratingsResult, reportsResult] = await Promise.all([
      getMotoristRatings(motoristId),
      getMotoristReports(motoristId)
    ]);

    const activities = [];

    // Add ratings as activities
    if (ratingsResult.data) {
      ratingsResult.data.forEach(rating => {
        activities.push({
          id: `rating-${rating.id}`,
          type: 'rating',
          description: `Received a ${rating.rating}-star rating`,
          comment: rating.comment,
          timestamp: rating.created_at,
          icon: 'star',
          color: 'text-yellow-600'
        });
      });
    }

    // Add reports as activities
    if (reportsResult.data) {
      reportsResult.data.forEach(report => {
        activities.push({
          id: `report-${report.id}`,
          type: 'report',
          description: `New report: ${report.report_type}`,
          comment: report.description,
          timestamp: report.created_at,
          icon: 'alert',
          color: 'text-red-600',
          status: report.status
        });
      });
    }

    // Sort by timestamp and limit
    const sortedActivities = activities
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, limit);

    console.log('✅ Recent activity fetched:', sortedActivities.length, 'items');
    return sortedActivities;
  } catch (error) {
    console.error('Error in getRecentActivity:', error);
    return [];
  }
};

/**
 * Get all reports from Supabase
 */
export const getReports = async (motoristId) => {
  if (!motoristId) {
    console.warn('⚠️ No motoristId provided to getReports');
    return [];
  }

  try {
    const { data, error } = await getMotoristReports(motoristId);
    if (error) {
      console.error('Error fetching reports:', error);
      return [];
    }
    return data || [];
  } catch (error) {
    console.error('Error in getReports:', error);
    return [];
  }
};

/**
 * Get all ratings from Supabase
 */
export const getRatings = async (motoristId) => {
  if (!motoristId) {
    console.warn('⚠️ No motoristId provided to getRatings');
    return [];
  }

  try {
    const { data, error } = await getMotoristRatings(motoristId);
    if (error) {
      console.error('Error fetching ratings:', error);
      return [];
    }
    return data || [];
  } catch (error) {
    console.error('Error in getRatings:', error);
    return [];
  }
};