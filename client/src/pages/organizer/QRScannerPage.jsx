import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import QRScannerModal from '../../components/common/QRScannerModal';
import { UserAvatar } from '../../components/avatars';
import { ScanLine, CheckCircle2, ShieldCheck, RefreshCw } from 'lucide-react';
import { useState } from 'react';

const QRScannerPage = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [scanHistory, setScanHistory] = useState([
    { id: 1, name: 'Ramachandra Naik', usn: '1BM24CS026', gender: 'MALE', avatarId: 'male-1', time: '10:14 AM', event: 'PhaseShift 2026', pts: '+30 pts' },
    { id: 2, name: 'Rakshita', usn: '1BM23CS078', gender: 'FEMALE', avatarId: 'female-1', time: '10:18 AM', event: 'PhaseShift 2026', pts: '+30 pts' },
    { id: 3, name: 'Sinchana N R', usn: '1BM23IS045', gender: 'FEMALE', avatarId: 'female-2', time: '10:22 AM', event: 'PhaseShift 2026', pts: '+30 pts' },
    { id: 4, name: 'Ekatha', usn: '1BM24AI012', gender: 'FEMALE', avatarId: 'female-3', time: '10:25 AM', event: 'PhaseShift 2026', pts: '+30 pts' },
  ]);

  const handleScanSuccess = (res) => {
    setScanHistory(prev => [
      {
        id: Date.now(),
        name: res.participant?.name || 'Verified Student',
        usn: '1BM22CS089',
        gender: res.participant?.gender || 'MALE',
        avatarId: res.participant?.avatarId || 'male-1',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        event: 'PhaseShift 2026',
        pts: `+${res.pointsAwarded || 20} pts`
      },
      ...prev
    ]);
  };

  return (
    <DashboardLayout title="QR Code Attendance Gate" subtitle="High-speed check-in terminal with instant cryptographic verification">
      <div className="space-y-8">
        
        {/* Scanner Launcher Banner */}
        <div className="glass-card rounded-3xl p-8 border border-purple-600/40 bg-gradient-to-r from-purple-950/60 to-black text-center space-y-4">
          <ScanLine className="w-16 h-16 text-fuchsia-400 mx-auto" />
          <h2 className="text-2xl font-extrabold text-white">Event Entrance Scanner Ready</h2>
          <p className="text-xs text-purple-300 max-w-md mx-auto">
            Scan attendee digital tickets to instantly verify registration, prevent duplicate admissions, and credit engagement points.
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 py-3.5 px-8 rounded-full font-extrabold text-xs bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white shadow-xl shadow-purple-950 transform hover:scale-105 transition-all"
          >
            <ScanLine className="w-4 h-4" />
            <span>Launch Live QR Scanner</span>
          </button>
        </div>

        {/* Live Check-In Feed */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Real-time Gate Check-in Stream</span>
          </h3>

          <div className="glass-card rounded-2xl overflow-hidden border border-purple-800/40 divide-y divide-purple-950/60 text-xs">
            {scanHistory.map((item) => (
              <div key={item.id} className="p-4 flex items-center justify-between hover:bg-purple-950/30">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <UserAvatar avatarId={item.avatarId} gender={item.gender} size="sm" name={item.name} />
                  <div>
                    <p className="font-bold text-white">{item.name}</p>
                    <p className="text-[11px] text-purple-400">{item.usn} • {item.event}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-extrabold text-emerald-400">{item.pts}</span>
                  <p className="text-[10px] text-purple-400">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <QRScannerModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onScanSuccess={handleScanSuccess}
      />
    </DashboardLayout>
  );
};

export default QRScannerPage;
