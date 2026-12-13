import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2, ArrowRight } from 'lucide-react';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="max-w-md w-full glass-card rounded-3xl p-8 space-y-6 border border-purple-600/40 shadow-2xl">
        <div className="text-center space-y-2">
          <img src="/bmsce-logo.webp" alt="BMSCE" className="w-14 h-14 object-contain mx-auto filter drop-shadow-md" />
          <h2 className="text-2xl font-extrabold text-white">Reset Account Password</h2>
          <p className="text-xs text-purple-300">
            Enter your registered college or personal email address to receive password reset instructions.
          </p>
        </div>

        {sent ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h3 className="text-base font-bold text-white">Reset Instructions Dispatched!</h3>
            <p className="text-xs text-purple-300">
              A temporary password reset link has been dispatched to <strong>{email}</strong>.
            </p>
            <Link to="/login" className="inline-block pt-2 text-xs text-fuchsia-400 font-bold hover:underline">
              Return to Sign In
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-purple-200">Registered Email</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="studentname@bmsce.ac.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full glass-input px-3.5 py-2.5 pl-10 rounded-xl text-xs"
                />
                <Mail className="w-4 h-4 text-purple-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-lg shadow-purple-950 hover:opacity-90 transition-opacity"
            >
              <span>Dispatch Reset Link</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        )}

        <div className="text-center text-xs text-purple-300 border-t border-purple-950 pt-3">
          <Link to="/login" className="font-semibold text-fuchsia-400 hover:underline">
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
