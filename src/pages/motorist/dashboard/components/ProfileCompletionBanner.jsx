// FILE: src/pages/motorist/dashboard/components/ProfileCompletionBanner.jsx
// ========================================
import React, { useState, useEffect } from 'react';
import { 
  QrCode, 
  Shield, 
  TrendingUp, 
  Users, 
  Award,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const EDUCATIONAL_TIPS = [
  {
    icon: QrCode,
    title: "Your Digital Identity",
    description: "Customers scan your unique QR code to verify your identity, view your ratings, and report their experience instantly.",
    color: "from-blue-500 to-indigo-600",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600"
  },
  {
    icon: Shield,
    title: "Build Trust & Safety",
    description: "Your safety score is built from verified customer interactions, ratings, and reports. Higher scores mean more trust from passengers.",
    color: "from-green-500 to-emerald-600",
    iconBg: "bg-green-100",
    iconColor: "text-green-600"
  },
  {
    icon: TrendingUp,
    title: "Track Your Performance",
    description: "Monitor your ratings, scan history, and customer feedback in real-time. Use insights to improve your service quality.",
    color: "from-purple-500 to-violet-600",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600"
  },
  {
    icon: Users,
    title: "Connect with Passengers",
    description: "Passengers can leave ratings and feedback after each ride. Positive ratings boost your visibility and reputation.",
    color: "from-orange-500 to-amber-600",
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600"
  },
  {
    icon: Award,
    title: "Stand Out from the Crowd",
    description: "Verified motorists with high ratings get recognized. Build a stellar reputation that attracts more customers.",
    color: "from-pink-500 to-rose-600",
    iconBg: "bg-pink-100",
    iconColor: "text-pink-600"
  }
];

export const ProfileCompletionBanner = () => {
  const [currentTip, setCurrentTip] = useState(0);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isAutoRotating, setIsAutoRotating] = useState(true);

  // Check if banner was previously dismissed
  useEffect(() => {
    const dismissed = localStorage.getItem('infoBannerDismissed');
    if (dismissed === 'true') {
      setIsDismissed(true);
    }
  }, []);

  // Auto-rotate tips every 5 seconds
  useEffect(() => {
    if (!isAutoRotating || isDismissed) return;
    
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % EDUCATIONAL_TIPS.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoRotating, isDismissed]);

  const handleDismiss = () => {
    setIsDismissed(true);
    localStorage.setItem('infoBannerDismissed', 'true');
  };

  const handleNext = () => {
    setIsAutoRotating(false);
    setCurrentTip((prev) => (prev + 1) % EDUCATIONAL_TIPS.length);
  };

  const handlePrev = () => {
    setIsAutoRotating(false);
    setCurrentTip((prev) => (prev - 1 + EDUCATIONAL_TIPS.length) % EDUCATIONAL_TIPS.length);
  };

  if (isDismissed) return null;

  const tip = EDUCATIONAL_TIPS[currentTip];
  const Icon = tip.icon;

  return (
    <div className={`bg-gradient-to-r ${tip.color} rounded-xl p-6 mb-6 text-white relative overflow-hidden transition-all duration-500`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '32px 32px'
        }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-4 flex-1">
            <div className={`${tip.iconBg} ${tip.iconColor} p-3 rounded-lg`}>
              <Icon className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-xl mb-2">{tip.title}</h3>
              <p className="text-sm text-white/95 leading-relaxed">
                {tip.description}
              </p>
            </div>
          </div>
          
          <button 
            onClick={handleDismiss}
            className="text-white/80 hover:text-white hover:bg-white/10 p-1 rounded-lg transition ml-2"
            aria-label="Dismiss banner"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={handlePrev}
              className="text-white/80 hover:text-white hover:bg-white/10 p-2 rounded-lg transition"
              aria-label="Previous tip"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            {/* Dots Indicator */}
            <div className="flex gap-2">
              {EDUCATIONAL_TIPS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setIsAutoRotating(false);
                    setCurrentTip(index);
                  }}
                  className={`transition-all duration-300 rounded-full ${
                    index === currentTip 
                      ? 'w-8 h-2 bg-white' 
                      : 'w-2 h-2 bg-white/40 hover:bg-white/60'
                  }`}
                  aria-label={`Go to tip ${index + 1}`}
                />
              ))}
            </div>

            <button 
              onClick={handleNext}
              className="text-white/80 hover:text-white hover:bg-white/10 p-2 rounded-lg transition"
              aria-label="Next tip"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <span className="text-sm text-white/80">
            {currentTip + 1} / {EDUCATIONAL_TIPS.length}
          </span>
        </div>
      </div>
    </div>
  );
};