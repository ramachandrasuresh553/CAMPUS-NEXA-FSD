import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import EventCard from '../../components/common/EventCard';
import PaymentModal from '../../components/common/PaymentModal';
import TicketModal from '../../components/common/TicketModal';
import { useAuth } from '../../context/AuthContext';

const Workshops = () => {
  const { user } = useAuth();
  const [activePaymentEvent, setActivePaymentEvent] = useState(null);
  const [issuedTicket, setIssuedTicket] = useState(null);

  const workshops = [
    {
      _id: 'ws1',
      title: 'Generative AI & LLM Systems Hands-on Masterclass',
      tagline: 'From Transformers to Autonomous AI Agents',
      description: 'Transformer architectures, Vector Databases, fine-tuning open-weights models, and deploying multi-agent swarms with Dr. AIML Coordinator.',
      category: 'Academic Events',
      department: 'AIML',
      startDate: '2026-03-30',
      startTime: '10:00 AM',
      venue: 'B.S. Narayan Hall, Platinum Block',
      eventType: 'OPEN_INTERCOLLEGE',
      isPaid: true,
      registrationFee: 100,
      currentRegistrations: 98,
      maxRegistrations: 120,
      pointsReward: 15,
    },
    {
      _id: 'ws2',
      title: 'Hands-on Drone Aerodynamics & Flight Controllers',
      tagline: 'Design, Solder & Calibrate Autonomous UAVs',
      description: 'Covers PID controllers, telemetry systems, brushless DC motors, and autonomous GPS waypoints guidance with AeroBMSCE.',
      category: 'Academic Events',
      department: 'ME',
      startDate: '2026-04-08',
      startTime: '10:00 AM',
      venue: 'Mechanical Workshop & Main Ground',
      eventType: 'OPEN_INTERCOLLEGE',
      isPaid: true,
      registrationFee: 150,
      currentRegistrations: 45,
      maxRegistrations: 60,
      pointsReward: 20,
    }
  ];

  const handleRegister = (event) => {
    if (event.isPaid) {
      setActivePaymentEvent(event);
    } else {
      setIssuedTicket({
        ticketId: `TKT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
        event,
        user: user || { name: 'Ananya Rao' },
        status: 'ACTIVE',
        qrCodeDataUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="%23fff"/><text x="20" y="110" font-family="sans-serif" font-size="14" fill="%23000">CampusNexa Verified QR</text></svg>'
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-emerald-400" />
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
            Skill Development
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Workshops, Seminars & Masterclasses
        </h1>
        <p className="text-xs sm:text-sm text-purple-300">
          Hands-on technical certifications and industry masterclasses to boost your engineering credentials.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workshops.map((w) => (
          <EventCard key={w._id} event={w} onRegisterClick={handleRegister} />
        ))}
      </div>

      {activePaymentEvent && (
        <PaymentModal
          isOpen={!!activePaymentEvent}
          onClose={() => setActivePaymentEvent(null)}
          event={activePaymentEvent}
          registrationId={`reg_${Date.now()}`}
          onPaymentComplete={(ticket) => {
            setActivePaymentEvent(null);
            setIssuedTicket(ticket);
          }}
        />
      )}

      {issuedTicket && (
        <TicketModal ticket={issuedTicket} onClose={() => setIssuedTicket(null)} />
      )}
    </div>
  );
};

export default Workshops;
