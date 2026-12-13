import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth, ROLES } from '../../context/AuthContext';
import { UserAvatar } from '../avatars';
import {
  LayoutDashboard,
  Calendar,
  Ticket,
  QrCode,
  Award,
  CheckCircle,
  Sparkles,
  Users,
  Settings,
  PlusCircle,
  FileText,
  BarChart3,
  CreditCard,
  Bell,
  MessageSquare,
  Bookmark,
  Shield,
  Layers,
  LogOut,
  ScanLine
} from 'lucide-react';

const DashboardLayout = ({ children, title, subtitle }) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="glass-card p-8 rounded-2xl max-w-md w-full text-center space-y-4">
          <Shield className="w-12 h-12 text-purple-400 mx-auto" />
          <h2 className="text-xl font-bold text-white">Authentication Required</h2>
          <p className="text-xs text-purple-300">Please sign in to access your dashboard portal.</p>
          <Link to="/login" className="inline-block px-5 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-bold text-xs">
            Sign In to CampusNexa
          </Link>
        </div>
      </div>
    );
  }

  // Sidebar navigation tailored to user role
  const getNavItems = () => {
    switch (user.role) {
      case ROLES.ADMIN:
        return [
          { label: 'Admin Overview', path: '/admin/dashboard', icon: LayoutDashboard },
          { label: 'User Directory', path: '/admin/users', icon: Users },
          { label: 'Master Events', path: '/admin/events', icon: Calendar },
          { label: 'Categories', path: '/admin/categories', icon: Layers },
          { label: 'Departments', path: '/admin/departments', icon: FileText },
          { label: 'Revenue & Payments', path: '/admin/revenue', icon: CreditCard },
          { label: 'Announcements', path: '/admin/announcements', icon: Bell },
          { label: 'Audit Logs', path: '/admin/audit-logs', icon: Shield },
          { label: 'Platform Settings', path: '/admin/settings', icon: Settings },
        ];
      case ROLES.ORGANIZER:
        return [
          { label: 'Organizer Overview', path: '/organizer/dashboard', icon: LayoutDashboard },
          { label: 'Create New Event', path: '/organizer/create-event', icon: PlusCircle },
          { label: 'My Managed Events', path: '/organizer/events', icon: Calendar },
          { label: 'QR Attendance Scanner', path: '/organizer/scanner', icon: ScanLine },
          { label: 'Payments & Revenue', path: '/organizer/payments', icon: CreditCard },
          { label: 'Issue Certificates', path: '/organizer/certificates', icon: Award },
          { label: 'Analytics & Reports', path: '/organizer/analytics', icon: BarChart3 },
        ];
      case ROLES.FACULTY_COORDINATOR:
      case ROLES.BMSCE_FACULTY:
        return [
          { label: 'Faculty Overview', path: '/faculty/dashboard', icon: LayoutDashboard },
          { label: 'Event Approvals', path: '/faculty/approvals', icon: CheckCircle },
          { label: 'Department Events', path: '/faculty/department-events', icon: Calendar },
          { label: 'Department Analytics', path: '/faculty/analytics', icon: BarChart3 },
        ];
      default: // BMSCE_STUDENT, EXTERNAL_STUDENT
        return [
          { label: 'Student Dashboard', path: '/student/dashboard', icon: LayoutDashboard },
          { label: 'My Profile', path: '/student/profile', icon: Users },
          { label: 'My Registrations', path: '/student/registrations', icon: Calendar },
          { label: 'My Digital Tickets', path: '/student/tickets', icon: Ticket },
          { label: 'My Attendance', path: '/student/attendance', icon: CheckCircle },
          { label: 'Engagement Points', path: '/student/points', icon: Sparkles },
          { label: 'My Certificates', path: '/student/certificates', icon: Award },
          { label: 'Saved Events', path: '/student/saved', icon: Bookmark },
          { label: 'Notifications', path: '/student/notifications', icon: Bell },
          { label: 'Event Feedback', path: '/student/feedback', icon: MessageSquare },
        ];
    }
  };

  const navItems = getNavItems();

  return (
    <div className="min-h-screen bg-[#0c061e] flex flex-col md:flex-row">
      
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#110729]/90 border-r border-purple-950 flex flex-col flex-shrink-0">
        
        {/* User Card in Sidebar */}
        <div className="p-5 border-b border-purple-950/70">
          <div className="flex items-center gap-3">
            <UserAvatar
              avatarId={user.avatarId}
              gender={user.gender}
              size="md"
              name={user.name}
            />
            <div className="overflow-hidden">
              <h4 className="text-xs font-bold text-white truncate">{user.name}</h4>
              <p className="text-[11px] text-purple-300/70 truncate">{user.department || 'BMSCE'}</p>
              <div className="mt-1 flex items-center gap-1.5">
                <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-purple-900/60 text-purple-200 border border-purple-700/40">
                  {user.role.replace('BMSCE_', '').replace('_', ' ')}
                </span>
                {user.points !== undefined && (
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-fuchsia-950 text-fuchsia-300 border border-fuchsia-800/40">
                    {user.points} pts
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Nav Items */}
        <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-800/70 to-fuchsia-800/70 text-white shadow-md shadow-purple-950 border border-purple-600/40'
                    : 'text-purple-300/80 hover:bg-purple-950/50 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-fuchsia-300' : 'text-purple-400'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer Logout */}
        <div className="p-3 border-t border-purple-950">
          <button
            onClick={logout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-red-300/90 hover:bg-red-950/40 hover:text-red-200 transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto min-h-screen">
        {/* Top Header Banner in Dashboard */}
        <div className="bg-gradient-to-r from-purple-950/40 via-purple-900/20 to-transparent border-b border-purple-950/60 px-6 py-6 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                {title || 'Dashboard'}
              </h1>
              {subtitle && (
                <p className="text-xs text-purple-300/80 mt-1">{subtitle}</p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Link
                to="/events"
                className="px-3 py-1.5 rounded-lg text-xs font-bold text-purple-200 bg-purple-950 border border-purple-800/60 hover:text-white hover:border-purple-600 transition-all"
              >
                Explore Events
              </Link>
            </div>
          </div>
        </div>

        {/* Child Pages Container */}
        <div className="p-6 sm:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
