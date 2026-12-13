import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { CheckCircle2, XCircle, Clock, AlertCircle } from 'lucide-react';

const FacultyApprovals = () => {
  const [proposals, setProposals] = useState([
    {
      id: 'prop1',
      title: 'BMSCE Inter-Dept Robowars & Drone Racing Challenge',
      organizer: 'Robotics Club BMSCE (Lead: Aarav Sharma)',
      department: 'Mechanical & CSE Joint',
      venue: 'Main Ground & Indoor Quadrangle',
      dates: 'April 24, 2026',
      description: 'Autonomous line followers, heavy combat bots, and FPV drone navigation circuits. Prize pool of ₹40,000.',
      status: 'PENDING_APPROVAL',
      isPaid: true,
      fee: '₹250 per team',
    }
  ]);

  const [message, setMessage] = useState('');

  const handleAction = (id, action) => {
    setProposals(prev => prev.map(p => p.id === id ? { ...p, status: action } : p));
    setMessage(`Proposal has been marked as ${action}! Notification dispatched to event organizer.`);
  };

  return (
    <DashboardLayout title="Event Approvals Review Queue" subtitle="Verify safety guidelines, budget, and institutional decorum before publishing">
      <div className="space-y-6">
        
        {message && (
          <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/50 text-emerald-200 text-xs flex items-center justify-between">
            <span>{message}</span>
            <button onClick={() => setMessage('')} className="underline font-bold">Dismiss</button>
          </div>
        )}

        <div className="space-y-4">
          {proposals.map((prop) => (
            <div key={prop.id} className="glass-card rounded-2xl p-6 border border-purple-800/40 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-900/50 pb-3">
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-amber-950 text-amber-300 border border-amber-600/40">
                  {prop.status}
                </span>
                <span className="text-xs text-purple-400 font-semibold">{prop.department}</span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">{prop.title}</h3>
                <p className="text-xs text-purple-300 mt-1">Submitted by: <strong className="text-white">{prop.organizer}</strong></p>
                <p className="text-xs text-purple-200/80 mt-2 leading-relaxed">{prop.description}</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-purple-950/40 p-3 rounded-xl text-purple-200">
                <div>
                  <span className="text-[10px] uppercase text-purple-400 font-bold">Date</span>
                  <p className="font-bold text-white">{prop.dates}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-purple-400 font-bold">Venue</span>
                  <p className="font-bold text-white">{prop.venue}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-purple-400 font-bold">Registration Fee</span>
                  <p className="font-bold text-fuchsia-400">{prop.fee}</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-purple-400 font-bold">Risk Assessment</span>
                  <p className="font-bold text-emerald-400">Passed Low-Risk</p>
                </div>
              </div>

              {prop.status === 'PENDING_APPROVAL' ? (
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => handleAction(prop.id, 'APPROVED')}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl font-bold text-xs bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg transition-all"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Approve & Authorize Publication</span>
                  </button>
                  <button
                    onClick={() => handleAction(prop.id, 'REJECTED')}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl font-bold text-xs bg-red-950/80 hover:bg-red-900 border border-red-700/50 text-red-300 transition-all"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Reject Proposal</span>
                  </button>
                </div>
              ) : (
                <p className="text-xs font-bold text-emerald-400 pt-2">Decision recorded: {prop.status}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default FacultyApprovals;
