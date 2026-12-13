import React, { useState } from 'react';
import { X, ScanLine, CheckCircle2, AlertCircle, Camera, RefreshCw } from 'lucide-react';
import api from '../../services/api';
import confetti from 'canvas-confetti';

const QRScannerModal = ({ isOpen, onClose, eventId, onScanSuccess }) => {
  const [manualToken, setManualToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleVerify = async (payload) => {
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await api.post('/attendance/scan', {
        qrData: payload,
        eventId: eventId || undefined,
      });

      if (res.data.success) {
        setResult(res.data);
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 },
        });
        if (onScanSuccess) onScanSuccess(res.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Verification failed. Invalid or fraudulent ticket QR.');
    } finally {
      setLoading(false);
    }
  };

  const handleSimulatedScan = () => {
    // Quick demo simulator with sample token
    const samplePayload = JSON.stringify({
      regId: 'REG-BMS-00142',
      eventId: eventId || 'demo_event',
      token: 'sample_verified_qr_token_bmsce',
    });
    handleVerify(samplePayload);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in">
      <div className="relative max-w-md w-full bg-[#12072a] border border-purple-600/50 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-purple-900/60 pb-3">
          <div className="flex items-center gap-2">
            <ScanLine className="w-5 h-5 text-fuchsia-400" />
            <h3 className="text-base font-bold text-white">Event Attendance Scanner</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-purple-400 hover:text-white rounded-full bg-white/5"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scanner Viewport Visual */}
        <div className="relative aspect-square w-full max-w-[280px] mx-auto bg-black rounded-2xl border-2 border-purple-500/60 overflow-hidden flex flex-col items-center justify-center">
          {/* Laser scanning line animation */}
          <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-fuchsia-500 to-transparent animate-bounce top-1/4 shadow-lg shadow-fuchsia-500" />
          
          <Camera className="w-16 h-16 text-purple-400/40 mb-3" />
          <p className="text-xs text-purple-300 font-semibold px-4 text-center">
            Point camera at attendee's CampusNexa QR Pass
          </p>
          <span className="mt-2 text-[10px] text-purple-400/70">
            Auto-focus enabled • Cryptographic verification
          </span>
        </div>

        {/* Result Message */}
        {result && (
          <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/50 text-emerald-200 text-xs space-y-1 animate-in zoom-in-95">
            <div className="flex items-center gap-2 font-bold text-emerald-400 text-sm">
              <CheckCircle2 className="w-4 h-4" />
              <span>Attendance Verified!</span>
            </div>
            <p className="text-white font-semibold">{result.message}</p>
            <p className="text-[11px] text-emerald-300">+{result.pointsAwarded || 20} Campus Points credited to student account.</p>
          </div>
        )}

        {error && (
          <div className="p-4 rounded-xl bg-red-950/60 border border-red-500/50 text-red-200 text-xs flex items-center gap-2 animate-in zoom-in-95">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        {/* Quick Simulator & Manual Entry */}
        <div className="space-y-3 pt-2">
          <button
            onClick={handleSimulatedScan}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white shadow-lg transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Simulate QR Scan (Live Check-In)</span>
          </button>

          <div className="relative flex items-center">
            <div className="flex-grow border-t border-purple-900/60"></div>
            <span className="flex-shrink mx-2 text-[10px] text-purple-400 uppercase font-semibold">or manual entry</span>
            <div className="flex-grow border-t border-purple-900/60"></div>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Enter Registration / Ticket ID"
              value={manualToken}
              onChange={(e) => setManualToken(e.target.value)}
              className="flex-1 glass-input px-3 py-2 rounded-xl text-xs"
            />
            <button
              onClick={() => handleVerify(manualToken)}
              disabled={loading || !manualToken}
              className="px-4 py-2 rounded-xl bg-purple-900 hover:bg-purple-800 text-white font-bold text-xs disabled:opacity-50"
            >
              Verify
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRScannerModal;
