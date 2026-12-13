import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { CreditCard, IndianRupee, ArrowDownRight, ShieldCheck, Download } from 'lucide-react';

const OrganizerPayments = () => {
  const transactions = [
    { id: 'TXN-90812', event: 'HackBMSCE Team Pass (Team ByteForce)', student: 'Karthik N', amount: 300, date: '2026-03-22', status: 'SETTLED' },
    { id: 'TXN-90813', event: 'BMSCE UTSAV Pro-Nite Access Pass', student: 'Vikram Aditya', amount: 150, date: '2026-03-21', status: 'SETTLED' },
    { id: 'TXN-90814', event: 'HackBMSCE Team Pass (Team NeuroAI)', student: 'Sneha Reddy', amount: 300, date: '2026-03-20', status: 'SETTLED' },
  ];

  return (
    <DashboardLayout title="Revenue & Payments Hub" subtitle="Track ticket collections, transaction signatures, and payout disbursements">
      <div className="space-y-6">
        
        {/* Revenue Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass-card rounded-2xl p-6 border border-purple-800/40 text-center space-y-1">
            <span className="text-xs uppercase font-bold text-purple-400">Total Net Collections</span>
            <p className="text-3xl font-black text-emerald-400">₹1,40,400</p>
            <p className="text-[11px] text-purple-300">Razorpay 256-Bit Signed</p>
          </div>
          <div className="glass-card rounded-2xl p-6 border border-purple-800/40 text-center space-y-1">
            <span className="text-xs uppercase font-bold text-purple-400">Paid Registrations</span>
            <p className="text-3xl font-black text-white">888</p>
            <p className="text-[11px] text-purple-300">UTSAV & HackBMSCE</p>
          </div>
          <div className="glass-card rounded-2xl p-6 border border-purple-800/40 text-center space-y-1">
            <span className="text-xs uppercase font-bold text-purple-400">Refund Requests</span>
            <p className="text-3xl font-black text-purple-300">0</p>
            <p className="text-[11px] text-emerald-400">100% Satisfaction Rate</p>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="glass-card rounded-2xl overflow-hidden border border-purple-800/40">
          <table className="w-full text-left text-xs">
            <thead className="bg-purple-950/60 uppercase font-bold text-purple-300 border-b border-purple-900/50">
              <tr>
                <th className="p-4">Txn ID</th>
                <th className="p-4">Event Track</th>
                <th className="p-4">Attendee / Team</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Date</th>
                <th className="p-4">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-950/60 text-purple-200">
              {transactions.map((t) => (
                <tr key={t.id} className="hover:bg-purple-950/30">
                  <td className="p-4 font-mono font-bold text-white">{t.id}</td>
                  <td className="p-4 font-bold text-white">{t.event}</td>
                  <td className="p-4">{t.student}</td>
                  <td className="p-4 font-extrabold text-emerald-400">₹{t.amount}</td>
                  <td className="p-4">{t.date}</td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500 font-bold text-[10px]">
                      {t.status}
                    </span>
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

export default OrganizerPayments;
