import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Code, Trophy, Sparkles, Calendar, MapPin, ArrowRight, IndianRupee } from 'lucide-react';
import EventCard from '../../components/common/EventCard';
import PaymentModal from '../../components/common/PaymentModal';
import TicketModal from '../../components/common/TicketModal';
import { useAuth } from '../../context/AuthContext';

const Hackathons = () => {
  const { user } = useAuth();
  const [activePaymentEvent, setActivePaymentEvent] = useState(null);
  const [issuedTicket, setIssuedTicket] = useState(null);

  const hackathons = [
    {
      _id: 'hack1',
      title: 'HackBMSCE: 36-Hour National AI Hackathon',
      tagline: 'Code. Iterate. Disrupt.',
      description: 'A 36-hour non-stop hackathon challenging developers to solve real-world problems in Healthcare, FinTech, Sustainability, and Agentic AI. Mentorship from Google, Microsoft, and Bangalore tech leaders.',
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
      _id: 'hack2',
      title: 'PhaseShift CodeSprint Algorithmic Championship',
      tagline: 'Speed, Accuracy & Optimization',
      description: 'Fast-paced competitive programming contest on Data Structures, Dynamic Programming, and Graph Algorithms with instant leaderboard rankings.',
      category: 'Technical Events',
      department: 'CSE',
      startDate: '2026-03-26',
      startTime: '02:00 PM',
      venue: 'BMSCE Computing Center - Labs 1 & 2',
      eventType: 'OPEN_INTERCOLLEGE',
      isPaid: false,
      registrationFee: 0,
      currentRegistrations: 120,
      maxRegistrations: 200,
      pointsReward: 30,
    },
    {
      _id: 'hack3',
      title: 'Web3 & Decentralized Finance Buildathon',
      tagline: 'Building the Future of Distributed Systems',
      description: 'Build smart contracts, zero-knowledge proofs, and decentralized applications on Ethereum and Polygon with industry grant funding.',
      category: 'Hackathons',
      department: 'CSE',
      startDate: '2026-04-20',
      startTime: '09:00 AM',
      venue: 'Platinum Block Seminar Hall',
      eventType: 'OPEN_INTERCOLLEGE',
      isPaid: true,
      registrationFee: 250,
      currentRegistrations: 34,
      maxRegistrations: 80,
      pointsReward: 35,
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
          <Code className="w-5 h-5 text-blue-400" />
          <span className="text-xs font-extrabold uppercase tracking-wider text-blue-400">
            Technical Arena
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Hackathons & Coding Competitions
        </h1>
        <p className="text-xs sm:text-sm text-purple-300">
          Put your algorithmic skills and engineering prowess to the test. Form teams, build solutions, and win cash prizes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hackathons.map((h) => (
          <EventCard key={h._id} event={h} onRegisterClick={handleRegister} />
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

export default Hackathons;
