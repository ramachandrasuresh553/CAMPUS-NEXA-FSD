import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { 
  Sparkles, 
  Ticket, 
  Calendar, 
  CheckCircle, 
  Award, 
  ArrowRight, 
  TrendingUp, 
  Bell, 
  QrCode,
  Flame
} from 'lucide-react';
import TicketModal from '../../components/common/TicketModal';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [selectedTicket, setSelectedTicket] = useState(null);

  // Sample dynamic student tickets
  const activeTickets = [
    {
      ticketId: 'TKT-PS2026-A1',
      event: {
        title: 'BMSCE PhaseShift 2026: National Tech Fest',
        startDate: '2026-03-25',
        startTime: '09:00 AM',
        venue: 'BMSCE Indoor Stadium',
        category: 'Technical Events',
      },
      user: user || { name: 'Ananya Rao' },
      status: 'ACTIVE',
      qrCodeDataUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="%23fff"/><text x="20" y="110" font-family="sans-serif" font-size="14" fill="%23000">CampusNexa Verified QR</text></svg>'
    }
  ];

  return (
    <DashboardLayout
      title={`Welcome back, ${user?.name || 'Ramachandra Naik'}!`}
      subtitle={`${user?.collegeName || 'BMS College of Engineering'} • Dept: CSE 3rd Sem • USN: ${user?.usn || '1BM24CS026'}`}
    >
      <div className="space-y-8">
        
        {/* Top 4 Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="glass-card rounded-2xl p-5 border border-purple-800/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-300">Total Points</span>
              <Sparkles className="w-5 h-5 text-fuchsia-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-white">{user?.points || 145}</span>
              <span className="text-xs text-fuchsia-400 font-semibold">+35 this month</span>
            </div>
            <p className="text-[11px] text-purple-400">Rank #1 in CSE Department</p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-purple-800/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-300">Active Passes</span>
              <Ticket className="w-5 h-5 text-blue-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-white">1</span>
              <span className="text-xs text-emerald-400 font-semibold">QR Ready</span>
            </div>
            <p className="text-[11px] text-purple-400">PhaseShift 2026 Pass</p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-purple-800/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-300">Verified Attendance</span>
              <CheckCircle className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-white">4</span>
              <span className="text-xs text-emerald-400 font-semibold">100% Rate</span>
            </div>
            <p className="text-[11px] text-purple-400">All scanned successfully</p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-purple-800/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-300">Activity Streak</span>
              <Flame className="w-5 h-5 text-amber-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-white">4</span>
              <span className="text-xs text-amber-400 font-semibold">Consecutive Fests</span>
            </div>
            <p className="text-[11px] text-purple-400">Campus Champion Badge</p>
          </div>
        </div>

        {/* Next Upcoming Digital Ticket Pass Banner */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-fuchsia-500/40 bg-gradient-to-r from-purple-950/60 via-purple-900/30 to-fuchsia-950/40 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                Next Upcoming Event Pass
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                BMSCE PhaseShift 2026: National Tech Fest
              </h2>
              <p className="text-xs text-purple-200/80 mt-1">
                March 25, 2026 • 09:00 AM • BMSCE Indoor Stadium
              </p>
            </div>

            <button
              onClick={() => setSelectedTicket(activeTickets[0])}
              className="flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl font-bold text-xs bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-lg hover:scale-105 transition-all"
            >
              <QrCode className="w-4 h-4" />
              <span>Show QR Ticket</span>
            </button>
          </div>
        </div>

        {/* Two Column Layout: Recommended Events & Recent Badges */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Recommended Events */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-fuchsia-400" />
                <span>Recommended Based on Your CSE Department</span>
              </h3>
              <Link to="/events" className="text-xs text-fuchsia-400 font-semibold hover:underline">
                View All
              </Link>
            </div>

            <div className="space-y-3">
              {[
                { title: 'HackBMSCE: 36-Hr AI Hackathon', date: 'May 02, 2026', fee: '₹300/team', pts: '+35 pts', cat: 'Hackathons' },
                { title: 'Generative AI & LLM Systems Masterclass', date: 'March 30, 2026', fee: '₹100', pts: '+15 pts', cat: 'Academic Events' },
                { title: 'BMSCE UTSAV 2026 Cultural Fest', date: 'April 10, 2026', fee: '₹150', pts: '+25 pts', cat: 'Cultural Events' },
              ].map((ev, i) => (
                <div key={i} className="glass-card p-4 rounded-xl flex items-center justify-between gap-4 border border-purple-900/40">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase text-purple-400">{ev.cat}</span>
                    <h4 className="text-xs font-bold text-white">{ev.title}</h4>
                    <p className="text-[11px] text-purple-300">{ev.date} • {ev.fee}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-extrabold text-fuchsia-400">{ev.pts}</span>
                    <Link
                      to="/events"
                      className="p-2 rounded-lg bg-purple-900/60 hover:bg-purple-800 text-white"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Badges & Profile Snapshot */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Unlocked Badges</span>
            </h3>

            <div className="glass-card p-5 rounded-2xl space-y-4 border border-purple-800/40">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-900/80 border border-purple-500/50 flex items-center justify-center text-xl">
                  🌟
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Campus Pioneer</h4>
                  <p className="text-[10px] text-purple-300">Registered on CampusNexa platform</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-900/80 border border-blue-500/50 flex items-center justify-center text-xl">
                  💻
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Hackathon Warrior</h4>
                  <p className="text-[10px] text-purple-300">Completed 36hr Prototype at BMS HackFest</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-900/80 border border-amber-500/50 flex items-center justify-center text-xl">
                  🏆
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">100 Club Champion</h4>
                  <p className="text-[10px] text-purple-300">Exceeded 100+ Campus Engagement Points</p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/student/points"
                  className="w-full block text-center py-2 rounded-xl text-xs font-bold bg-purple-950 hover:bg-purple-900 border border-purple-800/60 text-white"
                >
                  View Points Ledger
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedTicket && (
        <TicketModal ticket={selectedTicket} onClose={() => setSelectedTicket(null)} />
      )}
    </DashboardLayout>
  );
};

export default StudentDashboard;
