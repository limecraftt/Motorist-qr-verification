import { supabase } from '../lib/supabaseClient';

// Submit a new report
export const submitReport = async (reportData) => {
  try {
    const { data, error } = await supabase
      .from('reports')
      .insert([reportData])
      .select()
      .single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Error submitting report:', error);
    return { data: null, error };
  }
};

// Get reports for a motorist
export const getReportsForMotorist = async (motoristId) => {
  try {
    const { data, error } = await supabase
      .from('reports')
      .select('*')
      .eq('motorist_id', motoristId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Error fetching reports:', error);
    return { data: null, error };
  }
};

// Get all reports (for admin)
export const getAllReports = async () => {
  try {
    const { data, error } = await supabase
      .from('reports')
      .select(`
        *,
        motorists (
          name,
          email,
          phone,
          vehicle_plate
        )
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Error fetching all reports:', error);
    return { data: null, error };
  }
};

// Update report status (admin only)
export const updateReportStatus = async (reportId, status, adminNotes = '') => {
  try {
    const updates = {
      status,
      admin_notes: adminNotes
    };

    if (status === 'resolved') {
      updates.resolved_at = new Date().toISOString();
    }

    const { data, error } = await supabase
      .from('reports')
      .update(updates)
      .eq('id', reportId)
      .select()
      .single();

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error('Error updating report status:', error);
    return { data: null, error };
  }
};

// Get report statistics
export const getReportStats = async () => {
  try {
    // Get total reports
    const { count: totalReports, error: totalError } = await supabase
      .from('reports')
      .select('*', { count: 'exact', head: true });

    if (totalError) throw totalError;

    // Get pending reports
    const { count: pendingReports, error: pendingError } = await supabase
      .from('reports')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'pending');

    if (pendingError) throw pendingError;

    // Get reports by type
    const { data: reportsByType, error: typeError } = await supabase
      .from('reports')
      .select('issue_type');

    if (typeError) throw typeError;

    const typeBreakdown = {};
    reportsByType.forEach(r => {
      typeBreakdown[r.issue_type] = (typeBreakdown[r.issue_type] || 0) + 1;
    });

    return {
      data: {
        totalReports: totalReports || 0,
        pendingReports: pendingReports || 0,
        typeBreakdown
      },
      error: null
    };
  } catch (error) {
    console.error('Error fetching report stats:', error);
    return { data: null, error };
  }
};