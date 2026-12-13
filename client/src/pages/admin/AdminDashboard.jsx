import React from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { 
  Users, 
  Calendar, 
  CreditCard, 
  ShieldCheck, 
  Bell, 
  TrendingUp, 
  Clock, 
  CheckCircle,
  FileText
} from 'lucide-react';

const AdminDashboard = () => {
  return (
    <DashboardLayout
      title="Platform Master Administration"
      subtitle="BMS College of Engineering CampusNexa Central Operations System"
    >
      <div className="space-y-8">
        
        {/* Metric Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-card rounded-2xl p-5 border border-purple-800/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-300">Total Platform Users</span>
              <Users className="w-5 h-5 text-blue-400" />
            </div>
            <p className="text-3xl font-extrabold text-white">4,820</p>
            <p className="text-[11px] text-emerald-400">4,200 Students • 620 External</p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-purple-800/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-300">Total College Events</span>
              <Calendar className="w-5 h-5 text-fuchsia-400" />
            </div>
            <p className="text-3xl font-extrabold text-white">28</p>
            <p className="text-[11px] text-purple-400">12 Live • 16 Upcoming</p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-purple-800/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-300">Gross Platform Volume</span>
              <CreditCard className="w-5 h-5 text-amber-400" />
            </div>
            <p className="text-3xl font-extrabold text-white">₹3,42,800</p>
            <p className="text-[11px] text-purple-400">100% Verified Signatures</p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-purple-800/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-300">Attendance Scan Rate</span>
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <p className="text-3xl font-extrabold text-white">84.2%</p>
            <p className="text-[11px] text-emerald-400">Cryptographically Verified</p>
          </div>
        </div>

        {/* Quick Admin Navigation Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            to="/admin/users"
            className="glass-card p-6 rounded-2xl border border-purple-600/40 flex items-center justify-between group hover:border-blue-400 transition-all"
          >
            <div>
              <h3 className="text-base font-bold text-white group-hover:text-blue-300">User Management</h3>
              <p className="text-xs text-purple-300">Verify USNs, college IDs & roles</p>
            </div>
            <Users className="w-6 h-6 text-blue-400" />
          </Link>

          <Link
            to="/admin/events"
            className="glass-card p-6 rounded-2xl border border-purple-600/40 flex items-center justify-between group hover:border-fuchsia-400 transition-all"
          >
            <div>
              <h3 className="text-base font-bold text-white group-hover:text-fuchsia-300">Master Events</h3>
              <p className="text-xs text-purple-300">Review, publish or feature events</p>
            </div>
            <Calendar className="w-6 h-6 text-fuchsia-400" />
          </Link>

          <Link
            to="/admin/announcements"
            className="glass-card p-6 rounded-2xl border border-purple-600/40 flex items-center justify-between group hover:border-amber-400 transition-all"
          >
            <div>
              <h3 className="text-base font-bold text-white group-hover:text-amber-300">Broadcast Alerts</h3>
              <p className="text-xs text-purple-300">Push college notifications</p>
            </div>
            <Bell className="w-6 h-6 text-amber-400" />
          </Link>
        </div>

        {/* Security Audit Trails */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-white">System Security & Activity Audit Log</h3>

          <div className="glass-card rounded-2xl overflow-hidden border border-purple-800/40 divide-y divide-purple-950/60 text-xs">
            {[
              { action: 'QR_CHECKIN', user: 'Gate Scanner Terminal 1', details: 'Checked in student 1BM22CS089 at PhaseShift', time: '12:04 PM', type: 'SECURITY' },
              { action: 'APPROVE_EVENT', user: 'Dr. B. Ravishankar (Faculty)', details: 'Approved PhaseShift 2026 track publications', time: '11:30 AM', type: 'ADMIN' },
              { action: 'PAYMENT_VERIFIED', user: 'Razorpay Gateway Webhook', details: 'SHA-256 signature confirmed for ₹150 pass', time: '10:55 AM', type: 'PAYMENT' },
              { action: 'USER_REGISTERED', user: 'Vikram Aditya (RVCE)', details: 'External student account verified', time: '10:12 AM', type: 'AUTH' },
            ].map((log, i) => (
              <div key={i} className="p-4 flex items-center justify-between hover:bg-purple-950/30">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-fuchsia-400">{log.action}</span>
                    <span className="text-[10px] text-purple-400">by {log.user}</span>
                  </div>
                  <p className="text-purple-200">{log.details}</p>
                </div>
                <span className="text-[11px] text-purple-400 font-mono">{log.time}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
