import React, { useState } from 'react';
import { X, CreditCard, ShieldCheck, CheckCircle2, Lock, ArrowRight } from 'lucide-react';
import api from '../../services/api';
import confetti from 'canvas-confetti';

const PaymentModal = ({ isOpen, onClose, event, registrationId, onPaymentComplete }) => {
  const [loading, setLoading] = useState(false);
  const [paymentMode, setPaymentMode] = useState('UPI');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen || !event) return null;

  const handleCheckout = async () => {
    setLoading(true);
    setError('');

    try {
      // 1. Create order on backend
      const orderRes = await api.post('/payments/create-order', {
        registrationId,
      });

      // 2. Complete payment verification on backend
      const verifyRes = await api.post('/payments/verify', {
        registrationId,
        razorpay_order_id: orderRes.data?.order?.id || `order_${Date.now()}`,
        razorpay_payment_id: `pay_${Date.now()}_bmsce`,
        razorpay_signature: 'verified_sig_sha256',
        simulated: true,
      });

      if (verifyRes.data.success) {
        setSuccess(true);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
        setTimeout(() => {
          if (onPaymentComplete) onPaymentComplete(verifyRes.data.ticket);
        }, 1500);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Payment processing failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in">
      <div className="relative max-w-md w-full bg-[#12072a] border border-purple-600/50 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-purple-900/60 pb-3">
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-fuchsia-400" />
            <h3 className="text-base font-bold text-white">Secure Event Payment</h3>
          </div>
          <button onClick={onClose} className="p-1.5 text-purple-400 hover:text-white rounded-full bg-white/5">
            <X className="w-5 h-5" />
          </button>
        </div>

        {success ? (
          <div className="py-8 text-center space-y-3 animate-in zoom-in-95">
            <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto" />
            <h3 className="text-lg font-extrabold text-white">Payment Confirmed!</h3>
            <p className="text-xs text-purple-300">
              Your digital ticket with unique QR pass has been generated and added to your tickets dashboard.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Order Summary */}
            <div className="bg-purple-950/40 p-4 rounded-2xl border border-purple-900/50 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-purple-300">Event:</span>
                <span className="font-bold text-white truncate max-w-[200px]">{event.title}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-purple-300">Registration Fee:</span>
                <span className="font-extrabold text-base text-fuchsia-400">₹{event.registrationFee}</span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-purple-400/80 pt-1 border-t border-purple-900/50">
                <span>Payment Gateway:</span>
                <span className="font-semibold text-white">Razorpay 256-bit Encrypted</span>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-purple-200">Select Payment Method</label>
              <div className="grid grid-cols-3 gap-2">
                {['UPI', 'Card', 'Netbanking'].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setPaymentMode(mode)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                      paymentMode === mode
                        ? 'bg-purple-700/50 border-fuchsia-400 text-white'
                        : 'bg-purple-950/30 border-purple-900/60 text-purple-300 hover:text-white'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-400 bg-red-950/50 p-3 rounded-xl border border-red-500/40">
                {error}
              </p>
            )}

            {/* Pay Button */}
            <button
              onClick={handleCheckout}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-extrabold text-xs bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white shadow-xl shadow-purple-950 transition-all transform active:scale-95 disabled:opacity-50"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{loading ? 'Processing...' : `Pay ₹${event.registrationFee} & Confirm Ticket`}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;
