// FILE: src/services/motoristService.js
// FIXED - Better error handling and debugging for ratings/reports

import { supabase } from '../lib/supabaseClient';

// Get motorist profile by ID (for public QR scans)
export const getMotoristById = async (motoristId) => {
  try {
    console.log('🔍 getMotoristById called with:', motoristId);
    
    const { data, error } = await supabase
      .from('motorists')
      .select('*')
      .eq('id', motoristId)
      .single();

    console.log('📦 getMotoristById response:', { data, error });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('❌ Error fetching motorist:', error);
    return { data: null, error };
  }
};

// Get motorist profile by user_id (authenticated user)
export const getMotoristByUserId = async (userId) => {
  try {
    console.log('🔍 getMotoristByUserId called with userId:', userId);
    
    const { data, error } = await supabase
      .from('motorists')
      .select('*')
      .eq('user_id', userId)
      .single();

    console.log('📦 getMotoristByUserId response:', { data, error });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('❌ Error fetching motorist by user ID:', error);
    return { data: null, error };
  }
};

// Create motorist profile (during signup)
export const createMotorist = async (motoristData) => {
  try {
    const { data, error } = await supabase
      .from('motorists')
      .insert([motoristData])
      .select()
      .single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Error creating motorist:', error);
    return { data: null, error };
  }
};

// Update motorist profile
export const updateMotorist = async (motoristId, updates) => {
  try {
    console.log('🔄 Updating motorist:', motoristId, 'with:', updates);
    
    const { data, error } = await supabase
      .from('motorists')
      .update(updates)
      .eq('id', motoristId)
      .select();

    if (error) {
      console.error('❌ Supabase error:', error);
      throw error;
    }

    if (!data || data.length === 0) {
      throw new Error('No motorist found with that ID');
    }

    console.log('✅ Update successful:', data[0]);
    return { data: data[0], error: null };
  } catch (error) {
    console.error('❌ Error updating motorist:', error);
    return { data: null, error };
  }
};

// Get motorist statistics
export const getMotoristStats = async (motoristId) => {
  try {
    console.log('📊 Getting stats for motorist:', motoristId);
    
    // Get total ratings
    const { count: ratingsCount, error: ratingsError } = await supabase
      .from('ratings')
      .select('*', { count: 'exact', head: true })
      .eq('motorist_id', motoristId);

    if (ratingsError) {
      console.error('Error getting ratings count:', ratingsError);
      throw ratingsError;
    }

    // Get average rating
    const { data: ratingsData, error: avgError } = await supabase
      .from('ratings')
      .select('rating')
      .eq('motorist_id', motoristId);

    if (avgError) {
      console.error('Error getting ratings data:', avgError);
      throw avgError;
    }

    const avgRating = ratingsData && ratingsData.length > 0
      ? ratingsData.reduce((sum, r) => sum + r.rating, 0) / ratingsData.length
      : 0;

    // Get total reports
    const { count: reportsCount, error: reportsError } = await supabase
      .from('reports')
      .select('*', { count: 'exact', head: true })
      .eq('motorist_id', motoristId);

    if (reportsError) {
      console.error('Error getting reports count:', reportsError);
      throw reportsError;
    }

    const stats = {
      totalRatings: ratingsCount || 0,
      averageRating: avgRating.toFixed(1),
      totalReports: reportsCount || 0
    };

    console.log('✅ Stats retrieved:', stats);
    
    return {
      data: stats,
      error: null
    };
  } catch (error) {
    console.error('❌ Error fetching motorist stats:', error);
    return { 
      data: {
        totalRatings: 0,
        averageRating: '0.0',
        totalReports: 0
      }, 
      error 
    };
  }
};

// Get all motorists (for admin)
export const getAllMotorists = async () => {
  try {
    const { data, error } = await supabase
      .from('motorists')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Error fetching all motorists:', error);
    return { data: null, error };
  }
};

// Get public motorist profile with ratings - ENHANCED VERSION
export const getPublicMotoristProfile = async (motoristId) => {
  try {
    console.log('🚀 getPublicMotoristProfile called');
    console.log('🔍 Looking for motorist ID:', motoristId);
    console.log('📝 ID type:', typeof motoristId);
    console.log('📏 ID length:', motoristId?.length);
    
    // Validate motoristId
    if (!motoristId) {
      console.error('❌ No motoristId provided!');
      return { data: null, error: { message: 'No motorist ID provided' } };
    }

    // Fetch the motorist profile
    console.log('📡 Querying Supabase for motorist...');
    const { data: motorist, error: motoristError } = await supabase
      .from('motorists')
      .select('*')
      .eq('id', motoristId)
      .single();

    console.log('📦 Motorist query result:', { motorist, motoristError });

    if (motoristError) {
      console.error('❌ Error fetching motorist:', motoristError);
      
      // Check if it's a "not found" error
      if (motoristError.code === 'PGRST116') {
        console.error('❌ Motorist not found in database!');
        return { 
          data: null, 
          error: { message: `No motorist found with ID: ${motoristId}` }
        };
      }
      
      throw motoristError;
    }

    if (!motorist) {
      console.warn('⚠️ No motorist data returned (but no error)');
      return { 
        data: null, 
        error: { message: 'Motorist profile not found' }
      };
    }

    console.log('✅ Motorist found:', motorist.name);

    // Get stats (with fallback to defaults)
    console.log('📊 Fetching stats...');
    const { data: statsData } = await getMotoristStats(motoristId);
    console.log('📊 Stats data:', statsData);
    
    // Get recent ratings
    console.log('⭐ Fetching recent ratings...');
    const { data: recentRatings, error: ratingsError } = await supabase
      .from('ratings')
      .select('rating, comment, created_at')
      .eq('motorist_id', motoristId)
      .gte('rating', 4)
      .not('comment', 'is', null)
      .order('created_at', { ascending: false })
      .limit(5);

    if (ratingsError) {
      console.warn('⚠️ Error fetching ratings (non-critical):', ratingsError);
    }

    console.log('⭐ Recent ratings:', recentRatings);

    const profileData = {
      ...motorist,
      avgRating: parseFloat(statsData?.averageRating) || 0,
      totalRatings: statsData?.totalRatings || 0,
      recentRatings: recentRatings || []
    };

    console.log('✅ Complete profile data assembled:', profileData);

    return {
      data: profileData,
      error: null
    };
  } catch (error) {
    console.error('💥 Unexpected error in getPublicMotoristProfile:', error);
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint
    });
    
    return { 
      data: null, 
      error: {
        message: error.message || 'Failed to load profile',
        code: error.code,
        details: error.details
      }
    };
  }
};

// Submit a customer rating - FIXED VERSION
export const submitRating = async (motoristId, ratingData) => {
  try {
    console.log('⭐ Submitting rating...');
    console.log('📍 Motorist ID:', motoristId);
    console.log('📊 Rating data:', ratingData);
    
    // Validate inputs
    if (!motoristId) {
      throw new Error('Motorist ID is required');
    }
    
    if (!ratingData.rating || ratingData.rating < 1 || ratingData.rating > 5) {
      throw new Error('Valid rating (1-5) is required');
    }

    // Prepare the data
    const insertData = {
      motorist_id: motoristId,
      rating: parseInt(ratingData.rating),
      comment: ratingData.comment?.trim() || null,
      created_at: new Date().toISOString()
    };

    console.log('📝 Insert data:', insertData);

    // Insert into database
    const { data, error } = await supabase
      .from('ratings')
      .insert([insertData])
      .select()
      .single();

    if (error) {
      console.error('❌ Supabase error:', error);
      console.error('Error code:', error.code);
      console.error('Error message:', error.message);
      console.error('Error details:', error.details);
      console.error('Error hint:', error.hint);
      throw error;
    }

    console.log('✅ Rating submitted successfully:', data);
    return { data, error: null };
  } catch (error) {
    console.error('❌ Error submitting rating:', error);
    return { 
      data: null, 
      error: {
        message: error.message || 'Failed to submit rating',
        code: error.code,
        details: error.details
      }
    };
  }
};

// Submit a customer report - FIXED VERSION
export const submitReport = async (motoristId, reportData) => {
  try {
    console.log('🚨 Submitting report...');
    console.log('📍 Motorist ID:', motoristId);
    console.log('📊 Report data:', reportData);
    
    // Validate inputs
    if (!motoristId) {
      throw new Error('Motorist ID is required');
    }
    
    if (!reportData.type) {
      throw new Error('Report type is required');
    }
    
    if (!reportData.description) {
      throw new Error('Report description is required');
    }

    // Prepare the data
    const insertData = {
      motorist_id: motoristId,
      report_type: reportData.type,
      description: reportData.description.trim(),
      incident_date: reportData.incidentDate || new Date().toISOString().split('T')[0],
      status: 'pending',
      created_at: new Date().toISOString()
    };

    console.log('📝 Insert data:', insertData);

    // Insert into database
    const { data, error } = await supabase
      .from('reports')
      .insert([insertData])
      .select()
      .single();

    if (error) {
      console.error('❌ Supabase error:', error);
      console.error('Error code:', error.code);
      console.error('Error message:', error.message);
      console.error('Error details:', error.details);
      console.error('Error hint:', error.hint);
      throw error;
    }

    console.log('✅ Report submitted successfully:', data);
    return { data, error: null };
  } catch (error) {
    console.error('❌ Error submitting report:', error);
    return { 
      data: null, 
      error: {
        message: error.message || 'Failed to submit report',
        code: error.code,
        details: error.details
      }
    };
  }
};

// Get all ratings for a motorist (for dashboard)
export const getMotoristRatings = async (motoristId) => {
  try {
    console.log('⭐ Fetching ratings for motorist:', motoristId);
    
    const { data, error } = await supabase
      .from('ratings')
      .select('*')
      .eq('motorist_id', motoristId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('❌ Error fetching ratings:', error);
      throw error;
    }

    console.log('✅ Ratings fetched:', data?.length || 0, 'ratings');
    return { data, error: null };
  } catch (error) {
    console.error('Error fetching motorist ratings:', error);
    return { data: [], error };
  }
};

// Get all reports for a motorist (for dashboard)
export const getMotoristReports = async (motoristId) => {
  try {
    console.log('🚨 Fetching reports for motorist:', motoristId);
    
    const { data, error } = await supabase
      .from('reports')
      .select('*')
      .eq('motorist_id', motoristId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('❌ Error fetching reports:', error);
      throw error;
    }

    console.log('✅ Reports fetched:', data?.length || 0, 'reports');
    return { data, error: null };
  } catch (error) {
    console.error('Error fetching motorist reports:', error);
    return { data: [], error };
  }
};