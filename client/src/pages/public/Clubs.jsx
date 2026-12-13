import React, { useState } from 'react';
import { Users, Sparkles, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Clubs = () => {
  const { user } = useAuth();
  const [joinedClub, setJoinedClub] = useState(null);

  const clubsList = [
    {
      id: 'c1',
      name: 'Coding Club BMSCE',
      category: 'Technical',
      description: 'Fostering competitive programming, open source contributions, Hackathons, and full-stack software development at BMSCE.',
      facultyAdvisor: 'Dr. Umadevi V (CSE)',
      membersCount: 420,
      eventsCount: 14,
      icon: '💻',
    },
    {
      id: 'c2',
      name: 'Ninaad - Indian Music Society',
      category: 'Cultural',
      description: 'The official classical and contemporary fusion music society of BMS College of Engineering. Represents BMSCE at national cultural festivals.',
      facultyAdvisor: 'Dr. H.S. Guruprasad',
      membersCount: 230,
      eventsCount: 8,
      icon: '🎵',
    },
    {
      id: 'c3',
      name: 'Paramvah - The Dance Crew',
      category: 'Cultural',
      description: 'Award-winning western hip-hop and eastern contemporary dance group representing BMSCE in intercollegiate competitions.',
      facultyAdvisor: 'Prof. Preetha S',
      membersCount: 180,
      eventsCount: 12,
      icon: '💃',
    },
    {
      id: 'c4',
      name: 'Rotaract Club BMSCE',
      category: 'Social & Service',
      description: 'Leadership through community service, blood donation camps, environmental initiatives, and youth welfare outreach.',
      facultyAdvisor: 'Dr. Mangala Keshava',
      membersCount: 510,
      eventsCount: 22,
      icon: '🤝',
    },
    {
      id: 'c5',
      name: 'Robotics Club & AeroBMSCE',
      category: 'Technical',
      description: 'Autonomous drones, battle bots, rover design, embedded IoT hardware, and satellite telemetry systems.',
      facultyAdvisor: 'Dr. Suresh R (Mechanical)',
      membersCount: 290,
      eventsCount: 9,
      icon: '🤖',
    },
    {
      id: 'c6',
      name: 'Chiranthana - Kannada Sangha',
      category: 'Cultural & Literary',
      description: 'Celebrating Kannada literature, drama, Yakshagana, Rajyotsava celebrations, and classical heritage.',
      facultyAdvisor: 'Dr. K. R. Sudhindra',
      membersCount: 340,
      eventsCount: 10,
      icon: '📖',
    }
  ];

  const handleJoinClub = (club) => {
    setJoinedClub(club.name);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-fuchsia-400" />
          <span className="text-xs font-extrabold uppercase tracking-wider text-fuchsia-400">
            Student Societies
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          College Clubs & Student Societies
        </h1>
        <p className="text-xs sm:text-sm text-purple-300">
          Join BMSCE’s student-led organizations. Build technical projects, participate in cultural fests, and lead community impact.
        </p>
      </div>

      {joinedClub && (
        <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/50 text-emerald-200 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>You have successfully registered your membership interest for <strong>{joinedClub}</strong>!</span>
          </div>
          <button onClick={() => setJoinedClub(null)} className="text-emerald-300 underline font-bold">Dismiss</button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clubsList.map((club) => (
          <div key={club.id} className="glass-card rounded-2xl p-6 flex flex-col justify-between space-y-5 border border-purple-800/30 hover:border-purple-600/50">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-3xl">{club.icon}</span>
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-800/50">
                  {club.category}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white">{club.name}</h3>
              <p className="text-xs text-purple-200/80 leading-relaxed">{club.description}</p>
            </div>

            <div className="space-y-3 border-t border-purple-950/70 pt-4 text-xs text-purple-300">
              <p className="text-[11px] truncate">Advisor: <strong className="text-white">{club.facultyAdvisor}</strong></p>
              <div className="flex items-center justify-between text-[11px]">
                <span>👥 {club.membersCount} Members</span>
                <span>📅 {club.eventsCount} Events</span>
              </div>
              <button
                onClick={() => handleJoinClub(club)}
                className="w-full py-2.5 px-4 rounded-xl font-bold text-xs bg-purple-900/60 hover:bg-purple-800 text-white border border-purple-700/50 hover:border-purple-500 transition-all"
              >
                Join Club
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Clubs;
