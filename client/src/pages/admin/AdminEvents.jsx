import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Calendar, CheckCircle2, XCircle, Star, Trash2 } from 'lucide-react';

const AdminEvents = () => {
  const [events, setEvents] = useState([
    { id: '1', title: 'BMSCE PhaseShift 2026: National Tech Fest', dept: 'CSE', fee: 'FREE', status: 'APPROVED', featured: true },
    { id: '2', title: 'BMSCE UTSAV 2026: The Mega Cultural Fiesta', dept: 'General', fee: '₹150', status: 'APPROVED', featured: true },
    { id: '3', title: 'HackBMSCE: 36-Hour National AI Hackathon', dept: 'ISE', fee: '₹300', status: 'APPROVED', featured: true },
    { id: '4', title: 'Kreeda 2026: BMSCE Inter-Department Olympiad', dept: 'Sports', fee: 'FREE', status: 'APPROVED', featured: true },
    { id: '5', title: 'BMSCE Inter-Dept Robowars', dept: 'ME & CSE', fee: '₹250', status: 'PENDING_APPROVAL', featured: false },
  ]);

  const toggleFeatured = (id) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, featured: !e.featured } : e));
  };

  const deleteEvent = (id) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  return (
    <DashboardLayout title="Master Event Administration" subtitle="Control platform event visibility, approvals, and featured placement">
      <div className="space-y-6">
        <div className="glass-card rounded-2xl overflow-hidden border border-purple-800/40">
          <table className="w-full text-left text-xs">
            <thead className="bg-purple-950/60 uppercase font-bold text-purple-300 border-b border-purple-900/50">
              <tr>
                <th className="p-4">Event Name</th>
                <th className="p-4">Department</th>
                <th className="p-4">Fee</th>
                <th className="p-4">Featured</th>
                <th className="p-4">Approval</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-950/60 text-purple-200">
              {events.map((e) => (
                <tr key={e.id} className="hover:bg-purple-950/30">
                  <td className="p-4 font-bold text-white">{e.title}</td>
                  <td className="p-4">{e.dept}</td>
                  <td className="p-4 font-extrabold text-fuchsia-300">{e.fee}</td>
                  <td className="p-4">
                    <button onClick={() => toggleFeatured(e.id)} className="focus:outline-none">
                      <Star className={`w-4 h-4 ${e.featured ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}`} />
                    </button>
                  </td>
                  <td className="p-4">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      e.status === 'APPROVED' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500' : 'bg-amber-950 text-amber-300 border border-amber-500'
                    }`}>
                      {e.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => deleteEvent(e.id)}
                      className="p-1.5 rounded-lg text-red-400 hover:bg-red-950/40 hover:text-red-300"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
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

export default AdminEvents;
