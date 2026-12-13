import React from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { 
  Calendar, 
  Users, 
  CreditCard, 
  CheckCircle, 
  PlusCircle, 
  ScanLine, 
  ArrowRight, 
  TrendingUp, 
  Award 
} from 'lucide-react';

const OrganizerDashboard = () => {
  return (
    <DashboardLayout
      title="Event Organizer Operations Console"
      subtitle="PhaseShift & BMSCE Student Council Event Coordination Portal"
    >
      <div className="space-y-8">
        
        {/* Top 4 Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-card rounded-2xl p-5 border border-purple-800/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-300">Events Hosted</span>
              <Calendar className="w-5 h-5 text-fuchsia-400" />
            </div>
            <p className="text-3xl font-extrabold text-white">4</p>
            <p className="text-[11px] text-purple-400">2 Live • 2 Upcoming</p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-purple-800/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-300">Total Registrations</span>
              <Users className="w-5 h-5 text-blue-400" />
            </div>
            <p className="text-3xl font-extrabold text-white">1,030</p>
            <p className="text-[11px] text-emerald-400">+142 this week</p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-purple-800/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-300">Revenue Generated</span>
              <CreditCard className="w-5 h-5 text-amber-400" />
            </div>
            <p className="text-3xl font-extrabold text-white">₹1,40,400</p>
            <p className="text-[11px] text-purple-400">Verified Razorpay Settlements</p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-purple-800/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-300">Checked-in Attendance</span>
              <CheckCircle className="w-5 h-5 text-emerald-400" />
            </div>
            <p className="text-3xl font-extrabold text-white">680</p>
            <p className="text-[11px] text-emerald-400">66% Turnout rate</p>
          </div>
        </div>

        {/* Quick Action Shortcuts */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            to="/organizer/create-event"
            className="glass-card p-6 rounded-2xl border border-purple-600/40 flex items-center justify-between group hover:border-fuchsia-400 transition-all"
          >
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white group-hover:text-fuchsia-300">Create New Event</h3>
              <p className="text-xs text-purple-300">Configure team sizes, dates, poster and ticketing</p>
            </div>
            <PlusCircle className="w-6 h-6 text-fuchsia-400 group-hover:scale-110 transition-transform" />
          </Link>

          <Link
            to="/organizer/scanner"
            className="glass-card p-6 rounded-2xl border border-purple-600/40 flex items-center justify-between group hover:border-emerald-400 transition-all"
          >
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white group-hover:text-emerald-300">QR Attendance Scanner</h3>
              <p className="text-xs text-purple-300">Live gate scanner with instant point award</p>
            </div>
            <ScanLine className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform" />
          </Link>

          <Link
            to="/organizer/certificates"
            className="glass-card p-6 rounded-2xl border border-purple-600/40 flex items-center justify-between group hover:border-amber-400 transition-all"
          >
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white group-hover:text-amber-300">Issue Certificates</h3>
              <p className="text-xs text-purple-300">Batch generate credentials for verified attendees</p>
            </div>
            <Award className="w-6 h-6 text-amber-400 group-hover:scale-110 transition-transform" />
          </Link>
        </div>

        {/* Managed Events Summary */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white">Your Managed BMSCE Events</h3>
            <Link to="/organizer/events" className="text-xs font-semibold text-fuchsia-400 hover:underline">
              View All Events
            </Link>
          </div>

          <div className="glass-card rounded-2xl overflow-hidden border border-purple-800/40">
            <table className="w-full text-left text-xs">
              <thead className="bg-purple-950/60 uppercase font-bold text-purple-300 border-b border-purple-900/50">
                <tr>
                  <th className="p-4">Event Title</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Registrations</th>
                  <th className="p-4">Approval Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-950/60 text-purple-200">
                {[
                  { title: 'BMSCE PhaseShift 2026', cat: 'Technical', regs: '142 / 500', status: 'APPROVED', statusColor: 'text-emerald-400' },
                  { title: 'HackBMSCE: 36-Hr AI Hackathon', cat: 'Hackathons', regs: '48 / 100', status: 'APPROVED', statusColor: 'text-emerald-400' },
                  { title: 'BMSCE Inter-Dept Robowars', cat: 'Technical', regs: '24 / 40', status: 'PENDING_APPROVAL', statusColor: 'text-amber-400' }
                ].map((ev, i) => (
                  <tr key={i} className="hover:bg-purple-950/30">
                    <td className="p-4 font-bold text-white">{ev.title}</td>
                    <td className="p-4">{ev.cat}</td>
                    <td className="p-4 font-semibold text-fuchsia-300">{ev.regs}</td>
                    <td className="p-4">
                      <span className={`font-bold ${ev.statusColor}`}>{ev.status}</span>
                    </td>
                    <td className="p-4">
                      <Link
                        to="/organizer/events"
                        className="px-3 py-1 rounded-lg bg-purple-900/60 hover:bg-purple-800 text-white font-bold"
                      >
                        Manage
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
};

export default OrganizerDashboard;
