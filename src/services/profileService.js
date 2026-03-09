// FILE: src/services/profileService.js
// UPDATED - Works with Supabase instead of localStorage

/**
 * Calculate profile completion percentage
 * Works with both localStorage format AND Supabase format
 */
export const calculateProfileCompletion = (profile) => {
  if (!profile) return 0;
  
  const fields = [
    // Personal info (40%)
    profile.name ? 10 : 0,
    profile.email ? 10 : 0,
    profile.phone ? 10 : 0,
    (profile.profile_photo || profile.profilePhoto) ? 10 : 0,
    
    // Vehicle info (40%) - Check both formats
    (profile.vehicle_make || profile.vehicle?.make) ? 8 : 0,
    (profile.vehicle_model || profile.vehicle?.model) ? 8 : 0,
    (profile.vehicle_year || profile.vehicle?.year) ? 8 : 0,
    (profile.vehicle_color || profile.vehicle?.color) ? 8 : 0,
    (profile.vehicle_plate || profile.vehicle?.plateNumber) ? 8 : 0,
    
    // License info (20%)
    (profile.license_number || profile.license?.number) ? 10 : 0,
    (profile.license_expiry_date || profile.license?.expiryDate) ? 10 : 0
  ];
  
  return fields.reduce((sum, val) => sum + val, 0);
};

/**
 * Get incomplete profile fields
 */
export const getIncompleteFields = (profile) => {
  if (!profile) return [];
  
  const incomplete = [];
  
  // Check both database format and localStorage format
  if (!profile.phone) incomplete.push('Phone Number');
  if (!(profile.vehicle_make || profile.vehicle?.make)) incomplete.push('Vehicle Make');
  if (!(profile.vehicle_model || profile.vehicle?.model)) incomplete.push('Vehicle Model');
  if (!(profile.vehicle_year || profile.vehicle?.year)) incomplete.push('Vehicle Year');
  if (!(profile.vehicle_color || profile.vehicle?.color)) incomplete.push('Vehicle Color');
  if (!(profile.vehicle_plate || profile.vehicle?.plateNumber)) incomplete.push('License Plate');
  if (!(profile.vehicle_insurance || profile.vehicle?.insurance)) incomplete.push('Insurance Details');
  if (!(profile.license_number || profile.license?.number)) incomplete.push('License Number');
  if (!(profile.license_expiry_date || profile.license?.expiryDate)) incomplete.push('License Expiry Date');
  
  return incomplete;
};

/**
 * Check if profile is complete
 */
export const isProfileComplete = (profile) => {
  return calculateProfileCompletion(profile) === 100;
};

/**
 * Validate profile data
 */
export const validateProfile = (profileData) => {
  const errors = {};
  
  // Email validation
  if (profileData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profileData.email)) {
    errors.email = 'Invalid email format';
  }
  
  // Phone validation (basic)
  if (profileData.phone && !/^[+]?[\d\s()-]+$/.test(profileData.phone)) {
    errors.phone = 'Invalid phone format';
  }
  
  // Year validation (check both formats)
  const year = profileData.vehicle_year || profileData.vehicle?.year;
  if (year) {
    const yearInt = parseInt(year);
    const currentYear = new Date().getFullYear();
    if (yearInt < 1900 || yearInt > currentYear + 1) {
      errors.year = 'Invalid vehicle year';
    }
  }
  
  // License expiry validation (check both formats)
  const expiryDate = profileData.license_expiry_date || profileData.license?.expiryDate;
  if (expiryDate) {
    const expiry = new Date(expiryDate);
    const today = new Date();
    if (expiry < today) {
      errors.licenseExpiry = 'License has expired';
    }
  }
  
  return errors;
};

// Legacy functions for backwards compatibility - now just log warnings
export const getUserProfile = (userId) => {
  console.warn('⚠️ getUserProfile is deprecated. Use motoristProfile from AuthContext instead.');
  return null;
};

export const saveUserProfile = (userId, profileData) => {
  console.warn('⚠️ saveUserProfile is deprecated. Use updateMotorist from motoristService instead.');
};

export const initializeUserProfile = (userId, name, email) => {
  console.warn('⚠️ initializeUserProfile is deprecated. Profile is created during signup.');
  return null;
};

export const updateProfileField = (userId, field, value) => {
  console.warn('⚠️ updateProfileField is deprecated. Use updateMotorist from motoristService instead.');
  return null;
};

export const updateProfile = (userId, updates) => {
  console.warn('⚠️ updateProfile is deprecated. Use updateMotorist from motoristService instead.');
  return null;
};

export const updateVehicleInfo = (userId, vehicleData) => {
  console.warn('⚠️ updateVehicleInfo is deprecated. Use updateMotorist from motoristService instead.');
  return null;
};

export const updateLicenseInfo = (userId, licenseData) => {
  console.warn('⚠️ updateLicenseInfo is deprecated. Use updateMotorist from motoristService instead.');
  return null;
};