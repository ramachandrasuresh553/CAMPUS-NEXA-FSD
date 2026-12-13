import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-extrabold uppercase tracking-widest text-fuchsia-400">
          Support & Helpdesk
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Contact CampusNexa Team
        </h1>
        <p className="text-xs sm:text-sm text-purple-300">
          Have queries regarding event registration, college fest sponsorships, or technical assistance? We're here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
        
        {/* Info Column */}
        <div className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-8 space-y-6">
          <h3 className="text-base font-bold text-white">BMSCE Event Directorate</h3>
          
          <div className="space-y-4 text-xs text-purple-200">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-fuchsia-400 mt-1 flex-shrink-0" />
              <div>
                <strong className="text-white">Campus Address:</strong>
                <p className="text-purple-300 mt-0.5">Bull Temple Road, Basavanagudi, Bengaluru, Karnataka - 560019</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-fuchsia-400 mt-1 flex-shrink-0" />
              <div>
                <strong className="text-white">Phone Support:</strong>
                <p className="text-purple-300 mt-0.5">+91 80 2662 2130 / 35</p>
                <p className="text-purple-300">+91 98450 12345 (Event Conveners)</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-fuchsia-400 mt-1 flex-shrink-0" />
              <div>
                <strong className="text-white">Official Emails:</strong>
                <p className="text-purple-300 mt-0.5">events@bmsce.ac.in</p>
                <p className="text-purple-300">support.campusnexa@bmsce.ac.in</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8">
          {submitted ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-base font-bold text-white">Message Dispatched!</h3>
              <p className="text-xs text-purple-300">Our student event coordinators will respond to your registered email shortly.</p>
              <button onClick={() => setSubmitted(false)} className="text-xs text-fuchsia-400 underline font-semibold">Send another query</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-purple-300">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full glass-input px-3 py-2 rounded-xl text-xs"
                    placeholder="e.g. Rahul Sharma"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-purple-300">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full glass-input px-3 py-2 rounded-xl text-xs"
                    placeholder="student@bmsce.ac.in"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-purple-300">Subject / Query Type</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full glass-input px-3 py-2 rounded-xl text-xs"
                  placeholder="Ticket enquiry, Event submission, etc."
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-purple-300">Your Message</label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full glass-input px-3 py-2 rounded-xl text-xs"
                  placeholder="Write details of your question here..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-lg shadow-purple-950 hover:opacity-90 transition-opacity"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
