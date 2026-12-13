import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, DEMO_ACCOUNTS, ROLES } from '../../context/AuthContext';
import { Lock, Mail, ArrowRight, ShieldCheck, UserCheck, Layers } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login, switchRole } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await login(email, password);
    setLoading(false);
    if (res?.success) {
      navigate('/student/dashboard');
    } else {
      setError(res?.message || 'Login failed. Please verify your credentials.');
    }
  };

  const handleQuickDemo = (roleKey) => {
    switchRole(roleKey);
    const demo = DEMO_ACCOUNTS[roleKey];
    if (demo.role === ROLES.ADMIN) navigate('/admin/dashboard');
    else if (demo.role === ROLES.ORGANIZER) navigate('/organizer/dashboard');
    else if (demo.role === ROLES.FACULTY_COORDINATOR) navigate('/faculty/dashboard');
    else navigate('/student/dashboard');
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4">
      <div className="max-w-md w-full glass-card rounded-3xl p-8 space-y-6 border border-purple-600/40 shadow-2xl">
        
        {/* Header with BMSCE Logo */}
        <div className="text-center space-y-2">
          <img src="/bmsce-logo.webp" alt="BMSCE" className="w-14 h-14 object-contain mx-auto filter drop-shadow-md" />
          <h2 className="text-2xl font-extrabold text-white tracking-tight">
            Sign In to CampusNexa
          </h2>
          <p className="text-xs text-purple-300">
            Access your student passes, registrations, or coordinator console
          </p>
        </div>

        {/* Demo Fast Login Buttons (Essential for seamless evaluation) */}
        <div className="bg-purple-950/60 p-3.5 rounded-2xl border border-purple-800/50 space-y-2">
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-fuchsia-400">
            <Layers className="w-3 h-3" />
            <span>Instant Demo Account Sign-In:</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemo('STUDENT')}
              className="py-1.5 px-2 rounded-lg bg-purple-900/50 hover:bg-purple-800 text-[11px] font-semibold text-white border border-purple-700/40 text-left"
            >
              🎓 BMSCE Student
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemo('ORGANIZER')}
              className="py-1.5 px-2 rounded-lg bg-purple-900/50 hover:bg-purple-800 text-[11px] font-semibold text-white border border-purple-700/40 text-left"
            >
              ⚡ Event Organizer
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemo('FACULTY')}
              className="py-1.5 px-2 rounded-lg bg-purple-900/50 hover:bg-purple-800 text-[11px] font-semibold text-white border border-purple-700/40 text-left"
            >
              🏛️ Faculty Coord.
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemo('ADMIN')}
              className="py-1.5 px-2 rounded-lg bg-purple-900/50 hover:bg-purple-800 text-[11px] font-semibold text-white border border-purple-700/40 text-left"
            >
              🛡️ Administrator
            </button>
          </div>
        </div>

        {error && (
          <p className="text-xs text-red-300 bg-red-950/60 p-3 rounded-xl border border-red-500/40">
            {error}
          </p>
        )}

        {/* Standard Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-purple-200">Email Address</label>
            <div className="relative">
              <input
                type="email"
                required
                placeholder="student@bmsce.ac.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full glass-input px-3 py-2.5 pl-10 rounded-xl text-xs"
              />
              <Mail className="w-4 h-4 text-purple-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <label className="font-bold text-purple-200">Password</label>
              <Link to="/forgot-password" className="text-fuchsia-400 hover:underline text-[11px]">Forgot?</Link>
            </div>
            <div className="relative">
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full glass-input px-3 py-2.5 pl-10 rounded-xl text-xs"
              />
              <Lock className="w-4 h-4 text-purple-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white shadow-lg shadow-purple-950 transition-all"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="text-center text-xs text-purple-300/80 pt-2 border-t border-purple-950">
          <span>New to CampusNexa? </span>
          <Link to="/register" className="font-bold text-fuchsia-400 hover:underline">
            Register your account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
