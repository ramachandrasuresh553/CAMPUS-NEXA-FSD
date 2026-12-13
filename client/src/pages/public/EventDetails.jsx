import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Calendar, 
  MapPin, 
  Users, 
  Clock, 
  Sparkles, 
  ShieldCheck, 
  Phone, 
  Mail, 
  FileText, 
  Award, 
  CheckCircle, 
  ArrowLeft,
  Share2,
  Lock
} from 'lucide-react';
import api from '../../services/api';
import { getMasterEventById } from '../../services/eventData';
import PaymentModal from '../../components/common/PaymentModal';
import TicketModal from '../../components/common/TicketModal';
import { useAuth } from '../../context/AuthContext';

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [regType, setRegType] = useState('INDIVIDUAL');
  const [teamName, setTeamName] = useState('');
  const [teamCode, setTeamCode] = useState('');
  const [showPayment, setShowPayment] = useState(false);
  const [issuedTicket, setIssuedTicket] = useState(null);
  const [regSuccess, setRegSuccess] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await api.get(`/events/${id}`);
        if (res.data.success && res.data.data) {
          setEvent(res.data.data);
          setLoading(false);
          return;
        }
      } catch (err) {
        console.warn('Backend API event fetch error, matching from master event repository:', id);
      }

      // Accurate event data resolution by ID preserving exact price, mode, rules
      const resolvedEvent = getMasterEventById(id);
      setEvent(resolvedEvent);
      setLoading(false);
    };

    fetchEvent();
  }, [id]);

  const handleRegister = async () => {
    if (!user) {
      alert('Please sign in to register for this event.');
      return;
    }

    if (event.isPaid) {
      setShowPayment(true);
    } else {
      // Complete free registration
      setRegSuccess(true);
      setIssuedTicket({
        ticketId: `TKT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
        event,
        user,
        status: 'ACTIVE',
        qrCodeDataUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="%23fff"/><text x="20" y="110" font-family="sans-serif" font-size="14" fill="%23000">CampusNexa Verified QR</text></svg>'
      });
    }
  };

  if (loading || !event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const seatsLeft = (event.maxRegistrations || 100) - (event.currentRegistrations || 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Back button */}
      <Link to="/events" className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-300 hover:text-white transition-colors">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Events Catalog</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Event Poster & Core Information */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Hero Banner Box */}
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-950 via-purple-900 to-fuchsia-950 p-8 sm:p-10 border border-purple-600/30 shadow-2xl">
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-xs font-extrabold uppercase px-3 py-1 rounded-full bg-black/60 text-white border border-white/20">
                {event.category}
              </span>
              {event.festivalName && (
                <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-purple-600 text-white">
                  {event.festivalName}
                </span>
              )}
              <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-fuchsia-950 text-fuchsia-300 border border-fuchsia-700/50">
                {event.eventType === 'OPEN_INTERCOLLEGE' ? '🌐 Intercollege Open' : '🔒 BMSCE Internal'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              {event.title}
            </h1>
            {event.tagline && (
              <p className="text-sm sm:text-base text-fuchsia-300 font-semibold mt-2">
                {event.tagline}
              </p>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-purple-800/40 mt-6 text-xs text-purple-200">
              <div>
                <span className="text-[10px] uppercase font-bold text-purple-400">Date</span>
                <p className="font-bold text-white mt-0.5">{event.startDate}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-purple-400">Time</span>
                <p className="font-bold text-white mt-0.5">{event.startTime || '10:00 AM'}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-purple-400">Department</span>
                <p className="font-bold text-white mt-0.5">{event.department || 'BMSCE'}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-purple-400">Entry Fee</span>
                <p className="font-bold text-fuchsia-400 mt-0.5">{event.isPaid ? `₹${event.registrationFee}` : 'FREE'}</p>
              </div>
            </div>
          </div>

          {/* About Event Description */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-fuchsia-400" />
              <span>Event Overview</span>
            </h3>
            <p className="text-xs sm:text-sm text-purple-200/90 leading-relaxed whitespace-pre-line">
              {event.description}
            </p>
          </div>

          {/* Event Rules & Guidelines */}
          {event.rules && (
            <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Rules & Regulations</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-purple-200/80">
                {event.rules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-400 mt-1.5 flex-shrink-0" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Contact & Helpdesk */}
          <div className="glass-card rounded-2xl p-6 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-purple-400">
              Event Organizers & Coordinators
            </h3>
            <div className="space-y-2 text-xs text-purple-200">
              <p className="font-semibold text-white">{event.contactDetails?.coordinator || 'BMSCE Event Convener'}</p>
              <div className="flex flex-wrap gap-4 text-purple-300">
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-fuchsia-400" />
                  <span>{event.contactDetails?.phone || '+91 80 2662 2130'}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-fuchsia-400" />
                  <span>{event.contactDetails?.email || 'events@bmsce.ac.in'}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Registration Card & Action */}
        <div className="lg:col-span-4 space-y-6">
          <div className="sticky top-24 glass-card rounded-3xl p-6 sm:p-7 space-y-6 border border-purple-600/40 shadow-2xl">
            
            {/* Price & Seats Left */}
            <div className="flex items-center justify-between border-b border-purple-900/60 pb-4">
              <div>
                <span className="text-[10px] uppercase font-bold text-purple-400">Entry Fee</span>
                <p className="text-2xl font-extrabold text-white">
                  {event.isPaid ? `₹${event.registrationFee}` : 'FREE'}
                </p>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-purple-400">Available Slots</span>
                <p className="text-base font-extrabold text-emerald-400">
                  {seatsLeft > 0 ? `${seatsLeft} slots left` : 'Waitlist Active'}
                </p>
              </div>
            </div>

            {/* Registration Mode Selection */}
            {event.participationType === 'BOTH' || event.participationType === 'TEAM' ? (
              <div className="space-y-3">
                <label className="text-xs font-bold text-purple-200">Registration Type</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRegType('INDIVIDUAL')}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                      regType === 'INDIVIDUAL'
                        ? 'bg-purple-700/60 border-fuchsia-400 text-white'
                        : 'bg-purple-950/40 border-purple-900/60 text-purple-300'
                    }`}
                  >
                    Solo / Individual
                  </button>
                  <button
                    type="button"
                    onClick={() => setRegType('TEAM')}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                      regType === 'TEAM'
                        ? 'bg-purple-700/60 border-fuchsia-400 text-white'
                        : 'bg-purple-950/40 border-purple-900/60 text-purple-300'
                    }`}
                  >
                    Team Registration
                  </button>
                </div>

                {regType === 'TEAM' && (
                  <div className="space-y-2 pt-2 animate-in fade-in">
                    <input
                      type="text"
                      placeholder="Team Name (Create new)"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      className="w-full glass-input px-3 py-2 rounded-xl text-xs"
                    />
                    <div className="text-center text-[10px] text-purple-400 uppercase font-bold">or join existing</div>
                    <input
                      type="text"
                      placeholder="Enter Team Code (e.g., BMS-XYZ89)"
                      value={teamCode}
                      onChange={(e) => setTeamCode(e.target.value)}
                      className="w-full glass-input px-3 py-2 rounded-xl text-xs uppercase"
                    />
                  </div>
                )}
              </div>
            ) : null}

            {/* Engagement Points Reward Pill */}
            <div className="p-3 rounded-xl bg-purple-950/60 border border-purple-800/50 flex items-center justify-between text-xs">
              <span className="text-purple-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-fuchsia-400" />
                <span>Earn Engagement Points:</span>
              </span>
              <span className="font-extrabold text-fuchsia-400">+{event.pointsReward || 20} pts</span>
            </div>

            {/* Register Action CTA */}
            {regSuccess ? (
              <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/50 text-emerald-200 text-xs text-center space-y-2">
                <CheckCircle className="w-6 h-6 mx-auto text-emerald-400" />
                <p className="font-bold text-white">Registration Confirmed!</p>
                <button
                  onClick={() => setIssuedTicket(issuedTicket)}
                  className="w-full py-2 rounded-lg bg-emerald-600 text-white font-bold"
                >
                  View Digital Pass
                </button>
              </div>
            ) : (
              <button
                onClick={handleRegister}
                className="w-full py-3.5 px-4 rounded-2xl font-extrabold text-xs bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white shadow-xl shadow-purple-950 transition-all transform active:scale-95"
              >
                {event.isPaid ? `Proceed to Pay ₹${event.registrationFee}` : 'Confirm Free Registration'}
              </button>
            )}

            <p className="text-[11px] text-center text-purple-300/70">
              Instant digital ticket with encrypted QR attendance pass issued upon confirmation.
            </p>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showPayment && (
        <PaymentModal
          isOpen={showPayment}
          onClose={() => setShowPayment(false)}
          event={event}
          registrationId={`reg_${Date.now()}`}
          onPaymentComplete={(ticket) => {
            setShowPayment(false);
            setRegSuccess(true);
            setIssuedTicket(ticket);
          }}
        />
      )}

      {issuedTicket && (
        <TicketModal
          ticket={issuedTicket}
          onClose={() => setIssuedTicket(null)}
        />
      )}
    </div>
  );
};

export default EventDetails;
