import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { UserAvatar } from '../../components/avatars';
import { Users, CheckCircle2, XCircle, Search, ShieldCheck } from 'lucide-react';

const AdminUsers = () => {
  const [search, setSearch] = useState('');
  const [users, setUsers] = useState([
    { id: 'u1', name: 'Ramachandra Naik', email: 'ramachandrasuresh.cs26@bmsce.ac.in', usn: '1BM24CS026', role: 'BMSCE_STUDENT', dept: 'CSE (3rd Sem)', status: 'VERIFIED', gender: 'MALE', avatarId: 'male-1' },
    { id: 'u2', name: 'Rakshita', email: 'rakshita.cs23@bmsce.ac.in', usn: '1BM23CS078', role: 'BMSCE_STUDENT', dept: 'CSE (5th Sem)', status: 'VERIFIED', gender: 'FEMALE', avatarId: 'female-1' },
    { id: 'u3', name: 'Sinchana N R', email: 'sinchana.is23@bmsce.ac.in', usn: '1BM23IS045', role: 'BMSCE_STUDENT', dept: 'ISE (5th Sem)', status: 'VERIFIED', gender: 'FEMALE', avatarId: 'female-2' },
    { id: 'u4', name: 'Ekatha', email: 'ekatha.ai24@bmsce.ac.in', usn: '1BM24AI012', role: 'BMSCE_STUDENT', dept: 'AIML (3rd Sem)', status: 'VERIFIED', gender: 'FEMALE', avatarId: 'female-3' },
    { id: 'u5', name: 'Aarav Sharma', email: 'organizer@bmsce.ac.in', usn: '1BM21CS014', role: 'ORGANIZER', dept: 'CSE', status: 'VERIFIED', gender: 'MALE', avatarId: 'male-4' },
    { id: 'u6', name: 'Dr. B. Ravishankar', email: 'faculty@bmsce.ac.in', usn: 'FAC-CSE-104', role: 'FACULTY_COORDINATOR', dept: 'CSE', status: 'VERIFIED', gender: 'MALE', avatarId: 'male-5' },
    { id: 'u7', name: 'Vikram Aditya', email: 'guest.student@rvce.edu.in', usn: 'RVCE-22-ECE', role: 'EXTERNAL_STUDENT', dept: 'RVCE', status: 'VERIFIED', gender: 'MALE', avatarId: 'male-3' },
  ]);

  const toggleStatus = (id, newStatus) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: newStatus } : u));
  };

  const filtered = users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.usn.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout title="User Directory & Verification" subtitle="Manage students, faculty, external participants and account authorization">
      <div className="space-y-6">
        
        {/* Search Bar */}
        <div className="relative max-w-md">
          <input
            type="text"
            placeholder="Search by name, email, or USN..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full glass-input px-3.5 py-2.5 rounded-xl text-xs"
          />
        </div>

        {/* Users Table */}
        <div className="glass-card rounded-2xl overflow-hidden border border-purple-800/40">
          <table className="w-full text-left text-xs">
            <thead className="bg-purple-950/60 uppercase font-bold text-purple-300 border-b border-purple-900/50">
              <tr>
                <th className="p-4">Name & Email</th>
                <th className="p-4">USN / Faculty ID</th>
                <th className="p-4">Role</th>
                <th className="p-4">Department</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-950/60 text-purple-200">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-purple-950/30">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <UserAvatar avatarId={u.avatarId} gender={u.gender} size="sm" name={u.name} />
                      <div>
                        <p className="font-bold text-white">{u.name}</p>
                        <p className="text-[11px] text-purple-400">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 font-mono font-bold text-purple-200">{u.usn}</td>
                  <td className="p-4">
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-purple-900 text-purple-300">
                      {u.role.replace('BMSCE_', '').replace('_', ' ')}
                    </span>
                  </td>
                  <td className="p-4">{u.dept}</td>
                  <td className="p-4">
                    <span className={`font-bold text-[10px] px-2 py-0.5 rounded-full ${
                      u.status === 'VERIFIED'
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-500'
                        : 'bg-amber-950 text-amber-300 border border-amber-500'
                    }`}>
                      {u.status}
                    </span>
                  </td>
                  <td className="p-4">
                    {u.status === 'PENDING' ? (
                      <button
                        onClick={() => toggleStatus(u.id, 'VERIFIED')}
                        className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px]"
                      >
                        Approve
                      </button>
                    ) : (
                      <button
                        onClick={() => toggleStatus(u.id, 'PENDING')}
                        className="px-2.5 py-1 rounded-lg bg-purple-950 hover:bg-purple-900 border border-purple-700/50 text-purple-300 font-bold text-[11px]"
                      >
                        Re-evaluate
                      </button>
                    )}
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

export default AdminUsers;
