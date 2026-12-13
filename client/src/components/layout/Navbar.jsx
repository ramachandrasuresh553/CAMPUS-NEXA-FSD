import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth, ROLES } from '../../context/AuthContext';
import { UserAvatar } from '../avatars';
import { 
  Calendar, 
  Sparkles, 
  UserCheck, 
  PlusCircle, 
  Bell, 
  Menu, 
  X, 
  ChevronDown, 
  Award, 
  Ticket, 
  QrCode,
  ShieldAlert,
  LogOut,
  Layers,
  Compass
} from 'lucide-react';

const Navbar = () => {
  const { user, logout, switchRole } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const getDashboardPath = () => {
    if (!user) return '/login';
    switch (user.role) {
      case ROLES.ADMIN:
        return '/admin/dashboard';
      case ROLES.ORGANIZER:
        return '/organizer/dashboard';
      case ROLES.FACULTY_COORDINATOR:
      case ROLES.BMSCE_FACULTY:
        return '/faculty/dashboard';
      default:
        return '/student/dashboard';
    }
  };

  const navLinks = [
    { label: 'Events', path: '/events' },
    { label: 'Festivals', path: '/festivals' },
    { label: 'Hackathons', path: '/hackathons' },
    { label: 'Cultural', path: '/cultural' },
    { label: 'Sports', path: '/sports' },
    { label: 'Clubs', path: '/clubs' },
    { label: 'About', path: '/about' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0e0722]/85 backdrop-blur-md border-b border-purple-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & College Branding */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 flex-shrink-0 bg-white/10 p-1 rounded-full border border-purple-500/30 group-hover:border-purple-400 transition-all duration-300">
              <img 
                src="/bmsce-logo.webp" 
                alt="BMS College of Engineering Logo" 
                className="w-full h-full object-contain filter drop-shadow-md"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl sm:text-2xl tracking-tight bg-gradient-to-r from-white via-purple-200 to-fuchsia-400 bg-clip-text text-transparent">
                  CampusNexa
                </span>
                <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800/60">
                  BMSCE
                </span>
              </div>
              <p className="text-[10px] text-purple-300/80 font-medium tracking-wide hidden sm:block">
                BMS College of Engineering • ESTD 1946
              </p>
            </div>
          </Link>

          {/* Center Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'text-white bg-purple-900/40 border border-purple-500/30 shadow-sm shadow-purple-950'
                      : 'text-purple-200/80 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Quick Demo Role Switcher */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-purple-950/70 border border-purple-700/40 text-purple-200 hover:text-white hover:border-purple-500 transition-all"
                title="Switch role for live demonstration"
              >
                <Layers className="w-3.5 h-3.5 text-fuchsia-400" />
                <span className="hidden md:inline">Role:</span>
                <span className="text-white capitalize font-bold">
                  {user ? user.role.replace('BMSCE_', '').replace('_', ' ') : 'Select'}
                </span>
                <ChevronDown className="w-3 h-3 text-purple-400" />
              </button>

              {roleDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-56 rounded-xl bg-[#140b2e] border border-purple-600/40 shadow-2xl p-2 z-50 text-left animate-in fade-in slide-in-from-top-2"
                  onMouseLeave={() => setRoleDropdownOpen(false)}
                >
                  <div className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-purple-400 border-b border-purple-900/40">
                    Switch Demo Account
                  </div>
                  <button
                    onClick={() => { switchRole('STUDENT'); setRoleDropdownOpen(false); }}
                    className="w-full text-left px-2.5 py-2 rounded-lg text-xs font-medium text-purple-200 hover:bg-purple-900/40 hover:text-white flex items-center justify-between"
                  >
                    <span>🎓 BMSCE Student</span>
                    <span className="text-[10px] text-fuchsia-400">145 pts</span>
                  </button>
                  <button
                    onClick={() => { switchRole('ORGANIZER'); setRoleDropdownOpen(false); }}
                    className="w-full text-left px-2.5 py-2 rounded-lg text-xs font-medium text-purple-200 hover:bg-purple-900/40 hover:text-white flex items-center justify-between"
                  >
                    <span>⚡ Event Organizer</span>
                    <span className="text-[10px] text-purple-400">PhaseShift</span>
                  </button>
                  <button
                    onClick={() => { switchRole('FACULTY'); setRoleDropdownOpen(false); }}
                    className="w-full text-left px-2.5 py-2 rounded-lg text-xs font-medium text-purple-200 hover:bg-purple-900/40 hover:text-white flex items-center justify-between"
                  >
                    <span>🏛️ Faculty Coordinator</span>
                    <span className="text-[10px] text-blue-400">CSE Dept</span>
                  </button>
                  <button
                    onClick={() => { switchRole('ADMIN'); setRoleDropdownOpen(false); }}
                    className="w-full text-left px-2.5 py-2 rounded-lg text-xs font-medium text-purple-200 hover:bg-purple-900/40 hover:text-white flex items-center justify-between"
                  >
                    <span>🛡️ Platform Admin</span>
                    <span className="text-[10px] text-amber-400">Full Access</span>
                  </button>
                  <button
                    onClick={() => { switchRole('EXTERNAL'); setRoleDropdownOpen(false); }}
                    className="w-full text-left px-2.5 py-2 rounded-lg text-xs font-medium text-purple-200 hover:bg-purple-900/40 hover:text-white flex items-center justify-between"
                  >
                    <span>🌐 External Student</span>
                    <span className="text-[10px] text-emerald-400">RVCE</span>
                  </button>
                </div>
              )}
            </div>

            {/* Host Event Action */}
            <Link
              to="/organizer/create-event"
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white shadow-md shadow-purple-900/40 transition-all transform hover:scale-[1.02]"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Host Event</span>
            </Link>

            {/* User Dashboard / Auth button */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-purple-900/30 border border-purple-800/40 transition-all"
                >
                  <UserAvatar
                    avatarId={user.avatarId}
                    gender={user.gender}
                    size="sm"
                    name={user.name}
                  />
                  <span className="hidden xl:block text-xs font-semibold text-white max-w-[100px] truncate">
                    {user.name}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-purple-300 hidden xl:block" />
                </button>

                {userDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-64 rounded-xl bg-[#140b2e] border border-purple-600/40 shadow-2xl p-2 z-50 text-left"
                    onMouseLeave={() => setUserDropdownOpen(false)}
                  >
                    <div className="px-3 py-2 border-b border-purple-900/40">
                      <p className="text-sm font-bold text-white truncate">{user.name}</p>
                      <p className="text-xs text-purple-300/70 truncate">{user.email}</p>
                      <span className="mt-1 inline-block text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full bg-purple-900/60 text-purple-200 border border-purple-700/50">
                        {user.role}
                      </span>
                    </div>

                    <div className="py-1">
                      <Link
                        to={getDashboardPath()}
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-purple-200 hover:bg-purple-900/50 hover:text-white"
                      >
                        <Compass className="w-4 h-4 text-purple-400" />
                        <span>Go to Dashboard</span>
                      </Link>
                      <Link
                        to="/student/tickets"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-purple-200 hover:bg-purple-900/50 hover:text-white"
                      >
                        <Ticket className="w-4 h-4 text-fuchsia-400" />
                        <span>My Digital Tickets</span>
                      </Link>
                      <Link
                        to="/verify-certificate"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-purple-200 hover:bg-purple-900/50 hover:text-white"
                      >
                        <Award className="w-4 h-4 text-amber-400" />
                        <span>Verify Certificate</span>
                      </Link>
                    </div>

                    <div className="border-t border-purple-900/40 pt-1">
                      <button
                        onClick={() => { logout(); setUserDropdownOpen(false); }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-red-300 hover:bg-red-950/40 hover:text-red-200"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-purple-900/50 hover:bg-purple-800/60 border border-purple-700/40 transition-all"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="hidden sm:inline-block px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 shadow-md transition-all"
                >
                  Register
                </Link>
              </div>
            )}

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-purple-300 hover:text-white hover:bg-white/5"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#110729] border-b border-purple-900/50 px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-purple-200 hover:bg-purple-900/40 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-purple-900/50 flex flex-col gap-2">
            <Link
              to="/organizer/create-event"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-lg text-xs font-bold bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white"
            >
              + Host an Event
            </Link>
            <Link
              to={getDashboardPath()}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-lg text-xs font-bold bg-purple-950 border border-purple-700/50 text-white"
            >
              Open Dashboard
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
