import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Calendar, CheckCircle, Clock } from 'lucide-react';

const MyAttendance = () => {
  const attendanceRecords = [
    {
      id: 'att1',
      eventName: 'PhaseShift CodeSprint Championship',
      date: '2026-03-26',
      time: '02:15 PM',
      scannedBy: 'Aarav Sharma (PhaseShift Coordinator)',
      pointsEarned: 30,
      status: 'VERIFIED',
    },
    {
      id: 'att2',
      eventName: 'BMSCE Annual Blood Donation Camp',
      date: '2026-04-05',
      time: '10:45 AM',
      scannedBy: 'Rotaract NSS Coordinator',
      pointsEarned: 30,
      status: 'VERIFIED',
    },
    {
      id: 'att3',
      eventName: 'Generative AI & LLM Systems Masterclass',
      date: '2026-03-30',
      time: '10:05 AM',
      scannedBy: 'AIML Faculty Dept',
      pointsEarned: 15,
      status: 'VERIFIED',
    }
  ];

  return (
    <DashboardLayout title="My Attendance Records" subtitle="Verified check-in history with cryptographic timestamps">
      <div className="space-y-6">
        <div className="glass-card rounded-2xl overflow-hidden border border-purple-800/40">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-purple-950/60 uppercase font-bold text-purple-300 border-b border-purple-900/50">
                <tr>
                  <th className="p-4">Event Name</th>
                  <th className="p-4">Date & Time</th>
                  <th className="p-4">Verified By</th>
                  <th className="p-4">Points Credited</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-950/60 text-purple-200">
                {attendanceRecords.map((r) => (
                  <tr key={r.id} className="hover:bg-purple-950/30">
                    <td className="p-4 font-bold text-white">{r.eventName}</td>
                    <td className="p-4">{r.date} • {r.time}</td>
                    <td className="p-4">{r.scannedBy}</td>
                    <td className="p-4 font-extrabold text-fuchsia-400">+{r.pointsEarned} pts</td>
                    <td className="p-4">
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-400">
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>{r.status}</span>
                      </span>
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

export default MyAttendance;
