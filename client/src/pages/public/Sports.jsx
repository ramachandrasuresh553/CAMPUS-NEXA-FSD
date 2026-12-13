import React, { useState } from 'react';
import { Trophy } from 'lucide-react';
import EventCard from '../../components/common/EventCard';
import PaymentModal from '../../components/common/PaymentModal';
import TicketModal from '../../components/common/TicketModal';
import { useAuth } from '../../context/AuthContext';

const Sports = () => {
  const { user } = useAuth();
  const [activePaymentEvent, setActivePaymentEvent] = useState(null);
  const [issuedTicket, setIssuedTicket] = useState(null);

  const sportsEvents = [
    {
      _id: 'sp1',
      title: 'Kreeda 2026: BMSCE Inter-Department Olympiad',
      tagline: 'Strength, Spirit, and Sportsmanship',
      description: 'Annual sports festival bringing together 13 engineering departments in Football, Cricket, Badminton, Volleyball, and Athletics.',
      category: 'Sports and Fitness',
      department: 'General',
      startDate: '2026-04-18',
      startTime: '07:00 AM',
      venue: 'BMSCE Sports Complex & Playgrounds',
      eventType: 'INTERNAL',
      isPaid: false,
      registrationFee: 0,
      currentRegistrations: 110,
      maxRegistrations: 350,
      pointsReward: 20,
    },
    {
      _id: 'sp2',
      title: 'BMSCE Intercollegiate Invitational Basketball Tournament',
      tagline: 'Clash of the Titans on the Hardwood',
      description: 'State-level invitational basketball tournament with top college teams competing under floodlights.',
      category: 'Sports and Fitness',
      department: 'General',
      startDate: '2026-04-22',
      startTime: '04:00 PM',
      venue: 'Outdoor Basketball Courts, BMSCE',
      eventType: 'OPEN_INTERCOLLEGE',
      isPaid: false,
      registrationFee: 0,
      currentRegistrations: 64,
      maxRegistrations: 120,
      pointsReward: 20,
    }
  ];

  const handleRegister = (event) => {
    setIssuedTicket({
      ticketId: `TKT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      event,
      user: user || { name: 'Ananya Rao' },
      status: 'ACTIVE',
      qrCodeDataUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="%23fff"/><text x="20" y="110" font-family="sans-serif" font-size="14" fill="%23000">CampusNexa Verified QR</text></svg>'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-400" />
          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
            Athletic Arena
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Sports, Games & Kreeda Olympiad
        </h1>
        <p className="text-xs sm:text-sm text-purple-300">
          Represent your engineering department in basketball, cricket, football, badminton, and track athletics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sportsEvents.map((s) => (
          <EventCard key={s._id} event={s} onRegisterClick={handleRegister} />
        ))}
      </div>

      {issuedTicket && (
        <TicketModal ticket={issuedTicket} onClose={() => setIssuedTicket(null)} />
      )}
    </div>
  );
};

export default Sports;
