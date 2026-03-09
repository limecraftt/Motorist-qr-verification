// FILE: src/context/AuthContext.jsx
// FIXED - Added timeout to prevent infinite loading

import { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { createMotorist, getMotoristByUserId } from '../services/motoristService';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [motoristProfile, setMotoristProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [initialized, setInitialized] = useState(false);

  // Check if user is logged in on mount and set up auth listener
  useEffect(() => {
    let mounted = true;

    const initializeAuth = async () => {
      try {
        console.log('🔐 Initializing auth...');
        
        // Get initial session
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('❌ Error getting session:', error);
          if (mounted) {
            setLoading(false);
            setInitialized(true);
          }
          return;
        }

        if (session?.user) {
          console.log('✅ Session found, loading user:', session.user.id);
          if (mounted) {
            setUser(session.user);
            await loadMotoristProfile(session.user.id);
          }
        } else {
          console.log('ℹ️ No active session');
          if (mounted) {
            setLoading(false);
            setInitialized(true);
          }
        }
      } catch (error) {
        console.error('❌ Error initializing auth:', error);
        if (mounted) {
          setLoading(false);
          setInitialized(true);
        }
      }
    };

    initializeAuth();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('🔔 Auth state changed:', event);
      
      if (!mounted) return;

      if (session?.user) {
        console.log('👤 User authenticated:', session.user.id);
        setUser(session.user);
        await loadMotoristProfile(session.user.id);
      } else {
        console.log('👋 User logged out');
        setUser(null);
        setMotoristProfile(null);
        setLoading(false);
        setInitialized(true);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // Load motorist profile from Supabase with timeout
  const loadMotoristProfile = async (userId) => {
    console.log('📥 Loading motorist profile for user:', userId);
    
    try {
      // Create a timeout promise
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Profile loading timeout')), 10000); // 10 second timeout
      });

      // Race between the actual query and the timeout
      const { data, error } = await Promise.race([
        getMotoristByUserId(userId),
        timeoutPromise
      ]);

      if (error) {
        console.error('❌ Error loading motorist profile:', error);
        setMotoristProfile(null);
      } else if (data) {
        console.log('✅ Motorist profile loaded successfully');
        console.log('🆔 Motorist ID:', data.id);
        console.log('📧 Email:', data.email);
        console.log('👤 Name:', data.name);
        setMotoristProfile(data);
      } else {
        console.warn('⚠️ No motorist profile found for user:', userId);
        setMotoristProfile(null);
      }
    } catch (error) {
      console.error('❌ Unexpected error loading profile:', error);
      setMotoristProfile(null);
    } finally {
      setLoading(false);
      setInitialized(true);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);
      console.log('🔐 Attempting login for:', email);
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.error('❌ Login error:', error);
        throw error;
      }

      console.log('✅ Login successful');

      // Load motorist profile
      if (data.user) {
        setUser(data.user);
        await loadMotoristProfile(data.user.id);
      }

      return { user: data.user, error: null };
    } catch (error) {
      console.error('❌ Login error:', error);
      setLoading(false);
      return { user: null, error };
    }
  };

  const signup = async (name, email, password) => {
    try {
      setLoading(true);
      console.log('🚀 Starting signup for:', email);

      // 1. Create Supabase auth user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          },
          emailRedirectTo: window.location.origin
        }
      });

      if (authError) {
        console.error('❌ Auth error:', authError);
        throw authError;
      }

      console.log('✅ Auth user created:', authData.user?.id);
      console.log('📧 Session:', authData.session ? 'Active ✓' : 'Pending email confirmation');

      // 2. Create motorist record in database
      if (authData.user) {
        const motoristData = {
          user_id: authData.user.id,
          name: name,
          email: email,
          phone: null,
          profile_photo: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
          verified: false,
          vehicle_plate: '',
          vehicle_make: '',
          vehicle_model: '',
          vehicle_year: null,
          vehicle_color: '',
          vehicle_insurance: '',
          license_number: '',
          license_expiry_date: null,
          active: true
        };

        console.log('📝 Creating motorist record...');
        const { data: motorist, error: motoristError } = await createMotorist(motoristData);

        if (motoristError) {
          console.error('❌ Error creating motorist:', motoristError);
          throw new Error('Failed to create motorist profile: ' + motoristError.message);
        }

        console.log('✅ Motorist record created successfully');
        
        // If we have an active session, set the profile
        if (authData.session) {
          setMotoristProfile(motorist);
          setUser(authData.user);
          setLoading(false);
        } else {
          // No active session means email confirmation is required
          setLoading(false);
        }
      }

      // Return user and whether they have an active session
      return { 
        user: authData.user, 
        session: authData.session,
        error: null 
      };
    } catch (error) {
      console.error('❌ Signup error:', error);
      setLoading(false);
      return { user: null, session: null, error };
    }
  };

  const logout = async () => {
    try {
      console.log('👋 Logging out...');
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      setUser(null);
      setMotoristProfile(null);
      console.log('✅ Logged out successfully');
    } catch (error) {
      console.error('❌ Logout error:', error);
    }
  };

  // Refresh motorist profile from database
  const refreshMotoristProfile = async () => {
    if (!user?.id) {
      console.warn('⚠️ Cannot refresh: No user logged in');
      return;
    }
    
    console.log('🔄 Refreshing motorist profile...');
    await loadMotoristProfile(user.id);
    console.log('✅ Profile refreshed!');
  };

  // For backward compatibility - returns combined user data
  const getUserData = () => {
    if (!user) return null;
    
    return {
      id: user.id,
      email: user.email,
      name: motoristProfile?.name || user.user_metadata?.full_name || '',
      role: 'motorist',
      profilePhoto: motoristProfile?.profile_photo || null,
      ...motoristProfile
    };
  };

  const value = {
    // Auth user (from Supabase Auth)
    user,
    // Motorist profile (from motorists table)
    motoristProfile,
    // Combined for backward compatibility
    userData: getUserData(),
    // Loading states
    loading,
    initialized,
    // Functions
    login,
    signup,
    logout,
    refreshMotoristProfile,
    // Legacy functions for compatibility
    updateUser: refreshMotoristProfile,
    refreshUserFromProfile: refreshMotoristProfile
  };

  // Don't render children until auth is initialized
  // This prevents the flash of "Profile Not Found"
  if (!initialized) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg font-semibold">Initializing...</p>
          <p className="text-gray-500 text-sm mt-2">If this takes too long, check your internet connection</p>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}