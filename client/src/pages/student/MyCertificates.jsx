import React, { useRef } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { Award, Download, ShieldCheck, Calendar, ExternalLink } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const MyCertificates = () => {
  const { user } = useAuth();
  const certRef = useRef(null);

  const certificates = [
    {
      certificateId: 'BMSCE-CERT-2025-X892',
      eventName: 'PhaseShift CodeSprint Championship',
      recipientName: user?.name || 'Ramachandra Naik',
      collegeName: 'BMS College of Engineering',
      type: 'WINNER (First Place)',
      issuedDate: '2026-03-27',
      signatories: [
        { name: 'Dr. Principal', designation: 'Principal, BMSCE' },
        { name: 'Dr. B. Ravishankar', designation: 'Convener, Technical Events' }
      ]
    }
  ];

  const handleDownloadPDF = async () => {
    if (!certRef.current) return;
    try {
      const canvas = await html2canvas(certRef.current, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('l', 'mm', 'a4');
      const imgWidth = 280;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 10, 15, imgWidth, imgHeight);
      pdf.save(`BMSCE_Certificate_${certificates[0].certificateId}.pdf`);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <DashboardLayout title="My Verified Certificates" subtitle="Cryptographically issued participation and winner credentials">
      <div className="space-y-8">
        
        {certificates.map((cert) => (
          <div key={cert.certificateId} className="space-y-4">
            
            {/* Visual Certificate Box */}
            <div
              ref={certRef}
              className="bg-gradient-to-br from-[#1c0c38] via-[#120626] to-[#0a0318] border-4 border-amber-500/60 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden text-center space-y-6"
            >
              {/* Corner Watermark Accents */}
              <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-amber-400/40 pointer-events-none" />
              <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-amber-400/40 pointer-events-none" />
              <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-amber-400/40 pointer-events-none" />
              <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-amber-400/40 pointer-events-none" />

              {/* Logo & Header */}
              <div className="space-y-2">
                <img src="/bmsce-logo.webp" alt="BMSCE" className="w-16 h-16 object-contain mx-auto filter drop-shadow-md" />
                <h2 className="text-xs sm:text-sm uppercase font-extrabold tracking-widest text-white">
                  B.M.S. College of Engineering, Bengaluru
                </h2>
                <p className="text-[10px] text-fuchsia-400 font-bold uppercase tracking-wider">
                  Autonomous Institute Affiliated to VTU • NAAC A++ Grade
                </p>
              </div>

              {/* Certificate Body */}
              <div className="py-4 border-y border-purple-900/60 max-w-xl mx-auto space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  Certificate of Achievement & Excellence
                </span>
                <p className="text-2xl sm:text-3xl font-black text-white">
                  {cert.recipientName}
                </p>
                <p className="text-xs text-purple-200/90 leading-relaxed">
                  has demonstrated exceptional merit securing <strong>{cert.type}</strong> in the event <strong>{cert.eventName}</strong> organized under the auspices of CampusNexa.
                </p>
              </div>

              {/* Signatures & Verification ID */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 items-end max-w-xl mx-auto text-xs pt-4">
                <div>
                  <div className="h-0.5 bg-purple-500/40 w-24 mx-auto mb-1"></div>
                  <p className="font-bold text-white">Dr. Principal</p>
                  <p className="text-[10px] text-purple-400">Principal, BMSCE</p>
                </div>
                <div>
                  <span className="text-[10px] font-mono text-purple-400 block font-bold">VERIFICATION ID</span>
                  <p className="font-mono text-xs font-bold text-amber-400">{cert.certificateId}</p>
                </div>
                <div>
                  <div className="h-0.5 bg-purple-500/40 w-24 mx-auto mb-1"></div>
                  <p className="font-bold text-white">Dr. B. Ravishankar</p>
                  <p className="text-[10px] text-purple-400">Event Convener</p>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex gap-4 justify-end">
              <button
                onClick={handleDownloadPDF}
                className="flex items-center gap-2 py-2.5 px-5 rounded-xl font-bold text-xs bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white shadow-lg transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download Official Certificate (PDF)</span>
              </button>
            </div>
          </div>
        ))}

      </div>
    </DashboardLayout>
  );
};

export default MyCertificates;
