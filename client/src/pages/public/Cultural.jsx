import React, { useState } from 'react';
import { Music, Sparkles } from 'lucide-react';
import EventCard from '../../components/common/EventCard';
import PaymentModal from '../../components/common/PaymentModal';
import TicketModal from '../../components/common/TicketModal';
import { useAuth } from '../../context/AuthContext';

const Cultural = () => {
  const { user } = useAuth();
  const [activePaymentEvent, setActivePaymentEvent] = useState(null);
  const [issuedTicket, setIssuedTicket] = useState(null);

  const culturalEvents = [
    {
      _id: 'cult1',
      title: 'BMSCE UTSAV 2026: The Mega Cultural Fiesta',
      tagline: 'South India’s Premier Cultural Festival',
      description: 'Three days of electrifying concerts, pro-nites, Battle of the Bands, Fashion Shows, Street Plays, and Choreography Night.',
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
      _id: 'cult2',
      title: 'Ninaad: Classical & Fusion Music Night',
      tagline: 'A Symphony of Indian Melodies',
      description: 'Classical Carnatic, Hindustani, and Indo-Western instrumental fusion performances by BMSCE Ninaad music society.',
      category: 'Cultural Events',
      department: 'General',
      startDate: '2026-04-02',
      startTime: '05:30 PM',
      venue: 'B.S. Narayan Auditorium',
      eventType: 'OPEN_INTERCOLLEGE',
      isPaid: false,
      registrationFee: 0,
      currentRegistrations: 180,
      maxRegistrations: 400,
      pointsReward: 20,
    },
    {
      _id: 'cult3',
      title: 'Paramvah Intercollegiate Choreography Night',
      tagline: 'The Rhythm of Expression',
      description: 'Western contemporary and street hip-hop dance competition featuring top collegiate crews from across Karnataka.',
      category: 'Cultural Events',
      department: 'General',
      startDate: '2026-04-11',
      startTime: '06:00 PM',
      venue: 'Open Air Theatre (OAT)',
      eventType: 'OPEN_INTERCOLLEGE',
      festivalName: 'BMSCE UTSAV',
      isPaid: true,
      registrationFee: 200,
      currentRegistrations: 310,
      maxRegistrations: 600,
      pointsReward: 25,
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
          <Music className="w-5 h-5 text-fuchsia-400" />
          <span className="text-xs font-extrabold uppercase tracking-wider text-fuchsia-400">
            Arts & Expression
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Cultural Events & Festivals
        </h1>
        <p className="text-xs sm:text-sm text-purple-300">
          From the legendary BMSCE UTSAV to classical performances and dance showcases.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {culturalEvents.map((c) => (
          <EventCard key={c._id} event={c} onRegisterClick={handleRegister} />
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

export default Cultural;
