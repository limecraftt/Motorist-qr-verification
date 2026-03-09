import React, { useState, useEffect, useRef } from 'react';
import { QrCode, Download, Share2, RefreshCw, Eye, X, CheckCircle, User, Car, Phone, Mail, Shield, Calendar, Loader2 } from 'lucide-react';
import QRCodeStyling from 'qr-code-styling';

const QRCodeDisplay = ({ data, size = 300 }) => {
  const qrRef = useRef(null);
  const qrCodeInstance = useRef(null);

  useEffect(() => {
    // Use the real profile URL
    const qrUrl = data.url || `http://localhost:5173/profile/${data.motoristId}`;
    
    console.log('🔍 QR Code URL:', qrUrl);
    console.log('📦 Motorist ID:', data.motoristId);
    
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

const ProfilePreviewModal = ({ isOpen, onClose, profileData }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in p-4">
      <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold text-gray-800">QR Code Preview</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6">
          <div className="text-center mb-6">
            <img 
              src={profileData.profile_photo || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profileData.full_name}`}
              alt={profileData.full_name}
              className="w-24 h-24 rounded-full border-4 border-white shadow-lg mx-auto mb-3 object-cover"
            />
            <h4 className="text-2xl font-bold text-gray-800">{profileData.full_name}</h4>
            {profileData.verification_status === 'verified' && (
              <div className="flex items-center justify-center gap-1 text-green-600 text-sm mt-1">
                <Shield className="w-4 h-4" />
                Verified Motorist
              </div>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 space-y-3">
              <h5 className="font-bold text-gray-700 mb-3 flex items-center gap-2">
                <Car className="w-4 h-4 text-blue-600" />
                Vehicle Information
              </h5>
              <div className="bg-gray-800 text-white px-3 py-2 rounded text-center font-bold text-lg mb-2">
                {profileData.vehicle_registration}
              </div>
              <div className="text-sm space-y-1">
                <p><span className="text-gray-500">Type:</span> <span className="font-semibold">{profileData.vehicle_type}</span></p>
                <p><span className="text-gray-500">Route:</span> <span className="font-semibold">{profileData.route || 'Not specified'}</span></p>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 space-y-3">
              <h5 className="font-bold text-gray-700 mb-3 flex items-center gap-2">
                <User className="w-4 h-4 text-blue-600" />
                SACCO Information
              </h5>
              <div className="text-sm space-y-1">
                <p><span className="text-gray-500">SACCO:</span> <span className="font-semibold">{profileData.sacco_name || 'Independent'}</span></p>
                <p><span className="text-gray-500">Member Since:</span> <span className="font-semibold">{new Date(profileData.created_at).toLocaleDateString()}</span></p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="font-bold text-green-900">Profile Verified & Active</span>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-4">
          This is how your profile will appear when someone scans your QR code
        </p>
      </div>
    </div>
  );
};

export function QRCodeTab({ motoristData, onSave }) {
  const [generating, setGenerating] = useState(false);
  const [qrGenerated, setQrGenerated] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const qrDisplayRef = useRef(null);

  const encodeProfileData = () => {
    const motoristId = motoristData?.id;
    
    if (!motoristId) {
      console.error('❌ No motorist ID found!');
      return null;
    }

    // 🔥 REAL PROFILE URL - This is what gets scanned!
    const profileUrl = `${window.location.origin}/profile/${motoristId}`;
    
    console.log('✅ Generated Profile URL:', profileUrl);
    
    return {
      motoristId,
      type: 'MOTORIST_PROFILE',
      timestamp: new Date().toISOString(),
      url: profileUrl  // This is what goes in the QR code
    };
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleGenerateQR = async () => {
    if (!motoristData?.id) {
      showToast('Error: Motorist ID not found', 'error');
      return;
    }

    setGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const qrData = encodeProfileData();
    if (onSave && qrData) {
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
          a.download = `motorist-qr-${motoristData?.vehicle_registration || Date.now()}.png`;
          a.click();
          URL.revokeObjectURL(url);
          showToast('QR Code downloaded!');
        });
      }
    }
  };

  const handleShare = async () => {
    const qrData = encodeProfileData();
    if (!qrData) return;
    
    const shareUrl = qrData.url;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${motoristData?.full_name} - Verified Motorist Profile`,
          text: 'Scan this QR code to view my verified motorist profile',
          url: shareUrl
        });
        showToast('Shared successfully!');
      } catch (err) {
        if (err.name !== 'AbortError') {
          copyToClipboard(shareUrl);
        }
      }
    } else {
      copyToClipboard(shareUrl);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      showToast('Profile link copied to clipboard!');
    });
  };

  const qrData = encodeProfileData();

  if (!qrData) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold text-red-800 mb-2">Error</h3>
          <p className="text-red-600">Unable to generate QR code. Motorist data is missing.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-1">Your Digital QR Code</h2>
            <p className="text-gray-600">Share your verified motorist profile instantly</p>
          </div>
          <QrCode className="w-12 h-12 text-blue-600" />
        </div>

        {!qrGenerated ? (
          <div className="bg-white rounded-xl p-8 text-center">
            <div className="w-48 h-48 mx-auto mb-6 bg-gray-100 rounded-lg flex items-center justify-center">
              <QrCode className="w-24 h-24 text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Generate Your QR Code</h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Create a scannable QR code that links directly to your public profile.
              Anyone can scan it to see your verified information!
            </p>
            <button
              onClick={handleGenerateQR}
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
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6" ref={qrDisplayRef}>
              {/* Profile URL Display */}
              <div className="mb-4 p-4 bg-blue-50 border-2 border-blue-400 rounded-lg">
                <p className="text-sm font-bold text-blue-900 mb-2">🔗 Your Profile URL:</p>
                <p className="text-xs text-blue-800 break-all font-mono bg-white p-3 rounded border border-blue-300">
                  {qrData.url}
                </p>
                <button
                  onClick={() => {
                    window.open(qrData.url, '_blank');
                  }}
                  className="mt-3 w-full text-sm bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 font-semibold"
                >
                  🚀 Open Profile in New Tab
                </button>
                <button
                  onClick={() => {
                    copyToClipboard(qrData.url);
                  }}
                  className="mt-2 w-full text-sm bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 font-semibold"
                >
                  📋 Copy URL
                </button>
              </div>
              
              <QRCodeDisplay data={qrData} size={320} />
              
              <div className="mt-4 space-y-2">
                <button
                  onClick={handleDownload}
                  className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download QR Code
                </button>
                <button
                  onClick={handleShare}
                  className="w-full bg-gray-100 text-gray-700 px-4 py-3 rounded-lg font-semibold hover:bg-gray-200 transition flex items-center justify-center gap-2"
                >
                  <Share2 className="w-5 h-5" />
                  Share Profile Link
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-xl p-6">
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
                    <span className="text-gray-600">Profile ID:</span>
                    <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">
                      {qrData.motoristId}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <h4 className="font-bold text-green-900 mb-2 text-sm">✅ How to Test:</h4>
                <ol className="space-y-2 text-sm text-green-800 list-decimal list-inside">
                  <li>Open your phone camera app</li>
                  <li>Point at the QR code above</li>
                  <li>Tap the notification that appears</li>
                  <li>Your profile should open! 🎉</li>
                </ol>
                <p className="text-xs text-green-700 mt-3 italic">
                  Or click "Open Profile" button above to test in browser
                </p>
              </div>

              <button
                onClick={() => setPreviewOpen(true)}
                className="w-full bg-purple-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-purple-700 transition flex items-center justify-center gap-2"
              >
                <Eye className="w-5 h-5" />
                Preview Scanner View
              </button>

              <button
                onClick={() => {
                  setQrGenerated(false);
                  setTimeout(handleGenerateQR, 100);
                }}
                className="w-full bg-gray-200 text-gray-700 px-4 py-3 rounded-lg font-semibold hover:bg-gray-300 transition flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-5 h-5" />
                Regenerate QR Code
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">How It Works</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="text-center p-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl font-bold text-blue-600">1</span>
            </div>
            <h4 className="font-bold text-gray-800 mb-2">Generate QR Code</h4>
            <p className="text-sm text-gray-600">Creates a unique QR code linked to your verified profile</p>
          </div>
          <div className="text-center p-4">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl font-bold text-purple-600">2</span>
            </div>
            <h4 className="font-bold text-gray-800 mb-2">Test & Download</h4>
            <p className="text-sm text-gray-600">Scan with your phone to test, then download the image</p>
          </div>
          <div className="text-center p-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl font-bold text-green-600">3</span>
            </div>
            <h4 className="font-bold text-gray-800 mb-2">Display on Vehicle</h4>
            <p className="text-sm text-gray-600">Print and place on your vehicle for instant verification</p>
          </div>
        </div>
      </div>

      <ProfilePreviewModal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        profileData={motoristData}
      />

      {toast && (
        <div className={`fixed top-4 right-4 ${toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'} text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-slide-in z-50`}>
          <CheckCircle className="w-5 h-5" />
          <span className="font-medium">{toast.message}</span>
          <button onClick={() => setToast(null)} className="ml-2 hover:opacity-80">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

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
}