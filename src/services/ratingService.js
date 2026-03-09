import { supabase } from '../lib/supabaseClient';

// Submit a new rating
export const submitRating = async (ratingData) => {
  try {
    const { data, error } = await supabase
      .from('ratings')
      .insert([ratingData])
      .select()
      .single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Error submitting rating:', error);
    return { data: null, error };
  }
};

// Get ratings for a motorist
export const getRatingsForMotorist = async (motoristId, limit = 10) => {
  try {
    const { data, error } = await supabase
      .from('ratings')
      .select('*')
      .eq('motorist_id', motoristId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Error fetching ratings:', error);
    return { data: null, error };
  }
};

// Get rating statistics for a motorist
export const getRatingStats = async (motoristId) => {
  try {
    const { data, error } = await supabase
      .from('ratings')
      .select('rating, driving_behavior, vehicle_condition, professionalism')
      .eq('motorist_id', motoristId);

    if (error) throw error;

    if (data.length === 0) {
      return {
        data: {
          averageRating: 0,
          totalRatings: 0,
          ratingBreakdown: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
          categoryAverages: {
            drivingBehavior: 0,
            vehicleCondition: 0,
            professionalism: 0
          }
        },
        error: null
      };
    }

    // Calculate average rating
    const avgRating = data.reduce((sum, r) => sum + r.rating, 0) / data.length;

    // Rating breakdown
    const breakdown = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    data.forEach(r => breakdown[r.rating]++);

    // Category averages
    const categories = {
      drivingBehavior: data.filter(r => r.driving_behavior).reduce((sum, r) => sum + r.driving_behavior, 0) / data.filter(r => r.driving_behavior).length || 0,
      vehicleCondition: data.filter(r => r.vehicle_condition).reduce((sum, r) => sum + r.vehicle_condition, 0) / data.filter(r => r.vehicle_condition).length || 0,
      professionalism: data.filter(r => r.professionalism).reduce((sum, r) => sum + r.professionalism, 0) / data.filter(r => r.professionalism).length || 0
    };

    return {
      data: {
        averageRating: avgRating.toFixed(1),
        totalRatings: data.length,
        ratingBreakdown: breakdown,
        categoryAverages: categories
      },
      error: null
    };
  } catch (error) {
    console.error('Error calculating rating stats:', error);
    return { data: null, error };
  }
};

// Get all ratings (for admin)
export const getAllRatings = async (limit = 50) => {
  try {
    const { data, error } = await supabase
      .from('ratings')
      .select(`
        *,
        motorists (
          name,
          email,
          vehicle_plate
        )
      `)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Error fetching all ratings:', error);
    return { data: null, error };
  }
};