import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { Ticket as TicketIcon, QrCode, Calendar, MapPin, Download } from 'lucide-react';
import TicketModal from '../../components/common/TicketModal';

const MyTickets = () => {
  const { user } = useAuth();
  const [activeModalTicket, setActiveModalTicket] = useState(null);

  const tickets = [
    {
      ticketId: 'TKT-PS2026-A1',
      event: {
        title: 'BMSCE PhaseShift 2026: National Tech Fest',
        startDate: '2026-03-25',
        startTime: '09:00 AM',
        venue: 'BMSCE Indoor Stadium & Main Quadrangle',
        category: 'Technical Events',
      },
      user: user || { name: 'Ananya Rao' },
      status: 'ACTIVE',
      qrCodeDataUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="%23fff"/><text x="20" y="110" font-family="sans-serif" font-size="14" fill="%23000">CampusNexa Verified QR</text></svg>'
    },
    {
      ticketId: 'TKT-UTSAV-089',
      event: {
        title: 'BMSCE UTSAV 2026: The Mega Cultural Fiesta',
        startDate: '2026-04-10',
        startTime: '10:00 AM',
        venue: 'Open Air Theatre (OAT)',
        category: 'Cultural Events',
      },
      user: user || { name: 'Ananya Rao' },
      status: 'ACTIVE',
      qrCodeDataUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="%23fff"/><text x="20" y="110" font-family="sans-serif" font-size="14" fill="%23000">CampusNexa Verified QR</text></svg>'
    }
  ];

  return (
    <DashboardLayout title="My Digital Tickets" subtitle="Access high-resolution cryptographic QR passes for entrance check-in">
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tickets.map((t) => (
            <div key={t.ticketId} className="glass-card rounded-2xl p-6 border border-purple-800/40 space-y-4">
              <div className="flex items-center justify-between border-b border-purple-900/60 pb-3">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-purple-900 text-purple-300">
                  {t.ticketId}
                </span>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-500">
                  {t.status}
                </span>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase text-purple-400">{t.event.category}</span>
                <h3 className="text-base font-bold text-white mt-0.5">{t.event.title}</h3>
                <div className="mt-2 space-y-1 text-xs text-purple-200">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-fuchsia-400" />
                    <span>{t.event.startDate} • {t.event.startTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-fuchsia-400" />
                    <span>{t.event.venue}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveModalTicket(t)}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-bold text-xs bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-lg"
              >
                <QrCode className="w-4 h-4" />
                <span>Open QR Pass / Download PDF</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {activeModalTicket && (
        <TicketModal ticket={activeModalTicket} onClose={() => setActiveModalTicket(null)} />
      )}
    </DashboardLayout>
  );
};

export default MyTickets;
