// FILE: src/pages/public/PublicProfile.jsx
// FIXED - Displays correct motorist data with proper field mapping

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Star, MapPin, Car, Shield, AlertCircle, ThumbsUp, Clock, CheckCircle, Phone, Mail, Calendar } from 'lucide-react';
import { getPublicMotoristProfile, submitRating, submitReport } from '../../services/motoristService';

const PublicProfile = () => {
  const { motoristId } = useParams();
  const [motorist, setMotorist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showRatingForm, setShowRatingForm] = useState(false);
  const [showReportForm, setShowReportForm] = useState(false);

  useEffect(() => {
    console.log('🔍 PublicProfile mounted with motoristId:', motoristId);
    console.log('📍 Full URL:', window.location.href);
    
    if (motoristId) {
      fetchMotoristProfile();
    } else {
      console.error('❌ No motoristId found in URL params!');
      setError('Invalid profile URL');
      setLoading(false);
    }
  }, [motoristId]);

  const fetchMotoristProfile = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('🚀 Fetching profile for motorist ID:', motoristId);
      
      const { data, error: fetchError } = await getPublicMotoristProfile(motoristId);
      
      console.log('📦 Response data:', data);
      console.log('❌ Response error:', fetchError);
      
      if (fetchError) {
        console.error('❌ Error fetching profile:', fetchError);
        setError(fetchError.message || 'Failed to load profile');
        setMotorist(null);
      } else if (data) {
        console.log('✅ Profile loaded successfully:', data);
        setMotorist(data);
      } else {
        console.warn('⚠️ No data returned (profile not found)');
        setError('Profile not found');
        setMotorist(null);
      }
    } catch (err) {
      console.error('💥 Unexpected error:', err);
      setError(err.message || 'An unexpected error occurred');
      setMotorist(null);
    } finally {
      setLoading(false);
    }
  };

  const RatingStars = ({ rating, size = 20 }) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            className={star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
          />
        ))}
      </div>
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
          <p className="mt-2 text-sm text-gray-500">ID: {motoristId}</p>
        </div>
      </div>
    );
  }

  if (error || !motorist) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
          <AlertCircle className="mx-auto text-red-500 mb-4" size={48} />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Profile Not Found</h2>
          <p className="text-gray-600 mb-4">
            {error || 'This QR code may be invalid or expired.'}
          </p>
          
          {/* Debug Info */}
          <div className="mt-6 p-4 bg-gray-100 rounded-lg text-left text-xs">
            <p className="font-bold mb-2">Debug Information:</p>
            <p className="mb-1"><strong>Motorist ID:</strong> {motoristId || 'Not found'}</p>
            <p className="mb-1"><strong>URL:</strong> {window.location.href}</p>
            <p className="mb-1"><strong>Error:</strong> {error || 'No data returned'}</p>
          </div>

          <button
            onClick={() => window.location.href = '/'}
            className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Shield className="mx-auto mb-2" size={32} />
          <h1 className="text-2xl font-bold">Motorist Verification Portal</h1>
          <p className="text-blue-100 text-sm mt-1">Verified Motorist Profile</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-6">
          {/* Profile Header */}
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-8 text-white text-center relative">
            <div className="absolute top-4 right-4">
              {motorist.verified && (
                <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <Shield size={14} />
                  VERIFIED
                </div>
              )}
            </div>
            
            <img
              src={motorist.profile_photo || `https://api.dicebear.com/7.x/avataaars/svg?seed=${motorist.name}`}
              alt={motorist.name}
              className="w-32 h-32 rounded-full mx-auto border-4 border-white shadow-lg mb-4 object-cover"
            />
            <h2 className="text-3xl font-bold mb-2">{motorist.name}</h2>
            
            <div className="flex items-center justify-center gap-2 mb-4">
              <RatingStars rating={Math.round(motorist.avgRating)} size={24} />
              <span className="text-2xl font-bold">{motorist.avgRating.toFixed(1)}</span>
              <span className="text-blue-100">({motorist.totalRatings} ratings)</span>
            </div>

            {/* Vehicle Information */}
            {motorist.vehicle_plate && (
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 max-w-md mx-auto">
                <div className="flex items-center justify-center gap-2 text-sm mb-2">
                  <Car size={16} />
                  <span className="font-semibold text-lg">{motorist.vehicle_plate}</span>
                </div>
                {(motorist.vehicle_make || motorist.vehicle_model) && (
                  <div className="text-sm">
                    <span>{motorist.vehicle_make} {motorist.vehicle_model}</span>
                    {motorist.vehicle_year && <span> • {motorist.vehicle_year}</span>}
                    {motorist.vehicle_color && <span> • {motorist.vehicle_color}</span>}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Profile Details */}
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Personal Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {/* Email */}
              {motorist.email && (
                <div className="bg-blue-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <Mail size={16} />
                    <p className="text-xs font-semibold">EMAIL</p>
                  </div>
                  <p className="font-semibold text-gray-800">{motorist.email}</p>
                </div>
              )}
              
              {/* Phone */}
              {motorist.phone && (
                <div className="bg-blue-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <Phone size={16} />
                    <p className="text-xs font-semibold">PHONE</p>
                  </div>
                  <p className="font-semibold text-gray-800">{motorist.phone}</p>
                </div>
              )}
              
              {/* License Number */}
              {motorist.license_number && (
                <div className="bg-blue-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <Shield size={16} />
                    <p className="text-xs font-semibold">DRIVER'S LICENSE</p>
                  </div>
                  <p className="font-semibold text-gray-800">{motorist.license_number}</p>
                </div>
              )}
              
              {/* License Expiry */}
              {motorist.license_expiry_date && (
                <div className="bg-blue-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <Calendar size={16} />
                    <p className="text-xs font-semibold">LICENSE EXPIRY</p>
                  </div>
                  <p className="font-semibold text-gray-800">
                    {new Date(motorist.license_expiry_date).toLocaleDateString()}
                  </p>
                </div>
              )}
              
              {/* Member Since */}
              <div className="bg-blue-50 rounded-xl p-4">
                <p className="text-xs text-gray-600 mb-1">MEMBER SINCE</p>
                <p className="font-semibold text-gray-800">
                  {new Date(motorist.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
                </p>
              </div>

              {/* Insurance */}
              {motorist.vehicle_insurance && (
                <div className="bg-blue-50 rounded-xl p-4">
                  <p className="text-xs text-gray-600 mb-1">INSURANCE</p>
                  <p className="font-semibold text-gray-800">{motorist.vehicle_insurance}</p>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setShowRatingForm(true)}
                className="bg-gradient-to-r from-green-500 to-green-600 text-white py-4 rounded-xl font-bold hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                <ThumbsUp size={20} />
                Rate Motorist
              </button>
              <button
                onClick={() => setShowReportForm(true)}
                className="bg-gradient-to-r from-red-500 to-red-600 text-white py-4 rounded-xl font-bold hover:from-red-600 hover:to-red-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                <AlertCircle size={20} />
                Report Issue
              </button>
            </div>
          </div>
        </div>

        {/* Recent Ratings */}
        {motorist.recentRatings && motorist.recentRatings.length > 0 && (
          <div className="bg-white rounded-3xl shadow-xl p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Clock size={24} className="text-blue-600" />
              Recent Ratings
            </h3>
            <div className="space-y-4">
              {motorist.recentRatings.map((rating, index) => (
                <div key={index} className="border-l-4 border-blue-500 pl-4 py-2 bg-blue-50 rounded-r-xl">
                  <div className="flex items-center gap-2 mb-2">
                    <RatingStars rating={rating.rating} size={16} />
                    <span className="text-xs text-gray-500">{formatDate(rating.created_at)}</span>
                  </div>
                  <p className="text-gray-700 text-sm">{rating.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Trust Badge */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <Shield className="inline-block mb-1" size={16} />
          <p>This profile is verified by the Motorist QR Verification System</p>
        </div>
      </div>

      {/* Rating Form Modal */}
      {showRatingForm && (
        <RatingFormModal
          motoristId={motoristId}
          motoristName={motorist.name}
          onClose={() => setShowRatingForm(false)}
          onSuccess={() => {
            setShowRatingForm(false);
            fetchMotoristProfile(); // Refresh to show new rating
          }}
        />
      )}

      {/* Report Form Modal */}
      {showReportForm && (
        <ReportFormModal
          motoristId={motoristId}
          motoristName={motorist.name}
          onClose={() => setShowReportForm(false)}
          onSuccess={() => setShowReportForm(false)}
        />
      )}
    </div>
  );
};

// Rating Form Modal Component (unchanged)
const RatingFormModal = ({ motoristId, motoristName, onClose, onSuccess }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [hoveredRating, setHoveredRating] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) return;

    setSubmitting(true);
    const { data, error } = await submitRating(motoristId, { rating, comment });

    if (!error) {
      setSubmitted(true);
      setTimeout(() => {
        onSuccess();
      }, 2000);
    } else {
      console.error('Error submitting rating:', error);
      alert('Failed to submit rating. Please try again.');
    }
    setSubmitting(false);
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
          <CheckCircle className="mx-auto text-green-500 mb-4" size={64} />
          <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
          <p className="text-gray-600">Your rating has been submitted successfully.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
        <h3 className="text-2xl font-bold mb-2">Rate {motoristName}</h3>
        <p className="text-gray-600 mb-6">Share your experience with other passengers</p>

        <form onSubmit={handleSubmit}>
          {/* Star Rating */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Your Rating
            </label>
            <div className="flex gap-2 justify-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    size={40}
                    className={
                      star <= (hoveredRating || rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Comment */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Comment (Optional)
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share more details about your experience..."
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="4"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-xl font-bold hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={rating === 0 || submitting}
              className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-xl font-bold hover:from-green-600 hover:to-green-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'Submitting...' : 'Submit Rating'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Report Form Modal Component (unchanged)
const ReportFormModal = ({ motoristId, motoristName, onClose, onSuccess }) => {
  const [reportType, setReportType] = useState('');
  const [description, setDescription] = useState('');
  const [incidentDate, setIncidentDate] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const reportTypes = [
    'Dangerous Driving',
    'Rude Behavior',
    'Overcharging',
    'Vehicle Condition',
    'Other'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!reportType || !description) return;

    setSubmitting(true);
    const { data, error } = await submitReport(motoristId, {
      type: reportType,
      description,
      incidentDate
    });

    if (!error) {
      setSubmitted(true);
      setTimeout(() => {
        onSuccess();
      }, 2000);
    } else {
      console.error('Error submitting report:', error);
      alert('Failed to submit report. Please try again.');
    }
    setSubmitting(false);
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
          <CheckCircle className="mx-auto text-green-500 mb-4" size={64} />
          <h3 className="text-2xl font-bold mb-2">Report Submitted</h3>
          <p className="text-gray-600">Thank you for helping keep our community safe.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
        <h3 className="text-2xl font-bold mb-2">Report Issue</h3>
        <p className="text-gray-600 mb-6">Report: {motoristName}</p>

        <form onSubmit={handleSubmit}>
          {/* Report Type */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Issue Type *
            </label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select issue type</option>
              {reportTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Incident Date */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Incident Date
            </label>
            <input
              type="date"
              value={incidentDate}
              onChange={(e) => setIncidentDate(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Description */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Please describe what happened..."
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="4"
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-xl font-bold hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!reportType || !description || submitting}
              className="flex-1 bg-gradient-to-r from-red-500 to-red-600 text-white py-3 rounded-xl font-bold hover:from-red-600 hover:to-red-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'Submitting...' : 'Submit Report'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PublicProfile;