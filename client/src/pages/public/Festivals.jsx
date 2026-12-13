import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Calendar, MapPin, ArrowRight, Award } from 'lucide-react';

const Festivals = () => {
  const fests = [
    {
      title: 'BMSCE UTSAV 2026',
      tagline: 'South India’s Largest Collegiate Cultural Festival',
      category: 'Cultural Festival',
      dates: 'April 10 - 12, 2026',
      venue: 'Open Air Theatre (OAT) & Campus Quadrangle',
      expectedFootfall: '25,000+ Footfall',
      description: 'With over 35 years of glorious history, BMSCE UTSAV is a high-octane celebration of music, dance, theatrical arts, and pop culture. Featuring premier headliner pro-nites, celebrity musicians, choreo night, and Battle of the Bands.',
      tracks: ['Battle of the Bands', 'Western & Contemporary Choreo', 'Fashion Show (Vogue)', 'Street Play (Nukkad Natak)', 'Eastern Classical Solo & Group'],
      color: 'from-pink-900 via-purple-900 to-indigo-950',
    },
    {
      title: 'PhaseShift 2026',
      tagline: 'National Level Annual Technical Symposium',
      category: 'Technical Fest',
      dates: 'March 25 - 27, 2026',
      venue: 'BMSCE Indoor Stadium & Platinum Jubilee Block',
      expectedFootfall: '6,000+ Engineers',
      description: 'PhaseShift is the premier technological summit uniting 13 engineering departments. Featuring 40+ competitions across AI/ML, Autonomous Robotics, Web3, IoT, and Paper Presentations.',
      tracks: ['Agentic AI Hackathon', 'RoboWars & Line Follower', 'CodeSprint Algorithmic Challenge', 'Circuit Debugging', 'Paper Presentation Expo'],
      color: 'from-blue-900 via-indigo-900 to-purple-950',
    },
    {
      title: 'Kreeda 2026',
      tagline: 'Inter-Department Sports Olympiad',
      category: 'Sports & Athletics',
      dates: 'April 18 - 21, 2026',
      venue: 'BMSCE Sports Complex & Playgrounds',
      expectedFootfall: '2,500+ Athletes',
      description: 'The premier athletic clash of BMS College of Engineering. 13 departments fight for the coveted Kreeda Championship Trophy across Cricket, Football, Basketball, Volleyball, and Athletics.',
      tracks: ['Cricket League', 'Football Championship', 'Basketball Tournament', 'Badminton & Table Tennis', 'Track & Field 100m - 1500m'],
      color: 'from-amber-900 via-orange-900 to-red-950',
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-extrabold uppercase tracking-widest text-fuchsia-400">
          Campus Celebrations
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          BMSCE College Festivals
        </h1>
        <p className="text-xs sm:text-sm text-purple-300">
          Experience the monumental celebrations, national symposiums, and sports championships of BMS College of Engineering.
        </p>
      </div>

      <div className="space-y-8">
        {fests.map((fest, index) => (
          <div
            key={index}
            className={`rounded-3xl p-8 sm:p-10 bg-gradient-to-br ${fest.color} border border-purple-600/30 shadow-2xl relative overflow-hidden`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase px-3 py-1 rounded-full bg-black/50 text-white border border-white/20">
                  {fest.category}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                  {fest.title}
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-fuchsia-300 mt-0.5">
                  {fest.tagline}
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold px-3 py-1.5 rounded-xl bg-white/10 text-white border border-white/20">
                  {fest.expectedFootfall}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed max-w-3xl pt-4">
              {fest.description}
            </p>

            {/* Sub-Tracks */}
            <div className="pt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-purple-300 mb-2">Featured Tracks & Competitions</h4>
              <div className="flex flex-wrap gap-2">
                {fest.tracks.map((track, i) => (
                  <span key={i} className="text-xs font-medium px-3 py-1 rounded-lg bg-black/40 text-purple-200 border border-purple-500/30">
                    {track}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 mt-6">
              <div className="flex items-center gap-4 text-xs text-purple-200">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-fuchsia-400" />
                  <span>{fest.dates}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-fuchsia-400" />
                  <span>{fest.venue}</span>
                </span>
              </div>
              <Link
                to="/events"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-white text-slate-900 hover:bg-purple-100 shadow-lg transition-all"
              >
                <span>View All Events for {fest.title}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Festivals;
