import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, IndianRupee, Sparkles, ArrowRight, Tag } from 'lucide-react';

const EventCard = ({ event, onRegisterClick }) => {
  if (!event) return null;

  const formatDate = (d) => {
    try {
      const date = new Date(d);
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return d;
    }
  };

  const getPosterBg = (category) => {
    if (category?.includes('Technical') || category?.includes('Hackathon')) {
      return 'from-blue-900 via-indigo-900 to-purple-900';
    } else if (category?.includes('Cultural')) {
      return 'from-purple-900 via-fuchsia-900 to-pink-900';
    } else if (category?.includes('Sports')) {
      return 'from-amber-900 via-orange-900 to-red-900';
    }
    return 'from-purple-950 via-indigo-950 to-slate-900';
  };

  const seatsPercent = Math.min(
    100,
    Math.round(((event.currentRegistrations || 0) / (event.maxRegistrations || 100)) * 100)
  );

  return (
    <div className="glass-card rounded-2xl overflow-hidden flex flex-col group border border-purple-800/30 hover:border-fuchsia-500/50 transition-all duration-300">
      
      {/* Thumbnail / Poster Banner */}
      <div className={`relative h-48 w-full bg-gradient-to-br ${getPosterBg(event.category)} overflow-hidden`}>
        {event.poster ? (
          <img
            src={event.poster}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-fuchsia-600/20 via-transparent to-black/60">
            <span className="text-3xl mb-2">
              {event.category?.includes('Cultural') ? '🎭' : event.category?.includes('Sports') ? '🏆' : event.category?.includes('Hackathon') ? '💻' : '⚡'}
            </span>
            <p className="text-white font-extrabold text-base tracking-tight line-clamp-2 px-2">
              {event.title}
            </p>
          </div>
        )}

        {/* Badges on Poster */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-white border border-white/20">
            {event.category || 'Event'}
          </span>
          {event.festivalName && (
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-purple-600/80 backdrop-blur-md text-white border border-purple-400/40">
              {event.festivalName}
            </span>
          )}
        </div>

        <div className="absolute top-3 right-3 z-10">
          <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full backdrop-blur-md shadow-md ${
            event.isPaid
              ? 'bg-amber-500/90 text-slate-950 border border-amber-300'
              : 'bg-emerald-500/90 text-slate-950 border border-emerald-300'
          }`}>
            {event.isPaid ? `₹${event.registrationFee}` : 'FREE'}
          </span>
        </div>

        {/* Bottom Banner Department Tag */}
        <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[11px] text-white/90">
          <span className="bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-semibold">
            {event.department ? `Dept: ${event.department}` : 'BMSCE'}
          </span>
          <span className="bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-semibold text-fuchsia-300">
            {event.eventType === 'OPEN_INTERCOLLEGE' ? '🌐 Intercollege' : '🔒 Internal Only'}
          </span>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="text-base font-bold text-white group-hover:text-fuchsia-300 transition-colors line-clamp-1">
            {event.title}
          </h3>
          <p className="text-xs text-purple-200/70 mt-1.5 line-clamp-2 leading-relaxed">
            {event.description}
          </p>
        </div>

        {/* Info Grid */}
        <div className="space-y-2 text-xs text-purple-300/80 border-t border-purple-950/60 pt-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-fuchsia-400 flex-shrink-0" />
            <span className="truncate">{formatDate(event.startDate)} • {event.startTime || '10:00 AM'}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-fuchsia-400 flex-shrink-0" />
            <span className="truncate">{event.venue || 'BMSCE Campus'}</span>
          </div>
          <div className="flex items-center justify-between text-[11px] pt-1">
            <span className="flex items-center gap-1 text-purple-300">
              <Users className="w-3 h-3 text-purple-400" />
              <span>{event.currentRegistrations || 0} / {event.maxRegistrations || 100} registered</span>
            </span>
            <span className="font-bold text-fuchsia-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>+{event.pointsReward || 20} pts</span>
            </span>
          </div>

          {/* Registration Progress */}
          <div className="w-full bg-purple-950/70 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-purple-500 to-fuchsia-500 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${seatsPercent}%` }}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex items-center gap-2">
          <Link
            to={`/events/${event._id || event.id}`}
            className="flex-1 text-center py-2 px-3 rounded-xl text-xs font-bold text-purple-200 bg-purple-950/80 hover:bg-purple-900 border border-purple-800/60 hover:text-white transition-all"
          >
            Details
          </Link>

          <button
            onClick={() => onRegisterClick ? onRegisterClick(event) : null}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 shadow-md shadow-purple-950 transition-all transform active:scale-95"
          >
            <span>Register</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
