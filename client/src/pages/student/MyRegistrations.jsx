import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Calendar, CheckCircle, CreditCard, Ticket } from 'lucide-react';
import { Link } from 'react-router-dom';

const MyRegistrations = () => {
  const registrations = [
    {
      id: 'REG-BMS-00142',
      eventName: 'BMSCE PhaseShift 2026: National Tech Fest',
      type: 'Individual',
      status: 'CONFIRMED',
      fee: 'FREE',
      date: 'March 25, 2026',
      ticketId: 'TKT-PS2026-A1'
    },
    {
      id: 'REG-BMS-00891',
      eventName: 'BMSCE UTSAV 2026: The Mega Cultural Fiesta',
      type: 'Solo Pass',
      status: 'CONFIRMED',
      fee: '₹150 (Paid via UPI)',
      date: 'April 10, 2026',
      ticketId: 'TKT-UTSAV-089'
    }
  ];

  return (
    <DashboardLayout title="My Registrations" subtitle="Review your confirmed event slots and payment receipts">
      <div className="space-y-6">
        <div className="glass-card rounded-2xl overflow-hidden border border-purple-800/40">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-purple-950/60 uppercase font-bold text-purple-300 border-b border-purple-900/50">
                <tr>
                  <th className="p-4">Reg ID</th>
                  <th className="p-4">Event Name</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Fee Status</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-950/60 text-purple-200">
                {registrations.map((reg) => (
                  <tr key={reg.id} className="hover:bg-purple-950/30">
                    <td className="p-4 font-mono font-bold text-white">{reg.id}</td>
                    <td className="p-4 font-bold text-white">{reg.eventName}</td>
                    <td className="p-4">{reg.type}</td>
                    <td className="p-4 font-semibold text-fuchsia-300">{reg.fee}</td>
                    <td className="p-4">
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-400">
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>{reg.status}</span>
                      </span>
                    </td>
                    <td className="p-4">
                      <Link
                        to="/student/tickets"
                        className="px-3 py-1 rounded-lg bg-purple-900/60 hover:bg-purple-800 text-white font-bold inline-flex items-center gap-1 text-[11px]"
                      >
                        <Ticket className="w-3 h-3" />
                        <span>View Pass</span>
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

export default MyRegistrations;
