import React from 'react';
import { ShieldCheck, Award, Users, BookOpen, Heart, MapPin } from 'lucide-react';

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Hero Section */}
      <div className="glass-card rounded-3xl p-8 sm:p-14 text-center max-w-4xl mx-auto space-y-5 border border-purple-600/30">
        <img src="/bmsce-logo.webp" alt="BMSCE Seal" className="w-20 h-20 object-contain mx-auto filter drop-shadow-xl" />
        <span className="text-xs font-extrabold uppercase tracking-widest text-fuchsia-400">
          About CampusNexa
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Connect. Create. Celebrate.
        </h1>
        <p className="text-xs sm:text-sm text-purple-200/90 leading-relaxed max-w-2xl mx-auto">
          CampusNexa is the centralized digital event management and campus engagement ecosystem designed specifically for <strong>BMS College of Engineering (BMSCE)</strong>, Bengaluru.
        </p>
      </div>

      {/* BMSCE Legacy Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-2xl p-6 space-y-3 border border-purple-800/40">
          <Award className="w-8 h-8 text-fuchsia-400" />
          <h3 className="text-base font-bold text-white">78+ Years of Excellence</h3>
          <p className="text-xs text-purple-200/80 leading-relaxed">
            Founded in 1946 by the great philanthropist Sri. B. M. Sreenivasaiah, BMSCE is India’s first private engineering college, affiliated to VTU Belagavi and accredited NAAC A++.
          </p>
        </div>
        <div className="glass-card rounded-2xl p-6 space-y-3 border border-purple-800/40">
          <Users className="w-8 h-8 text-blue-400" />
          <h3 className="text-base font-bold text-white">5,000+ Active Students</h3>
          <p className="text-xs text-purple-200/80 leading-relaxed">
            Uniting 13 engineering departments, 30+ student societies, and thousands of inter-college participants in a unified modern digital experience.
          </p>
        </div>
        <div className="glass-card rounded-2xl p-6 space-y-3 border border-purple-800/40">
          <ShieldCheck className="w-8 h-8 text-emerald-400" />
          <h3 className="text-base font-bold text-white">Cryptographic Attendance</h3>
          <p className="text-xs text-purple-200/80 leading-relaxed">
            Preventing ticket fraud with SHA-256 encrypted digital QR passes, real-time scanner verification, and instantly credited engagement points.
          </p>
        </div>
      </div>

      {/* Campus Location Card */}
      <div className="glass-card rounded-2xl p-8 space-y-4 border border-purple-800/40 text-center">
        <MapPin className="w-8 h-8 text-fuchsia-400 mx-auto" />
        <h3 className="text-lg font-bold text-white">Campus Location</h3>
        <p className="text-xs text-purple-200/80 max-w-md mx-auto">
          B.M.S. College of Engineering, P.O. Box No. 1908, Bull Temple Road, Basavanagudi, Bengaluru, Karnataka - 560019, India.
        </p>
      </div>
    </div>
  );
};

export default About;
