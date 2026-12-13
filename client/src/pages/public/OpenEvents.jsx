import React, { useState } from 'react';
import { Globe, ShieldCheck } from 'lucide-react';
import EventCard from '../../components/common/EventCard';
import PaymentModal from '../../components/common/PaymentModal';
import TicketModal from '../../components/common/TicketModal';
import { useAuth } from '../../context/AuthContext';

const OpenEvents = () => {
  const { user } = useAuth();
  const [activePaymentEvent, setActivePaymentEvent] = useState(null);
  const [issuedTicket, setIssuedTicket] = useState(null);

  const openEvents = [
    {
      _id: 'op1',
      title: 'BMSCE UTSAV 2026: The Mega Cultural Fiesta',
      tagline: 'Open to All College Students Across India',
      description: 'Battle of the Bands, Choreo Night, Fashion Show, Pro-Nites, and over 60+ stage events welcoming colleges nationwide.',
      category: 'Cultural Events',
      department: 'General',
      startDate: '2026-04-10',
      startTime: '10:00 AM',
      venue: 'Open Air Theatre (OAT)',
      eventType: 'OPEN_INTERCOLLEGE',
      festivalName: 'BMSCE UTSAV',
      isPaid: true,
      registrationFee: 150,
      currentRegistrations: 840,
      maxRegistrations: 2000,
      pointsReward: 25,
    },
    {
      _id: 'op2',
      title: 'HackBMSCE: 36-Hour National AI Hackathon',
      tagline: 'Intercollegiate Teams Permitted',
      description: 'Build production-grade AI agents and solve challenges with students from RVCE, PES, IIITB, MIT, and beyond.',
      category: 'Hackathons',
      department: 'ISE',
      startDate: '2026-05-02',
      startTime: '08:30 AM',
      venue: 'Radhakrishnan Seminar Complex',
      eventType: 'OPEN_INTERCOLLEGE',
      isPaid: true,
      registrationFee: 300,
      currentRegistrations: 48,
      maxRegistrations: 100,
      pointsReward: 35,
    },
    {
      _id: 'op3',
      title: 'BMSCE PhaseShift 2026: National Tech Fest',
      tagline: '45+ Competitive Engineering Tracks',
      description: 'Autonomous robotics, coding championships, and technical paper expositions open to engineering students across India.',
      category: 'Technical Events',
      department: 'CSE',
      startDate: '2026-03-25',
      startTime: '09:00 AM',
      venue: 'BMSCE Indoor Stadium & Main Quadrangle',
      eventType: 'OPEN_INTERCOLLEGE',
      festivalName: 'PhaseShift 2026',
      isPaid: false,
      registrationFee: 0,
      currentRegistrations: 142,
      maxRegistrations: 500,
      pointsReward: 30,
    }
  ];

  const handleRegister = (event) => {
    if (event.isPaid) {
      setActivePaymentEvent(event);
    } else {
      setIssuedTicket({
        ticketId: `TKT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
        event,
        user: user || { name: 'External Participant' },
        status: 'ACTIVE',
        qrCodeDataUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="%23fff"/><text x="20" y="110" font-family="sans-serif" font-size="14" fill="%23000">CampusNexa Verified QR</text></svg>'
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-rose-400" />
          <span className="text-xs font-extrabold uppercase tracking-wider text-rose-400">
            Intercollegiate Gateway
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Open Intercollege Events
        </h1>
        <p className="text-xs sm:text-sm text-purple-300">
          Students from other universities and colleges can register without requiring a BMSCE email address. Upload your college ID, pay online, and receive your digital QR pass.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {openEvents.map((op) => (
          <EventCard key={op._id} event={op} onRegisterClick={handleRegister} />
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

export default OpenEvents;
