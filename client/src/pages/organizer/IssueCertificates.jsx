import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Award, CheckCircle2, Users, Send } from 'lucide-react';
import confetti from 'canvas-confetti';

const IssueCertificates = () => {
  const [selectedEvent, setSelectedEvent] = useState('ev1');
  const [certType, setCertType] = useState('PARTICIPATION');
  const [issued, setIssued] = useState(false);

  const handleIssue = (e) => {
    e.preventDefault();
    setIssued(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <DashboardLayout title="Certificate Dispatch Studio" subtitle="Batch generate and sign tamper-proof digital certificates for verified attendees">
      <div className="max-w-2xl mx-auto space-y-6">
        
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-purple-600/40">
          {issued ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
              <h3 className="text-xl font-bold text-white">Certificates Dispatched!</h3>
              <p className="text-xs text-purple-300">
                142 official certificates have been generated, assigned unique verification IDs, and published directly to students' dashboards.
              </p>
              <button onClick={() => setIssued(false)} className="text-xs text-fuchsia-400 underline font-semibold">
                Issue another batch
              </button>
            </div>
          ) : (
            <form onSubmit={handleIssue} className="space-y-5">
              <div className="space-y-1">
                <label className="text-xs font-bold text-purple-200">Select Event</label>
                <select
                  value={selectedEvent}
                  onChange={(e) => setSelectedEvent(e.target.value)}
                  className="w-full glass-input px-3 py-2.5 rounded-xl text-xs"
                >
                  <option value="ev1">BMSCE PhaseShift 2026: National Tech Fest (142 Verified Attendees)</option>
                  <option value="ev2">HackBMSCE: 36-Hour National AI Hackathon (48 Verified Attendees)</option>
                  <option value="ev3">BMSCE UTSAV 2026: Cultural Fiesta</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-purple-200">Certificate Credential Type</label>
                <select
                  value={certType}
                  onChange={(e) => setCertType(e.target.value)}
                  className="w-full glass-input px-3 py-2.5 rounded-xl text-xs"
                >
                  <option value="PARTICIPATION">Certificate of Participation</option>
                  <option value="WINNER">Winner (First Place)</option>
                  <option value="RUNNER_UP">Runner-Up (Second Place)</option>
                  <option value="VOLUNTEER">Student Volunteer Certificate</option>
                  <option value="ORGANIZER">Event Organizing Committee Certificate</option>
                </select>
              </div>

              <div className="p-4 rounded-xl bg-purple-950/50 border border-purple-800/40 text-xs text-purple-300 space-y-1">
                <p className="font-bold text-white">Signatories Attached:</p>
                <p>1. Dr. Principal (Principal, BMSCE)</p>
                <p>2. Dr. B. Ravishankar (Faculty Convener)</p>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-bold text-xs bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white shadow-lg"
              >
                <Award className="w-4 h-4" />
                <span>Issue & Sign 142 Certificates</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default IssueCertificates;
