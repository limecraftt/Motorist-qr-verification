// FILE: src/pages/motorist/dashboard/components/DashboardHeader.jsx
// ========================================
import React, { useState, useRef, useEffect } from 'react';
import { QrCode, Bell, User, Settings, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '../../../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const DashboardHeader = ({ motoristData, onProfileClick }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleProfileClick = () => {
    setShowDropdown(false);
    if (onProfileClick) {
      onProfileClick();
    }
  };

  // Click handler for profile picture (alternative to dropdown)
  const handleProfilePictureClick = (e) => {
    // If Ctrl/Cmd key is pressed, go directly to profile
    if (e.ctrlKey || e.metaKey) {
      e.stopPropagation();
      handleProfileClick();
    }
  };

  // Use authenticated user's name if available, fallback to motoristData
  const displayName = user?.name || motoristData.name;
  const displayEmail = user?.email || motoristData.email;

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
              <QrCode className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Motorscan</h1>
              <p className="text-sm text-gray-600">Welcome back, {displayName}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Notification Button */}
            <button className="relative p-2 text-gray-600 hover:text-blue-600 transition">
              <Bell className="w-6 h-6" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={(e) => {
                  handleProfilePictureClick(e);
                  setShowDropdown(!showDropdown);
                }}
                className="flex items-center gap-3 hover:bg-gray-50 rounded-lg p-2 transition-colors"
                title="Click to toggle menu, Ctrl+Click to go to profile"
              >
                <img 
                  src={motoristData.profilePhoto} 
                  alt={displayName}
                  className="w-10 h-10 rounded-full border-2 border-blue-600 object-cover cursor-pointer" 
                />
                <div className="hidden md:block text-left">
                  <p className="text-sm font-semibold text-gray-800">{displayName}</p>
                  <p className="text-xs text-gray-600">{motoristData.subscriptionType} Plan</p>
                </div>
                <ChevronDown 
                  className={`w-4 h-4 text-gray-600 transition-transform ${
                    showDropdown ? 'rotate-180' : ''
                  }`} 
                />
              </button>

              {/* Dropdown Menu */}
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50 animate-dropdown">
                  {/* User Info - Make it clickable too */}
                  <button
                    onClick={handleProfileClick}
                    className="w-full px-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className="flex items-center gap-3">
                      <img 
                        src={motoristData.profilePhoto} 
                        alt={displayName}
                        className="w-12 h-12 rounded-full border-2 border-blue-500 object-cover" 
                      />
                      <div>
                        <p className="text-sm font-semibold text-gray-800">{displayName}</p>
                        <p className="text-xs text-gray-600">{displayEmail}</p>
                        <p className="text-xs text-blue-600 mt-1">View Profile →</p>
                      </div>
                    </div>
                  </button>

                  {/* Menu Items */}
                  <div className="py-2">
                    <button
                      onClick={handleProfileClick}
                      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors flex items-center gap-3"
                    >
                      <User className="w-4 h-4" />
                      My Profile
                    </button>

                    <button
                      onClick={() => {
                        setShowDropdown(false);
                        // You can add navigation to settings page here
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors flex items-center gap-3"
                    >
                      <Settings className="w-4 h-4" />
                      Settings
                    </button>
                  </div>

                  {/* Logout */}
                  <div className="border-t border-gray-100 pt-2">
                    <button
                      onClick={handleLogout}
                      className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-3"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes dropdown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-dropdown {
          animation: dropdown 0.2s ease-out;
        }
      `}</style>
    </header>
  );
};