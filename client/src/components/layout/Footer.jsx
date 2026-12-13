import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ExternalLink, ShieldCheck, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#090414] border-t border-purple-950 text-purple-300/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Col 1 & 2: College Identity & Logo */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src="/bmsce-logo.webp" 
                alt="BMSCE Official Seal" 
                className="w-12 h-12 object-contain filter drop-shadow-md"
              />
              <div>
                <h3 className="font-extrabold text-xl text-white tracking-tight">
                  CampusNexa
                </h3>
                <p className="text-xs font-semibold text-fuchsia-400">
                  Connect. Create. Celebrate.
                </p>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-purple-300/70 max-w-sm">
              The official centralized college event ecosystem for <strong>BMS College of Engineering (BMSCE)</strong>, Bengaluru. Empowering students, faculty, and inter-college participants with digital ticketing, QR verification, engagement points, and verified digital certificates.
            </p>

            <div className="pt-2 text-xs space-y-1.5 text-purple-300/90">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-fuchsia-400 flex-shrink-0" />
                <span>P.O. Box 1908, Bull Temple Road, Basavanagudi, Bengaluru - 560019</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-fuchsia-400 flex-shrink-0" />
                <span>+91 80 2662 2130 / 35</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-fuchsia-400 flex-shrink-0" />
                <span>events@bmsce.ac.in | info@bmsce.ac.in</span>
              </div>
            </div>
          </div>

          {/* Col 3: Event Tracks */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Event Hubs</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/festivals" className="hover:text-fuchsia-400 transition-colors">BMSCE UTSAV</Link></li>
              <li><Link to="/festivals" className="hover:text-fuchsia-400 transition-colors">PhaseShift Tech Fest</Link></li>
              <li><Link to="/hackathons" className="hover:text-fuchsia-400 transition-colors">HackBMSCE & Competitions</Link></li>
              <li><Link to="/sports" className="hover:text-fuchsia-400 transition-colors">Kreeda Sports Olympiad</Link></li>
              <li><Link to="/workshops" className="hover:text-fuchsia-400 transition-colors">Workshops & Masterclasses</Link></li>
              <li><Link to="/open-events" className="hover:text-fuchsia-400 transition-colors">Open Intercollege Events</Link></li>
            </ul>
          </div>

          {/* Col 4: Platform & Verification */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Platform Services</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/verify-certificate" className="hover:text-fuchsia-400 transition-colors flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Verify Certificate</span>
              </Link></li>
              <li><Link to="/student/dashboard" className="hover:text-fuchsia-400 transition-colors">Student Points Portal</Link></li>
              <li><Link to="/student/tickets" className="hover:text-fuchsia-400 transition-colors">QR Digital Tickets</Link></li>
              <li><Link to="/clubs" className="hover:text-fuchsia-400 transition-colors">Clubs & Societies</Link></li>
              <li><Link to="/organizer/scanner" className="hover:text-fuchsia-400 transition-colors">QR Attendance Scanner</Link></li>
            </ul>
          </div>

          {/* Col 5: Institutional Legacy */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">BMSCE Legacy</h4>
            <div className="p-3.5 rounded-xl bg-purple-950/40 border border-purple-800/40 text-xs space-y-2">
              <p className="text-purple-200/90 font-medium">
                Autonomous Institute affiliated to VTU, Belagavi. Approved by AICTE & Accredited by NAAC with A++ Grade.
              </p>
              <div className="flex items-center gap-2 pt-1 text-[11px] text-fuchsia-400 font-bold">
                <span>ESTD 1946</span>
                <span>•</span>
                <span>78+ Years of Excellence</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-purple-950 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-purple-400/60">
          <p>© {new Date().getFullYear()} BMS College of Engineering. All rights reserved. CampusNexa™</p>
          <div className="flex items-center gap-4">
            <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Helpdesk</Link>
            <span className="flex items-center gap-1 text-purple-300">
              Built with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> for BMSCE
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
