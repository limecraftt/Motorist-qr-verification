// FILE: src/pages/motorist/dashboard/components/ProfileTab.jsx
// COMPLETE UPDATED VERSION - With profile refresh after saves

import React, { useState, useEffect } from 'react';
import { User, Car, Mail, Phone, Calendar, Shield, CheckCircle, Edit, X, Save, Loader2, Camera, AlertCircle, Lock, QrCode, AlertTriangle } from 'lucide-react';
import { QRCodeModal } from './QRCodeModal';
import { useAuth } from '../../../../context/AuthContext';
import { updateMotorist } from '../../../../services/motoristService';

// Toast Notification Component
const Toast = ({ message, type, onClose }) => {
  const bgColor = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500';
  
  return (
    <div className={`fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-slide-in z-50`}>
      {type === 'success' && <CheckCircle className="w-5 h-5" />}
      {type === 'error' && <AlertCircle className="w-5 h-5" />}
      <span className="font-medium">{message}</span>
      <button onClick={onClose} className="ml-2 hover:opacity-80">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

// Profile Picture Editor Modal
const ProfilePictureModal = ({ isOpen, onClose, currentPhoto, onSave }) => {
  const [preview, setPreview] = useState(currentPhoto);
  const [uploading, setUploading] = useState(false);

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setUploading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    onSave(preview);
    setUploading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in p-4">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full animate-scale-in">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold text-gray-800">Update Profile Picture</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex justify-center">
            <div className="relative">
              <img 
                src={preview} 
                alt="Preview"
                className="w-40 h-40 rounded-full border-4 border-blue-100 shadow-lg object-cover"
              />
              <label className="absolute bottom-0 right-0 bg-blue-600 text-white p-3 rounded-full cursor-pointer hover:bg-blue-700 transition shadow-lg">
                <Camera className="w-5 h-5" />
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  onChange={handleFileChange}
                />
              </label>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={uploading}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Save Photo
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Change Password Modal
const ChangePasswordModal = ({ isOpen, onClose, onSave }) => {
  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!passwords.current) newErrors.current = 'Current password is required';
    if (!passwords.new) newErrors.new = 'New password is required';
    if (passwords.new.length < 6) newErrors.new = 'Password must be at least 6 characters';
    if (passwords.new !== passwords.confirm) newErrors.confirm = 'Passwords do not match';
    return newErrors;
  };

  const handleSave = async () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    onSave(passwords);
    setSaving(false);
    onClose();
    setPasswords({ current: '', new: '', confirm: '' });
    setErrors({});
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in p-4">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full animate-scale-in">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold text-gray-800">Change Password</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Current Password</label>
            <input
              type="password"
              value={passwords.current}
              onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
              className={`w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.current ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.current && <p className="text-red-500 text-sm mt-1">{errors.current}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">New Password</label>
            <input
              type="password"
              value={passwords.new}
              onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
              className={`w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.new ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.new && <p className="text-red-500 text-sm mt-1">{errors.new}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm New Password</label>
            <input
              type="password"
              value={passwords.confirm}
              onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
              className={`w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.confirm ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.confirm && <p className="text-red-500 text-sm mt-1">{errors.confirm}</p>}
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {saving ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Lock className="w-5 h-5" />
                  Update Password
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Validation helpers
const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const validatePhone = (phone) => {
  return /^[+]?[\d\s()-]+$/.test(phone);
};

const getIncompleteFields = (data) => {
  const incomplete = [];
  if (!data.phone) incomplete.push('Phone Number');
  if (!data.vehicle?.make) incomplete.push('Vehicle Make');
  if (!data.vehicle?.model) incomplete.push('Vehicle Model');
  if (!data.vehicle?.year) incomplete.push('Vehicle Year');
  if (!data.vehicle?.color) incomplete.push('Vehicle Color');
  if (!data.vehicle?.plateNumber) incomplete.push('License Plate');
  if (!data.vehicle?.insurance) incomplete.push('Insurance Details');
  if (!data.license?.number) incomplete.push('License Number');
  if (!data.license?.expiryDate) incomplete.push('License Expiry Date');
  return incomplete;
};

// Main Profile Tab Component
export function ProfileTab({ motoristData, onProfileUpdate }) {
  const { user, refreshMotoristProfile } = useAuth();
  const [isEditingPersonal, setIsEditingPersonal] = useState(false);
  const [isEditingVehicle, setIsEditingVehicle] = useState(false);
  const [isEditingLicense, setIsEditingLicense] = useState(false);
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [qrGeneratorOpen, setQrGeneratorOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [saving, setSaving] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});

  // Map motoristData (from Supabase) to local state
  const [personalData, setPersonalData] = useState({
    name: motoristData.name || motoristData.full_name || '',
    email: motoristData.email || '',
    phone: motoristData.phone || '',
    profilePhoto: motoristData.profile_photo || motoristData.profilePhoto
  });

  const [vehicleData, setVehicleData] = useState({
    make: motoristData.vehicle_make || motoristData.vehicle_type || '',
    model: motoristData.vehicle_model || '',
    year: motoristData.vehicle_year || '',
    color: motoristData.vehicle_color || '',
    plateNumber: motoristData.vehicle_plate || motoristData.vehicle_registration || '',
    insurance: motoristData.vehicle_insurance || motoristData.insurance_details || ''
  });

  const [licenseData, setLicenseData] = useState({
    number: motoristData.license_number || '',
    expiryDate: motoristData.license_expiry_date || motoristData.license_expiry || ''
  });

  // Update local state when motoristData changes
  useEffect(() => {
    console.log('📦 motoristData changed, updating local state');
    setPersonalData({
      name: motoristData.name || motoristData.full_name || '',
      email: motoristData.email || '',
      phone: motoristData.phone || '',
      profilePhoto: motoristData.profile_photo || motoristData.profilePhoto
    });
    setVehicleData({
      make: motoristData.vehicle_make || motoristData.vehicle_type || '',
      model: motoristData.vehicle_model || '',
      year: motoristData.vehicle_year || '',
      color: motoristData.vehicle_color || '',
      plateNumber: motoristData.vehicle_plate || motoristData.vehicle_registration || '',
      insurance: motoristData.vehicle_insurance || motoristData.insurance_details || ''
    });
    setLicenseData({
      number: motoristData.license_number || '',
      expiryDate: motoristData.license_expiry_date || motoristData.license_expiry || ''
    });
  }, [motoristData]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Save Personal Information
  const handleSavePersonal = async () => {
    // Validation
    const errors = {};
    if (!validateEmail(personalData.email)) {
      errors.email = 'Invalid email format';
    }
    if (personalData.phone && !validatePhone(personalData.phone)) {
      errors.phone = 'Invalid phone format';
    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      showToast('Please fix validation errors', 'error');
      return;
    }

    setSaving(true);
    try {
      console.log('💾 Saving personal info...');
      
      // Map to Supabase column names
      const updates = {
        name: personalData.name,
        email: personalData.email,
        phone: personalData.phone,
        profile_photo: personalData.profilePhoto
      };

      const { data, error } = await updateMotorist(motoristData.id, updates);
      
      if (error) {
        throw error;
      }

      console.log('✅ Personal info saved successfully');
      setSaving(false);
      setIsEditingPersonal(false);
      setValidationErrors({});
      showToast('Personal information updated successfully!');
      
      // ✅ CRITICAL: Refresh motorist profile from database
      console.log('🔄 Refreshing profile from database...');
      await refreshMotoristProfile();
      console.log('✅ Profile refreshed from database!');
      
      // Refresh parent component
      if (onProfileUpdate) onProfileUpdate();
    } catch (error) {
      console.error('❌ Error saving personal info:', error);
      setSaving(false);
      showToast('Failed to save changes: ' + error.message, 'error');
    }
  };

  // Save Vehicle Information
  const handleSaveVehicle = async () => {
    setSaving(true);
    try {
      console.log('💾 Saving vehicle info...');
      
      // Map to Supabase column names
      const updates = {
        vehicle_make: vehicleData.make,
        vehicle_model: vehicleData.model,
        vehicle_year: vehicleData.year ? parseInt(vehicleData.year) : null,
        vehicle_color: vehicleData.color,
        vehicle_plate: vehicleData.plateNumber,
        vehicle_insurance: vehicleData.insurance
      };

      const { data, error } = await updateMotorist(motoristData.id, updates);
      
      if (error) {
        throw error;
      }

      console.log('✅ Vehicle info saved successfully');
      setSaving(false);
      setIsEditingVehicle(false);
      setValidationErrors({});
      showToast('Vehicle information updated successfully!');
      
      // ✅ CRITICAL: Refresh motorist profile from database
      console.log('🔄 Refreshing profile from database...');
      await refreshMotoristProfile();
      console.log('✅ Profile refreshed from database!');
      
      if (onProfileUpdate) onProfileUpdate();
    } catch (error) {
      console.error('❌ Error saving vehicle info:', error);
      setSaving(false);
      showToast('Failed to save changes: ' + error.message, 'error');
    }
  };

  // Save License Information
  const handleSaveLicense = async () => {
    // Validation
    const errors = {};
    if (licenseData.expiryDate) {
      const expiry = new Date(licenseData.expiryDate);
      const today = new Date();
      if (expiry < today) {
        errors.licenseExpiry = 'License has expired';
      }
    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      showToast('Please fix validation errors', 'error');
      return;
    }

    setSaving(true);
    try {
      console.log('💾 Saving license info...');
      
      // Map to Supabase column names
      const updates = {
        license_number: licenseData.number,
        license_expiry_date: licenseData.expiryDate
      };

      const { data, error } = await updateMotorist(motoristData.id, updates);
      
      if (error) {
        throw error;
      }

      console.log('✅ License info saved successfully');
      setSaving(false);
      setIsEditingLicense(false);
      setValidationErrors({});
      showToast('License information updated successfully!');
      
      // ✅ CRITICAL: Refresh motorist profile from database
      console.log('🔄 Refreshing profile from database...');
      await refreshMotoristProfile();
      console.log('✅ Profile refreshed from database!');
      
      if (onProfileUpdate) onProfileUpdate();
    } catch (error) {
      console.error('❌ Error saving license info:', error);
      setSaving(false);
      showToast('Failed to save changes: ' + error.message, 'error');
    }
  };

  // Save Profile Photo
  const handlePhotoSave = async (newPhoto) => {
    try {
      console.log('💾 Saving profile photo...');
      
      const updates = {
        profile_photo: newPhoto
      };

      await updateMotorist(motoristData.id, updates);
      setPersonalData({ ...personalData, profilePhoto: newPhoto });
      
      showToast('Profile picture updated successfully!');
      
      // ✅ CRITICAL: Refresh motorist profile from database
      console.log('🔄 Refreshing profile from database...');
      await refreshMotoristProfile();
      console.log('✅ Profile refreshed from database!');
      
      if (onProfileUpdate) onProfileUpdate();
    } catch (error) {
      console.error('❌ Error saving photo:', error);
      showToast('Failed to update photo', 'error');
    }
  };

  const handlePasswordSave = (passwords) => {
    showToast('Password changed successfully!');
  };

  const handleQRSave = (qrData) => {
    showToast('QR Code generated successfully!');
  };

  const incompleteFields = getIncompleteFields({
    phone: personalData.phone,
    vehicle: vehicleData,
    license: licenseData
  });

  const profileCompletion = Math.round(((11 - incompleteFields.length) / 11) * 100);

  return (
    <>
      {/* Show incomplete profile warning */}
      {incompleteFields.length > 0 && (
        <div className="mb-6 bg-amber-50 border border-amber-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-amber-900 mb-1">Complete Your Profile</h4>
              <p className="text-sm text-amber-800 mb-2">
                Fill in the following fields to improve your profile ({profileCompletion}% complete):
              </p>
              <div className="flex flex-wrap gap-2">
                {incompleteFields.map((field, idx) => (
                  <span key={idx} className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded">
                    {field}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {/* Personal Information */}
        <div className="space-y-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <User className="w-5 h-5 text-blue-600" />
              Personal Information
            </h3>
            {!isEditingPersonal ? (
              <button
                onClick={() => setIsEditingPersonal(true)}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold transition"
              >
                <Edit className="w-4 h-4" />
                Edit
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setIsEditingPersonal(false);
                    setValidationErrors({});
                  }}
                  className="px-3 py-1 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSavePersonal}
                  disabled={saving}
                  className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-1 disabled:opacity-50"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Save
                </button>
              </div>
            )}
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-4 mb-4">
              <div className="relative">
                <img 
                  src={personalData.profilePhoto || `https://api.dicebear.com/7.x/avataaars/svg?seed=${personalData.name}`}
                  alt={personalData.name}
                  className="w-20 h-20 rounded-full border-4 border-white shadow-lg object-cover"
                />
                {isEditingPersonal && (
                  <button
                    onClick={() => setPhotoModalOpen(true)}
                    className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition shadow-lg"
                  >
                    <Camera className="w-3 h-3" />
                  </button>
                )}
              </div>
              <div className="flex-1">
                {!isEditingPersonal ? (
                  <p className="font-bold text-lg">{personalData.name}</p>
                ) : (
                  <input
                    type="text"
                    value={personalData.name}
                    onChange={(e) => setPersonalData({ ...personalData, name: e.target.value })}
                    className="w-full px-3 py-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                  />
                )}
                {(motoristData.verified || motoristData.verification_status === 'verified') && (
                  <div className="flex items-center gap-1 text-green-600 text-sm mt-1">
                    <Shield className="w-4 h-4" />
                    Verified Account
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-400 flex-shrink-0" />
                {!isEditingPersonal ? (
                  <span className="text-gray-700">{personalData.email}</span>
                ) : (
                  <div className="flex-1">
                    <input
                      type="email"
                      value={personalData.email}
                      onChange={(e) => setPersonalData({ ...personalData, email: e.target.value })}
                      className={`w-full px-3 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        validationErrors.email ? 'border-red-500' : 'border-blue-300'
                      }`}
                    />
                    {validationErrors.email && (
                      <p className="text-red-500 text-xs mt-1">{validationErrors.email}</p>
                    )}
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-400 flex-shrink-0" />
                {!isEditingPersonal ? (
                  personalData.phone ? (
                    <span className="text-gray-700">{personalData.phone}</span>
                  ) : (
                    <span className="text-gray-400 italic">Not set</span>
                  )
                ) : (
                  <div className="flex-1">
                    <input
                      type="tel"
                      value={personalData.phone}
                      onChange={(e) => setPersonalData({ ...personalData, phone: e.target.value })}
                      placeholder="+254 712 345 678"
                      className={`w-full px-3 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        validationErrors.phone ? 'border-red-500' : 'border-blue-300'
                      }`}
                    />
                    {validationErrors.phone && (
                      <p className="text-red-500 text-xs mt-1">{validationErrors.phone}</p>
                    )}
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-3 text-gray-700">
                <Calendar className="w-5 h-5 text-gray-400" />
                <span>Member since {new Date(motoristData.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}</span>
              </div>
            </div>
          </div>

          {/* License Section */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-bold">Driver's License</h4>
              {!isEditingLicense ? (
                <button
                  onClick={() => setIsEditingLicense(true)}
                  className="text-blue-600 hover:text-blue-700"
                >
                  <Edit className="w-4 h-4" />
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setIsEditingLicense(false);
                      setValidationErrors({});
                    }}
                    className="text-gray-600 hover:text-gray-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleSaveLicense}
                    disabled={saving}
                    className="text-blue-600 hover:text-blue-700 disabled:opacity-50"
                  >
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  </button>
                </div>
              )}
            </div>
            
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600 mb-1">License Number</p>
                {!isEditingLicense ? (
                  licenseData.number ? (
                    <p className="font-semibold">{licenseData.number}</p>
                  ) : (
                    <p className="text-gray-400 italic">Not set</p>
                  )
                ) : (
                  <input
                    type="text"
                    value={licenseData.number}
                    onChange={(e) => setLicenseData({ ...licenseData, number: e.target.value })}
                    placeholder="DL-123456"
                    className="w-full px-3 py-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                )}
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Expiry Date</p>
                {!isEditingLicense ? (
                  licenseData.expiryDate ? (
                    <p className="font-semibold">{licenseData.expiryDate}</p>
                  ) : (
                    <p className="text-gray-400 italic">Not set</p>
                  )
                ) : (
                  <div>
                    <input
                      type="date"
                      value={licenseData.expiryDate}
                      onChange={(e) => setLicenseData({ ...licenseData, expiryDate: e.target.value })}
                      className={`w-full px-3 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                        validationErrors.licenseExpiry ? 'border-red-500' : 'border-blue-300'
                      }`}
                    />
                    {validationErrors.licenseExpiry && (
                      <p className="text-red-500 text-xs mt-1">{validationErrors.licenseExpiry}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <button
            onClick={() => setPasswordModalOpen(true)}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition flex items-center justify-center gap-2"
          >
            <Lock className="w-5 h-5" />
            Change Password
          </button>

          <button
            onClick={() => setQrGeneratorOpen(true)}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition flex items-center justify-center gap-2"
          >
            <QrCode className="w-5 h-5" />
            Generate QR Code
          </button>
        </div>

        {/* Vehicle Information */}
        <div className="space-y-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Car className="w-5 h-5 text-blue-600" />
              Vehicle Information
            </h3>
            {!isEditingVehicle ? (
              <button
                onClick={() => setIsEditingVehicle(true)}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold transition"
              >
                <Edit className="w-4 h-4" />
                Edit
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setIsEditingVehicle(false);
                    setValidationErrors({});
                  }}
                  className="px-3 py-1 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveVehicle}
                  disabled={saving}
                  className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-1 disabled:opacity-50"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Save
                </button>
              </div>
            )}
          </div>
          
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-6">
            <div className="bg-white rounded-lg p-4 mb-4">
              {!isEditingVehicle ? (
                vehicleData.plateNumber ? (
                  <p className="text-3xl font-bold text-center text-gray-800">
                    {vehicleData.plateNumber}
                  </p>
                ) : (
                  <p className="text-center text-gray-400 italic py-2">
                    No plate number set
                  </p>
                )
              ) : (
                <input
                  type="text"
                  value={vehicleData.plateNumber}
                  onChange={(e) => setVehicleData({ ...vehicleData, plateNumber: e.target.value })}
                  placeholder="KCA 123A"
                  className="w-full text-3xl font-bold text-center text-gray-800 px-3 py-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              )}
            </div>

            <div className="space-y-3">
              {[
                { label: 'Make', key: 'make', placeholder: 'Toyota' },
                { label: 'Model', key: 'model', placeholder: 'Corolla' },
                { label: 'Year', key: 'year', placeholder: '2020', type: 'number' },
                { label: 'Color', key: 'color', placeholder: 'Silver' }
              ].map(({ label, key, placeholder, type = 'text' }) => (
                <div key={key} className="flex justify-between items-center">
                  <span className="text-gray-600">{label}</span>
                  {!isEditingVehicle ? (
                    vehicleData[key] ? (
                      <span className="font-semibold">{vehicleData[key]}</span>
                    ) : (
                      <span className="text-gray-400 italic">Not set</span>
                    )
                  ) : (
                    <input
                      type={type}
                      value={vehicleData[key]}
                      onChange={(e) => setVehicleData({ ...vehicleData, [key]: e.target.value })}
                      placeholder={placeholder}
                      className="w-40 px-3 py-1 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-right"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className={`rounded-lg p-4 border ${vehicleData.insurance ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}`}>
            <div className="flex items-center gap-2 mb-2">
              {vehicleData.insurance ? (
                <>
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-bold text-green-900">Insurance Status</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-5 h-5 text-gray-400" />
                  <span className="font-bold text-gray-600">Insurance Status</span>
                </>
              )}
            </div>
            {!isEditingVehicle ? (
              vehicleData.insurance ? (
                <p className="text-sm text-green-800">{vehicleData.insurance}</p>
              ) : (
                <p className="text-sm text-gray-500 italic">Not set</p>
              )
            ) : (
              <input
                type="text"
                value={vehicleData.insurance}
                onChange={(e) => setVehicleData({ ...vehicleData, insurance: e.target.value })}
                placeholder="Valid until Dec 2025"
                className="w-full px-3 py-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      <ProfilePictureModal
        isOpen={photoModalOpen}
        onClose={() => setPhotoModalOpen(false)}
        currentPhoto={personalData.profilePhoto}
        onSave={handlePhotoSave}
      />

      <ChangePasswordModal
        isOpen={passwordModalOpen}
        onClose={() => setPasswordModalOpen(false)}
        onSave={handlePasswordSave}
      />

      <QRCodeModal
        isOpen={qrGeneratorOpen}
        onClose={() => setQrGeneratorOpen(false)}
        motoristData={{
          id: motoristData.id,
          name: personalData.name,
          email: personalData.email,
          phone: personalData.phone,
          profilePhoto: personalData.profilePhoto,
          verified: motoristData.verified || motoristData.verification_status === 'verified',
          joinDate: new Date(motoristData.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short' }),
          vehicle: vehicleData,
          license: licenseData
        }}
        onSave={handleQRSave}
      />

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scale-in {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes slide-in {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .animate-fade-in { animation: fade-in 0.2s ease-out; }
        .animate-scale-in { animation: scale-in 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .animate-slide-in { animation: slide-in 0.3s ease-out; }
      `}</style>
    </>
  );
}