import React, { useRef } from 'react';
import { X, Download, ShieldCheck, Calendar, MapPin, QrCode as QrIcon } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { UserAvatar } from '../avatars';

const TicketModal = ({ ticket, onClose }) => {
  const ticketRef = useRef(null);

  if (!ticket) return null;

  const event = ticket.event || {};
  const user = ticket.user || {};

  const handleDownloadPDF = async () => {
    if (!ticketRef.current) return;
    try {
      const canvas = await html2canvas(ticketRef.current, {
        scale: 2,
        backgroundColor: '#0c0721',
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 190;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 10, 20, imgWidth, imgHeight);
      pdf.save(`CampusNexa_Ticket_${ticket.ticketId}.pdf`);
    } catch (err) {
      console.error('PDF export failed:', err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="relative max-w-lg w-full bg-[#110729] border border-purple-600/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-purple-400 hover:text-white rounded-full bg-white/5 hover:bg-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Printable Ticket Area */}
        <div ref={ticketRef} className="bg-gradient-to-b from-[#180938] to-[#0c051d] border-2 border-dashed border-purple-500/40 rounded-2xl p-6 relative overflow-hidden text-center space-y-5">
          
          {/* Top Bar with BMSCE Logo */}
          <div className="flex items-center justify-between border-b border-purple-900/60 pb-4">
            <div className="flex items-center gap-2.5">
              <img src="/bmsce-logo.webp" alt="BMSCE" className="w-10 h-10 object-contain" />
              <div className="text-left">
                <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">
                  BMS College of Engineering
                </h4>
                <p className="text-[10px] text-fuchsia-400 font-semibold">CampusNexa Verified Pass</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-purple-900/60 text-purple-300 border border-purple-700/40">
                {ticket.ticketId || 'TKT-2026-X1'}
              </span>
            </div>
          </div>

          {/* Event Title */}
          <div>
            <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-fuchsia-950 text-fuchsia-300 border border-fuchsia-800/40">
              {event.category || 'College Event'}
            </span>
            <h2 className="text-xl font-extrabold text-white mt-2">
              {event.title || 'Event Pass'}
            </h2>
            <p className="text-xs text-purple-300/80 mt-1">
              Venue: {event.venue || 'BMSCE Campus'}
            </p>
          </div>

          {/* High-Resolution QR Code */}
          <div className="py-2 flex flex-col items-center justify-center">
            <div className="p-3 bg-white rounded-2xl shadow-xl shadow-purple-950 border-4 border-purple-400">
              {ticket.qrCodeDataUrl ? (
                <img src={ticket.qrCodeDataUrl} alt="QR Pass" className="w-48 h-48 object-contain" />
              ) : (
                <div className="w-48 h-48 bg-slate-900 flex items-center justify-center text-purple-300 text-xs">
                  <QrIcon className="w-16 h-16 text-purple-400" />
                </div>
              )}
            </div>
            <p className="text-[10px] text-purple-400 mt-2 font-mono">
              Scan at entrance for instantaneous attendance
            </p>
          </div>

          {/* Participant Details */}
          <div className="grid grid-cols-2 gap-3 text-left bg-purple-950/40 p-3 rounded-xl border border-purple-900/40 text-xs items-center">
            <div className="flex items-center gap-2.5 min-w-0">
              <UserAvatar
                avatarId={user.avatarId}
                gender={user.gender}
                size="sm"
                name={user.name}
              />
              <div className="min-w-0">
                <p className="text-[10px] uppercase text-purple-400 font-bold">Attendee</p>
                <p className="font-semibold text-white truncate">{user.name || 'Participant'}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase text-purple-400 font-bold">Status</p>
              <span className="inline-flex items-center gap-1 font-bold text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{ticket.status || 'ACTIVE'}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex gap-3">
          <button
            onClick={handleDownloadPDF}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white shadow-lg shadow-purple-950 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download Ticket Pass (PDF)</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TicketModal;
