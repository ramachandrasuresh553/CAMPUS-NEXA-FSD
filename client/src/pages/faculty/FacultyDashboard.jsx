import React from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { CheckCircle2, Clock, Calendar, Users, Award, ArrowRight } from 'lucide-react';

const FacultyDashboard = () => {
  const { user } = useAuth();

  return (
    <DashboardLayout
      title="Faculty Coordinator Console"
      subtitle="BMSCE Department of Computer Science & Engineering • Academic Year 2025-2026"
    >
      <div className="space-y-8">
        
        {/* Top 4 Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-card rounded-2xl p-5 border border-purple-800/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-300">Pending Approvals</span>
              <Clock className="w-5 h-5 text-amber-400" />
            </div>
            <p className="text-3xl font-extrabold text-amber-400">1</p>
            <p className="text-[11px] text-purple-400">Awaiting faculty review</p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-purple-800/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-300">Department Events</span>
              <Calendar className="w-5 h-5 text-blue-400" />
            </div>
            <p className="text-3xl font-extrabold text-white">6</p>
            <p className="text-[11px] text-purple-400">CSE & Allied Forums</p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-purple-800/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-300">Student Participation</span>
              <Users className="w-5 h-5 text-emerald-400" />
            </div>
            <p className="text-3xl font-extrabold text-white">740</p>
            <p className="text-[11px] text-emerald-400">Active CSE students</p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-purple-800/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-300">Certificates Endorsed</span>
              <Award className="w-5 h-5 text-fuchsia-400" />
            </div>
            <p className="text-3xl font-extrabold text-white">410</p>
            <p className="text-[11px] text-purple-400">Institutional signature verified</p>
          </div>
        </div>

        {/* Pending Review Queue Alert */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-950/60 to-purple-950/40 border border-amber-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-amber-900 text-amber-300">
              Action Required
            </span>
            <h3 className="text-base font-bold text-white">
              BMSCE Inter-Dept Robowars: Event Proposal Submitted
            </h3>
            <p className="text-xs text-purple-200">
              Submitted by Aero & Robotics Club. Requires Faculty Convener endorsement before public ticketing opens.
            </p>
          </div>
          <Link
            to="/faculty/approvals"
            className="px-5 py-2.5 rounded-xl font-bold text-xs bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg whitespace-nowrap"
          >
            Review Proposal
          </Link>
        </div>

        {/* Department Activity Overview */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white">Active Department Events (CSE)</h3>
            <Link to="/faculty/department-events" className="text-xs font-semibold text-fuchsia-400 hover:underline">
              View Department Calendar
            </Link>
          </div>

          <div className="glass-card rounded-2xl overflow-hidden border border-purple-800/40">
            <table className="w-full text-left text-xs">
              <thead className="bg-purple-950/60 uppercase font-bold text-purple-300 border-b border-purple-900/50">
                <tr>
                  <th className="p-4">Event Title</th>
                  <th className="p-4">Lead Organizer</th>
                  <th className="p-4">Registrations</th>
                  <th className="p-4">Dates</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-950/60 text-purple-200">
                <tr className="hover:bg-purple-950/30">
                  <td className="p-4 font-bold text-white">BMSCE PhaseShift 2026: National Tech Fest</td>
                  <td className="p-4">Aarav Sharma</td>
                  <td className="p-4 font-semibold text-fuchsia-400">142 / 500</td>
                  <td className="p-4">March 25 - 27, 2026</td>
                  <td className="p-4 font-bold text-emerald-400">APPROVED</td>
                </tr>
                <tr className="hover:bg-purple-950/30">
                  <td className="p-4 font-bold text-white">PhaseShift CodeSprint Championship</td>
                  <td className="p-4">Coding Club BMSCE</td>
                  <td className="p-4 font-semibold text-fuchsia-400">120 / 200</td>
                  <td className="p-4">March 26, 2026</td>
                  <td className="p-4 font-bold text-emerald-400">APPROVED</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
};

export default FacultyDashboard;
