import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { UserAvatar } from '../../components/avatars';
import { Sparkles, Award, Flame, TrendingUp, Trophy } from 'lucide-react';

const MyPoints = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('ALL');

  const pointTransactions = [
    { id: 1, action: 'First Prize - PhaseShift CodeSprint', date: '2026-03-27', points: '+50 pts', balance: 145 },
    { id: 2, action: 'Completed 36hr Prototype at BMS HackFest', date: '2026-03-15', points: '+30 pts', balance: 95 },
    { id: 3, action: 'Attendance at Generative AI Masterclass', date: '2026-03-30', points: '+15 pts', balance: 65 },
    { id: 4, action: 'Event Review & Feedback Submission', date: '2026-03-28', points: '+5 pts', balance: 50 },
    { id: 5, action: 'Welcome Bonus on CampusNexa', date: '2026-03-01', points: '+10 pts', balance: 45 },
  ];

  const collegeLeaderboard = [
    { rank: 1, name: 'Ramachandra Naik', usn: '1BM24CS026', dept: 'CSE (3rd Sem)', pts: 165, badge: '🥇 Gold Champion', gender: 'MALE', avatarId: 'male-1' },
    { rank: 2, name: 'Rakshita', usn: '1BM23CS078', dept: 'CSE (5th Sem)', pts: 140, badge: '🥈 Silver', gender: 'FEMALE', avatarId: 'female-1' },
    { rank: 3, name: 'Sinchana N R', usn: '1BM23IS045', dept: 'ISE (5th Sem)', pts: 125, badge: '🥉 Bronze', gender: 'FEMALE', avatarId: 'female-2' },
    { rank: 4, name: 'Ekatha', usn: '1BM24AI012', dept: 'AIML (3rd Sem)', pts: 110, badge: 'Top 5%', gender: 'FEMALE', avatarId: 'female-3' },
    { rank: 5, name: 'Karthik N', usn: '1BM22EC078', dept: 'ECE', pts: 95, badge: 'Top 10%', gender: 'MALE', avatarId: 'male-3' },
  ];

  return (
    <DashboardLayout title="Engagement Points & Gamification" subtitle="Track your rewards, points ledger, and college leaderboard rank">
      <div className="space-y-8">
        
        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass-card rounded-2xl p-6 border border-purple-800/40 text-center space-y-2">
            <span className="text-xs uppercase font-bold text-purple-400">Total Points Earned</span>
            <p className="text-4xl font-black text-fuchsia-400">{user?.points || 145}</p>
            <p className="text-[11px] text-purple-300">Level: Senior Innovator</p>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-purple-800/40 text-center space-y-2">
            <span className="text-xs uppercase font-bold text-purple-400">College Rank</span>
            <p className="text-4xl font-black text-amber-400">#1</p>
            <p className="text-[11px] text-purple-300">Out of 4,200+ students</p>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-purple-800/40 text-center space-y-2">
            <span className="text-xs uppercase font-bold text-purple-400">Activity Streak</span>
            <p className="text-4xl font-black text-emerald-400">4 Fests</p>
            <p className="text-[11px] text-purple-300">Multiplier: 1.5x active</p>
          </div>
        </div>

        {/* Two Column Grid: Transactions vs Leaderboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Point Transactions Ledger */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-fuchsia-400" />
              <span>Points Transaction Ledger</span>
            </h3>

            <div className="glass-card rounded-2xl overflow-hidden border border-purple-800/40 divide-y divide-purple-950/60">
              {pointTransactions.map((tx) => (
                <div key={tx.id} className="p-4 flex items-center justify-between text-xs hover:bg-purple-950/30">
                  <div className="space-y-0.5">
                    <p className="font-bold text-white">{tx.action}</p>
                    <p className="text-[11px] text-purple-400">{tx.date}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-extrabold text-sm text-fuchsia-400">{tx.points}</span>
                    <p className="text-[10px] text-purple-400">Balance: {tx.balance}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* College Leaderboard */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>BMSCE College Leaderboard</span>
            </h3>

            <div className="glass-card rounded-2xl p-5 border border-purple-800/40 space-y-3">
              {collegeLeaderboard.map((item) => (
                <div key={item.rank} className="p-3 rounded-xl bg-purple-950/40 border border-purple-900/40 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-purple-900 text-white flex items-center justify-center font-bold text-xs">
                      {item.rank}
                    </span>
                    <UserAvatar avatarId={item.avatarId} gender={item.gender} size="xs" name={item.name} />
                    <div>
                      <p className="font-bold text-white">{item.name}</p>
                      <p className="text-[10px] text-purple-400">{item.usn} • {item.dept}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-extrabold text-fuchsia-400">{item.pts} pts</span>
                    <p className="text-[9px] text-purple-300">{item.badge}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
};

export default MyPoints;
