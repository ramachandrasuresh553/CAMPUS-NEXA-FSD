import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Calendar, Users, Eye, Edit, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const OrganizerEvents = () => {
  const events = [
    {
      id: 'ev1',
      title: 'BMSCE PhaseShift 2026: National Tech Fest',
      category: 'Technical Events',
      dates: 'March 25 - 27, 2026',
      venue: 'Indoor Stadium',
      registrations: 142,
      max: 500,
      fee: 'FREE',
      status: 'APPROVED',
    },
    {
      id: 'ev2',
      title: 'HackBMSCE: 36-Hour National AI Hackathon',
      category: 'Hackathons',
      dates: 'May 02 - 04, 2026',
      venue: 'Radhakrishnan Seminar Complex',
      registrations: 48,
      max: 100,
      fee: '₹300/team',
      status: 'APPROVED',
    }
  ];

  return (
    <DashboardLayout title="My Hosted Events" subtitle="Manage attendee rosters, approval status, and gate tickets">
      <div className="space-y-6">
        <div className="glass-card rounded-2xl overflow-hidden border border-purple-800/40">
          <table className="w-full text-left text-xs">
            <thead className="bg-purple-950/60 uppercase font-bold text-purple-300 border-b border-purple-900/50">
              <tr>
                <th className="p-4">Event Name</th>
                <th className="p-4">Schedule</th>
                <th className="p-4">Registrations</th>
                <th className="p-4">Fee</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-950/60 text-purple-200">
              {events.map((e) => (
                <tr key={e.id} className="hover:bg-purple-950/30">
                  <td className="p-4 font-bold text-white">{e.title}</td>
                  <td className="p-4">{e.dates}</td>
                  <td className="p-4 font-semibold text-fuchsia-300">{e.registrations} / {e.max}</td>
                  <td className="p-4 font-bold text-emerald-400">{e.fee}</td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500 font-bold text-[10px]">
                      {e.status}
                    </span>
                  </td>
                  <td className="p-4 flex items-center gap-2">
                    <Link
                      to="/organizer/scanner"
                      className="px-3 py-1 rounded-lg bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-bold"
                    >
                      Scan Pass
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default OrganizerEvents;
