// FILE: src/pages/motorist/dashboard/components/QRCodeModal.jsx
import React, { useState, useEffect, useRef } from 'react';
import { QrCode, Download, Share2, Eye, X, CheckCircle, User, Car, Phone, Mail, Shield, Calendar, Loader2, Copy } from 'lucide-react';
import QRCodeStyling from 'qr-code-styling';

// Real QR Code Generator using QRCodeStyling
const QRCodeDisplay = ({ data, size = 300 }) => {
  const qrRef = useRef(null);
  const qrCodeInstance = useRef(null);

  useEffect(() => {
    const qrUrl = data.url;
    
    console.log('🔍 QRCodeModal - Generating QR for URL:', qrUrl);
    console.log('📦 QRCodeModal - Motorist ID:', data.motoristId);
    
    if (!qrCodeInstance.current) {
      qrCodeInstance.current = new QRCodeStyling({
        width: size,
        height: size,
        type: "canvas",
        data: qrUrl,
        margin: 10,
        dotsOptions: {
          color: "#1e40af",
          type: "rounded"
        },
        cornersSquareOptions: {
          color: "#1e40af",
          type: "extra-rounded"
        },
        cornersDotOptions: {
          color: "#7c3aed",
          type: "dot"
        },
        backgroundOptions: {
          color: "#ffffff"
        },
        imageOptions: {
          crossOrigin: "anonymous",
          margin: 10
        },
        qrOptions: {
          errorCorrectionLevel: "H"
        }
      });
    } else {
      qrCodeInstance.current.update({
        data: qrUrl
      });
    }

    if (qrRef.current) {
      qrRef.current.innerHTML = '';
      qrCodeInstance.current.append(qrRef.current);
    }
  }, [data, size]);

  return (
    <div className="relative">
      <div ref={qrRef} className="rounded-lg shadow-lg overflow-hidden bg-white p-4" />
    </div>
  );
};

// Profile Preview Component
const ProfilePreview = ({ motoristData }) => {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6">
      <div className="text-center mb-6">
        <img 
          src={motoristData.profilePhoto} 
          alt={motoristData.name}
          className="w-24 h-24 rounded-full border-4 border-white shadow-lg mx-auto mb-3 object-cover"
        />
        <h4 className="text-2xl font-bold text-gray-800">{motoristData.name}</h4>
        {motoristData.verified && (
          <div className="flex items-center justify-center gap-1 text-green-600 text-sm mt-1">
            <Shield className="w-4 h-4" />
            Verified Motorist
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Personal Info */}
        <div className="bg-white rounded-lg p-4 space-y-3">
          <h5 className="font-bold text-gray-700 mb-3 flex items-center gap-2">
            <User className="w-4 h-4 text-blue-600" />
            Personal Information
          </h5>
          <div className="flex items-center gap-2 text-sm">
            <Mail className="w-4 h-4 text-gray-400" />
            <span className="text-gray-700">{motoristData.email}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Phone className="w-4 h-4 text-gray-400" />
            <span className="text-gray-700">{motoristData.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="text-gray-700">Since {motoristData.joinDate}</span>
          </div>
        </div>

        {/* Vehicle Info */}
        <div className="bg-white rounded-lg p-4 space-y-3">
          <h5 className="font-bold text-gray-700 mb-3 flex items-center gap-2">
            <Car className="w-4 h-4 text-blue-600" />
            Vehicle Information
          </h5>
          <div className="bg-gray-800 text-white px-3 py-2 rounded text-center font-bold text-lg mb-2">
            {motoristData.vehicle.plateNumber}
          </div>
          <div className="text-sm space-y-1">
            <p><span className="text-gray-500">Make:</span> <span className="font-semibold">{motoristData.vehicle.make}</span></p>
            <p><span className="text-gray-500">Model:</span> <span className="font-semibold">{motoristData.vehicle.model}</span></p>
            <p><span className="text-gray-500">Year:</span> <span className="font-semibold">{motoristData.vehicle.year}</span></p>
            <p><span className="text-gray-500">Color:</span> <span className="font-semibold">{motoristData.vehicle.color}</span></p>
          </div>
        </div>
      </div>

      {/* License & Insurance */}
      <div className="grid md:grid-cols-2 gap-4 mt-4">
        <div className="bg-white rounded-lg p-4">
          <h5 className="font-bold text-gray-700 mb-2 text-sm">Driver's License</h5>
          <div className="text-sm space-y-1">
            <p><span className="text-gray-500">Number:</span> <span className="font-semibold">{motoristData.license.number}</span></p>
            <p><span className="text-gray-500">Expires:</span> <span className="font-semibold">{motoristData.license.expiryDate}</span></p>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span className="font-bold text-green-900 text-sm">Insurance Status</span>
          </div>
          <p className="text-xs text-green-800">{motoristData.vehicle.insurance}</p>
        </div>
      </div>
    </div>
  );
};

export const QRCodeModal = ({ isOpen, onClose, motoristData, onSave }) => {
  const [generating, setGenerating] = useState(false);
  const [qrGenerated, setQrGenerated] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [toast, setToast] = useState(null);
  const qrDisplayRef = useRef(null);

  if (!isOpen) return null;

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  // 🔥 FIXED: Use real profile URL with actual motorist ID
  const motoristId = motoristData?.id;
  const profileUrl = `${window.location.origin}/profile/${motoristId}`;

  console.log('🔍 QRCodeModal - Motorist ID:', motoristId);
  console.log('🔗 QRCodeModal - Profile URL:', profileUrl);

  const qrData = {
    motoristId: motoristId,
    type: 'MOTORIST_PROFILE',
    timestamp: new Date().toISOString(),
    url: profileUrl  // This is what gets encoded in QR
  };

  const handleGenerate = async () => {
    if (!motoristId) {
      showToast('Error: Motorist ID not found');
      return;
    }

    setGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (onSave) {
      onSave(qrData);
    }
    
    setGenerating(false);
    setQrGenerated(true);
    showToast('QR Code generated successfully!');
  };

  const handleDownload = () => {
    if (qrDisplayRef.current) {
      const canvas = qrDisplayRef.current.querySelector('canvas');
      if (canvas) {
        canvas.toBlob((blob) => {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `motorist-qr-${motoristData.vehicle?.plateNumber || 'profile'}.png`;
          a.click();
          URL.revokeObjectURL(url);
          showToast('QR Code downloaded!');
        });
      }
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(profileUrl);
    showToast('Profile link copied to clipboard!');
  };

  const handleOpenProfile = () => {
    window.open(profileUrl, '_blank');
  };

  if (!motoristId) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl p-6 max-w-md w-full text-center">
          <X className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-800 mb-2">Error</h3>
          <p className="text-gray-600 mb-4">Unable to generate QR code. Motorist ID is missing.</p>
          <button
            onClick={onClose}
            className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-2xl p-6 max-w-4xl w-full my-8 animate-scale-in max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-800">Generate Profile QR Code</h3>
            <p className="text-gray-600 text-sm">Share your verified motorist information instantly</p>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        {!qrGenerated ? (
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <h4 className="font-bold text-blue-900 mb-2">What will be included in your QR Code?</h4>
              <ul className="space-y-1 text-sm text-blue-800">
                <li>✓ Direct link to your public profile</li>
                <li>✓ Personal contact information</li>
                <li>✓ Complete vehicle details and plate number</li>
                <li>✓ Driver's license information</li>
                <li>✓ Insurance status</li>
                <li>✓ Verification badge</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 text-center">
              <QrCode className="w-24 h-24 text-gray-300 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-gray-800 mb-2">Ready to Generate?</h4>
              <p className="text-gray-600 mb-6">
                Create a scannable QR code that links to your verified profile
              </p>
              <button
                onClick={handleGenerate}
                disabled={generating}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-xl transition-all flex items-center justify-center gap-2 mx-auto disabled:opacity-50"
              >
                {generating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating QR Code...
                  </>
                ) : (
                  <>
                    <QrCode className="w-5 h-5" />
                    Generate QR Code
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {/* QR Code Display */}
            <div className="space-y-4">
              {/* Profile URL Display */}
              <div className="bg-blue-50 border-2 border-blue-400 rounded-lg p-4">
                <p className="text-sm font-bold text-blue-900 mb-2">🔗 Your Profile URL:</p>
                <p className="text-xs text-blue-800 break-all font-mono bg-white p-3 rounded border border-blue-300">
                  {profileUrl}
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 border-2 border-gray-200" ref={qrDisplayRef}>
                <QRCodeDisplay data={qrData} size={280} />
                <div className="mt-3 text-center">
                  <p className="text-xs text-gray-500 font-mono">
                    ID: {motoristId.slice(0, 20)}...
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  onClick={handleOpenProfile}
                  className="w-full bg-green-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-green-700 transition flex items-center justify-center gap-2"
                >
                  <Eye className="w-5 h-5" />
                  🚀 Open Profile in New Tab
                </button>
                <button
                  onClick={handleDownload}
                  className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download QR Code
                </button>
                <button
                  onClick={handleCopyLink}
                  className="w-full bg-gray-100 text-gray-700 px-4 py-3 rounded-lg font-semibold hover:bg-gray-200 transition flex items-center justify-center gap-2"
                >
                  <Copy className="w-5 h-5" />
                  Copy Profile Link
                </button>
              </div>
            </div>

            {/* QR Info */}
            <div className="space-y-4">
              <div className="bg-white rounded-xl p-4 border-2 border-gray-200">
                <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  QR Code Status
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className="font-semibold text-green-600">Active & Scannable ✓</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Generated:</span>
                    <span className="font-semibold">{new Date().toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Valid Until:</span>
                    <span className="font-semibold">Never Expires</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <h4 className="font-bold text-green-900 mb-2 text-sm">✅ How to Test:</h4>
                <ol className="space-y-2 text-sm text-green-800 list-decimal list-inside">
                  <li>Click "Open Profile" button above</li>
                  <li>Or scan QR with your phone camera</li>
                  <li>Your public profile should open</li>
                  <li>Test the rating/report buttons</li>
                </ol>
              </div>

              <button
                onClick={() => setShowPreview(!showPreview)}
                className="w-full bg-purple-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-purple-700 transition flex items-center justify-center gap-2"
              >
                <Eye className="w-5 h-5" />
                {showPreview ? 'Hide' : 'Preview'} Scanner View
              </button>

              {showPreview && (
                <div className="animate-scale-in">
                  <h4 className="font-bold text-gray-800 mb-2 text-sm">Scanner Will See:</h4>
                  <ProfilePreview motoristData={motoristData} />
                </div>
              )}
            </div>
          </div>
        )}

        {/* How to Use */}
        <div className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
          <h4 className="font-bold text-gray-800 mb-3">How to Use Your QR Code</h4>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="text-center">
              <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">1</div>
              <p className="text-sm text-gray-700">Download & print your QR code</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">2</div>
              <p className="text-sm text-gray-700">Display on your vehicle windshield</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-2 font-bold">3</div>
              <p className="text-sm text-gray-700">Anyone can scan to verify your details</p>
            </div>
          </div>
        </div>

        {toast && (
          <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-slide-in z-50">
            <CheckCircle className="w-5 h-5" />
            <span className="font-medium">{toast}</span>
          </div>
        )}
      </div>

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
    </div>
  );
};