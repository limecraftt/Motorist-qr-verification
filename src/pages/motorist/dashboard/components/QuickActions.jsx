// FILE: src/pages/motorist/dashboard/components/QuickActions.jsx
// ========================================
import React, { useState } from 'react';
import { QrCode, Download, Edit, Award, Settings, ChevronRight, X, Check, AlertCircle, Loader2 } from 'lucide-react';
import { TABS } from '../constants/dashboardConstants';

// Toast Notification Component
const Toast = ({ message, type, onClose }) => {
  const bgColor = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500';
  
  return (
    <div className={`fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-slide-in z-50`}>
      {type === 'success' && <Check className="w-5 h-5" />}
      {type === 'error' && <AlertCircle className="w-5 h-5" />}
      <span className="font-medium">{message}</span>
      <button onClick={onClose} className="ml-2 hover:opacity-80">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

// Download QR Modal Component
const DownloadQRModal = ({ isOpen, onClose, onDownload }) => {
  const [selectedFormat, setSelectedFormat] = useState('png');
  const [selectedSize, setSelectedSize] = useState('medium');
  const [isDownloading, setIsDownloading] = useState(false);

  if (!isOpen) return null;

  const handleDownload = async () => {
    setIsDownloading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    onDownload(selectedFormat, selectedSize);
    setIsDownloading(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4 animate-scale-in">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold text-gray-800">Download QR Sticker</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 transition">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Format</label>
            <div className="grid grid-cols-3 gap-2">
              {['png', 'jpg', 'svg'].map((format) => (
                <button
                  key={format}
                  onClick={() => setSelectedFormat(format)}
                  className={`p-3 rounded-lg border-2 font-medium uppercase transition-all ${
                    selectedFormat === format
                      ? 'border-blue-600 bg-blue-50 text-blue-600 scale-105'
                      : 'border-gray-200 hover:border-blue-300 hover:scale-105'
                  }`}
                >
                  {format}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Size</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: 'small', label: 'Small', size: '512px' },
                { value: 'medium', label: 'Medium', size: '1024px' },
                { value: 'large', label: 'Large', size: '2048px' }
              ].map(({ value, label, size }) => (
                <button
                  key={value}
                  onClick={() => setSelectedSize(value)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    selectedSize === value
                      ? 'border-blue-600 bg-blue-50 text-blue-600 scale-105'
                      : 'border-gray-200 hover:border-blue-300 hover:scale-105'
                  }`}
                >
                  <div className="font-medium">{label}</div>
                  <div className="text-xs text-gray-500">{size}</div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleDownload}
            disabled={isDownloading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 hover:scale-105 active:scale-95"
          >
            {isDownloading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Downloading...
              </>
            ) : (
              <>
                <Download className="w-5 h-5" />
                Download QR Code
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// Upgrade Plan Modal Component
const UpgradePlanModal = ({ isOpen, onClose, onUpgrade }) => {
  const [selectedPlan, setSelectedPlan] = useState(null);

  if (!isOpen) return null;

  const plans = [
    {
      id: 'basic',
      name: 'Basic',
      price: 'Free',
      features: ['Basic QR Code', 'Profile Page', 'Limited Analytics'],
      color: 'from-gray-400 to-gray-500'
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$9.99/mo',
      features: ['Custom QR Design', 'Advanced Analytics', 'Priority Support', 'No Ads'],
      popular: true,
      color: 'from-blue-600 to-purple-600'
    },
    {
      id: 'pro',
      name: 'Professional',
      price: '$19.99/mo',
      features: ['Everything in Premium', 'API Access', 'White Label', 'Dedicated Support'],
      color: 'from-purple-600 to-pink-600'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in overflow-y-auto p-4">
      <div className="bg-white rounded-2xl p-6 max-w-4xl w-full my-8 animate-scale-in">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-800">Upgrade Your Plan</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 transition">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all ${
                selectedPlan === plan.id
                  ? 'border-blue-600 bg-blue-50 shadow-xl scale-105'
                  : 'border-gray-200 hover:border-blue-300 hover:shadow-lg hover:scale-105'
              }`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    POPULAR
                  </span>
                </div>
              )}
              <div className="text-center mb-4">
                <h4 className="text-xl font-bold text-gray-800 mb-2">{plan.name}</h4>
                <p className={`text-3xl font-bold bg-gradient-to-r ${plan.color} bg-clip-text text-transparent`}>
                  {plan.price}
                </p>
              </div>
              <ul className="space-y-2">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <button
          onClick={() => {
            onUpgrade(selectedPlan);
            onClose();
          }}
          disabled={!selectedPlan}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
        >
          {selectedPlan ? 'Continue to Checkout' : 'Select a Plan'}
        </button>
      </div>
    </div>
  );
};

// Main Quick Actions Component
export const QuickActions = ({ onShowQRModal, onSwitchTab }) => {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [clickedButton, setClickedButton] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleButtonClick = (action) => {
    setClickedButton(action);
    setTimeout(() => setClickedButton(null), 200);
  };

  const handleDownloadQR = (format, size) => {
    showToast(`QR Code downloaded as ${format.toUpperCase()} (${size})`, 'success');
    // Here you would implement actual download logic
  };

  const handleUpgrade = (plan) => {
    if (plan) {
      showToast(`Redirecting to checkout for ${plan} plan...`, 'success');
      // Here you would implement actual upgrade logic
    }
  };

  const actions = [
    {
      id: 'qr-code',
      label: 'View My QR Code',
      icon: QrCode,
      gradient: true,
      onClick: () => {
        handleButtonClick('qr-code');
        onShowQRModal();
      }
    },
    {
      id: 'download',
      label: 'Download QR Sticker',
      icon: Download,
      onClick: () => {
        handleButtonClick('download');
        setDownloadModalOpen(true);
      }
    },
    {
      id: 'edit',
      label: 'Edit Profile',
      icon: Edit,
      onClick: () => {
        handleButtonClick('edit');
        onSwitchTab(TABS.PROFILE); // FIXED: Changed from 'profile' to TABS.PROFILE
        showToast('Switched to Profile tab', 'success');
      }
    },
    {
      id: 'upgrade',
      label: 'Upgrade Plan',
      icon: Award,
      onClick: () => {
        handleButtonClick('upgrade');
        setUpgradeModalOpen(true);
      }
    }
  ];

  return (
    <>
      <div>
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Settings className="w-5 h-5 text-blue-600" />
          Quick Actions
        </h3>
        <div className="space-y-3">
          {actions.map((action) => {
            const Icon = action.icon;
            const isClicked = clickedButton === action.id;
            
            return (
              <button
                key={action.id}
                onClick={action.onClick}
                className={`group w-full flex items-center justify-between p-4 rounded-lg transition-all duration-200 ${
                  action.gradient
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-xl hover:scale-[1.03]'
                    : 'bg-white border-2 border-gray-200 hover:border-blue-600 hover:text-blue-600 hover:shadow-lg hover:scale-[1.03]'
                } ${isClicked ? 'scale-95' : ''} active:scale-95`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${isClicked ? 'rotate-12' : ''}`} />
                  <span className="font-semibold">{action.label}</span>
                </div>
                <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
            );
          })}
        </div>
      </div>

      <DownloadQRModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
        onDownload={handleDownloadQR}
      />

      <UpgradePlanModal
        isOpen={upgradeModalOpen}
        onClose={() => setUpgradeModalOpen(false)}
        onUpgrade={handleUpgrade}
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
};