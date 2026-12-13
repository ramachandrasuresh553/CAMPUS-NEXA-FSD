import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Bell, Send, CheckCircle2 } from 'lucide-react';

const AdminAnnouncements = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [priority, setPriority] = useState('NORMAL');
  const [dispatched, setDispatched] = useState(false);

  const announcements = [
    {
      id: 1,
      title: 'PhaseShift 2026 Registrations are Now Live!',
      content: 'Early bird access for PhaseShift 2026 technical competitions is officially opened.',
      priority: 'HIGH',
      date: 'Today, 09:30 AM',
    },
    {
      id: 2,
      title: 'BMSCE UTSAV 2026 Auditions Commencing Next Week',
      content: 'Dance, Music, and Drama forum preliminary auditions for UTSAV 2026 will be held at OAT.',
      priority: 'NORMAL',
      date: 'Yesterday, 04:15 PM',
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setDispatched(true);
    setTitle('');
    setContent('');
  };

  return (
    <DashboardLayout title="Broadcast Announcements" subtitle="Push platform-wide announcements and alerts to students & faculty">
      <div className="space-y-8 max-w-4xl">
        
        {/* Creator Form */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-purple-600/40">
          <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5 text-amber-400" />
            <span>Create Platform Broadcast</span>
          </h3>

          {dispatched && (
            <div className="p-4 mb-4 rounded-xl bg-emerald-950/60 border border-emerald-500/50 text-emerald-200 text-xs flex items-center justify-between">
              <span>Announcement published and dispatched to student notifications feed!</span>
              <button onClick={() => setDispatched(false)} className="underline font-bold">Dismiss</button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-purple-200">Announcement Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Schedule Change for Choreo Night"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full glass-input px-3.5 py-2.5 rounded-xl text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-purple-200">Priority Level</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full glass-input px-3 py-2 rounded-xl text-xs"
              >
                <option value="NORMAL">Normal Announcement</option>
                <option value="HIGH">High Priority (Pinned)</option>
                <option value="URGENT">Urgent Alert (Emergency / Venue Change)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-purple-200">Message Content</label>
              <textarea
                rows="3"
                required
                placeholder="Broadcast details..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full glass-input px-3 py-2 rounded-xl text-xs"
              ></textarea>
            </div>

            <button
              type="submit"
              className="flex items-center gap-2 py-2.5 px-5 rounded-xl font-bold text-xs bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-lg"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Broadcast to Campus</span>
            </button>
          </form>
        </div>

        {/* Existing Announcements */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-purple-300">Active Broadcasts</h4>
          {announcements.map((a) => (
            <div key={a.id} className="glass-card p-4 rounded-xl border border-purple-800/40 space-y-1">
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  a.priority === 'HIGH' ? 'bg-amber-950 text-amber-300 border border-amber-500' : 'bg-purple-950 text-purple-300'
                }`}>
                  {a.priority}
                </span>
                <span className="text-[11px] text-purple-400">{a.date}</span>
              </div>
              <h4 className="text-xs font-bold text-white mt-1">{a.title}</h4>
              <p className="text-xs text-purple-200/80">{a.content}</p>
            </div>
          ))}
        </div>

      </div>
    </DashboardLayout>
  );
};

export default AdminAnnouncements;
