import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  LineChart, 
  Line 
} from 'recharts';

const OrganizerAnalytics = () => {
  const deptData = [
    { name: 'CSE', registrations: 340 },
    { name: 'ISE', registrations: 220 },
    { name: 'AIML', registrations: 180 },
    { name: 'ECE', registrations: 150 },
    { name: 'ME', registrations: 90 },
    { name: 'Other', registrations: 50 },
  ];

  const timelineData = [
    { day: 'Day 1', regs: 45 },
    { day: 'Day 2', regs: 120 },
    { day: 'Day 3', regs: 290 },
    { day: 'Day 4', regs: 580 },
    { day: 'Day 5', regs: 840 },
    { day: 'Day 6', regs: 1030 },
  ];

  const pieData = [
    { name: 'BMSCE Students', value: 72, color: '#a855f7' },
    { name: 'External Colleges', value: 28, color: '#ec4899' },
  ];

  return (
    <DashboardLayout title="Event Analytics & Insights" subtitle="Real-time participant velocity, department engagement, and demographic breakdown">
      <div className="space-y-8">
        
        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Timeline Velocity Chart */}
          <div className="lg:col-span-8 glass-card rounded-2xl p-6 border border-purple-800/40 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-purple-300">
              Registration Velocity (Cumulative)
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={timelineData}>
                  <XAxis dataKey="day" stroke="#a78bfa" fontSize={11} />
                  <YAxis stroke="#a78bfa" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#13082b', borderColor: '#7c3aed', borderRadius: '12px' }} />
                  <Line type="monotone" dataKey="regs" stroke="#c026d3" strokeWidth={3} dot={{ fill: '#f43f5e', r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Demographics Pie */}
          <div className="lg:col-span-4 glass-card rounded-2xl p-6 border border-purple-800/40 space-y-4 text-center">
            <h3 className="text-xs font-bold uppercase tracking-wider text-purple-300">
              Participant Demographics
            </h3>
            <div className="h-64 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80}>
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#13082b', borderColor: '#7c3aed', borderRadius: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 text-xs">
              <span className="flex items-center gap-1.5 text-purple-300"><span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> BMSCE (72%)</span>
              <span className="flex items-center gap-1.5 text-fuchsia-300"><span className="w-2.5 h-2.5 rounded-full bg-pink-500" /> External (28%)</span>
            </div>
          </div>

        </div>

        {/* Department Distribution Bar Chart */}
        <div className="glass-card rounded-2xl p-6 border border-purple-800/40 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-purple-300">
            Registrations by BMSCE Engineering Department
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptData}>
                <XAxis dataKey="name" stroke="#a78bfa" fontSize={11} />
                <YAxis stroke="#a78bfa" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#13082b', borderColor: '#7c3aed', borderRadius: '12px' }} />
                <Bar dataKey="registrations" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
};

export default OrganizerAnalytics;
