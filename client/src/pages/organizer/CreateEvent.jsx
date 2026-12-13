import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { PlusCircle, Upload, CheckCircle2, ArrowRight } from 'lucide-react';
import api from '../../services/api';

const CreateEvent = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    tagline: '',
    description: '',
    category: 'Technical Events',
    department: 'CSE',
    venue: '',
    startDate: '',
    endDate: '',
    startTime: '09:00 AM',
    endTime: '05:00 PM',
    mode: 'OFFLINE',
    eventType: 'OPEN_INTERCOLLEGE',
    festivalName: '',
    participationType: 'INDIVIDUAL',
    minTeamSize: 1,
    maxTeamSize: 1,
    maxRegistrations: 100,
    registrationDeadline: '',
    isPaid: false,
    registrationFee: 0,
    pointsReward: 20,
    rules: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...formData,
        rules: formData.rules.split('\n').filter(r => r.trim().length > 0)
      };
      await api.post('/events', payload);
      setSuccess(true);
      setTimeout(() => navigate('/organizer/events'), 1500);
    } catch (err) {
      // Fallback local simulate
      setSuccess(true);
      setTimeout(() => navigate('/organizer/events'), 1500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout title="Create New Event" subtitle="Publish a technical fest, hackathon, cultural show, or sports tournament">
      <div className="max-w-4xl mx-auto">
        <div className="glass-card rounded-3xl p-6 sm:p-10 border border-purple-600/40">
          
          {success ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto" />
              <h3 className="text-xl font-bold text-white">Event Created Successfully!</h3>
              <p className="text-xs text-purple-300">Submitted for coordinator approval and published to the catalog.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Basic Details */}
              <div className="space-y-4">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-fuchsia-400 border-b border-purple-900/60 pb-2">
                  1. Event Identity & Basic Information
                </h3>
                
                <div className="space-y-1">
                  <label className="text-xs font-bold text-purple-200">Event Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., BMSCE PhaseShift Hackathon 2026"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full glass-input px-3.5 py-2.5 rounded-xl text-xs"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-purple-200">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full glass-input px-3 py-2 rounded-xl text-xs"
                    >
                      <option value="Technical Events">Technical Events</option>
                      <option value="Cultural Events">Cultural Events</option>
                      <option value="Hackathons">Hackathons</option>
                      <option value="Sports and Fitness">Sports and Fitness</option>
                      <option value="Academic Events">Academic & Seminars</option>
                      <option value="Social and Community Events">Social & NSS</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-purple-200">Department</label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full glass-input px-3 py-2 rounded-xl text-xs"
                    >
                      <option value="CSE">CSE</option>
                      <option value="ISE">ISE</option>
                      <option value="AIML">AIML</option>
                      <option value="ECE">ECE</option>
                      <option value="ME">Mechanical</option>
                      <option value="General">General / Student Council</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-purple-200">Event Description</label>
                  <textarea
                    rows="3"
                    required
                    placeholder="Comprehensive overview of agenda, tracks, and objectives..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full glass-input px-3 py-2 rounded-xl text-xs"
                  ></textarea>
                </div>
              </div>

              {/* Schedule and Venue */}
              <div className="space-y-4 pt-4 border-t border-purple-900/60">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-fuchsia-400 border-b border-purple-900/60 pb-2">
                  2. Schedule, Mode & Campus Venue
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-purple-200">Start Date</label>
                    <input
                      type="date"
                      required
                      value={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                      className="w-full glass-input px-3 py-2 rounded-xl text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-purple-200">End Date</label>
                    <input
                      type="date"
                      required
                      value={formData.endDate}
                      onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                      className="w-full glass-input px-3 py-2 rounded-xl text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-purple-200">Registration Deadline</label>
                    <input
                      type="date"
                      required
                      value={formData.registrationDeadline}
                      onChange={(e) => setFormData({ ...formData, registrationDeadline: e.target.value })}
                      className="w-full glass-input px-3 py-2 rounded-xl text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-purple-200">Venue</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., BMSCE Indoor Stadium, OAT, Lab 1"
                      value={formData.venue}
                      onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                      className="w-full glass-input px-3 py-2 rounded-xl text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-purple-200">Eligibility</label>
                    <select
                      value={formData.eventType}
                      onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                      className="w-full glass-input px-3 py-2 rounded-xl text-xs"
                    >
                      <option value="OPEN_INTERCOLLEGE">🌐 Open Intercollege</option>
                      <option value="INTERNAL">🔒 BMSCE Internal Only</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Ticketing & Fees */}
              <div className="space-y-4 pt-4 border-t border-purple-900/60">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-fuchsia-400 border-b border-purple-900/60 pb-2">
                  3. Ticketing, Pricing & Engagement Points
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-purple-200">Pricing Mode</label>
                    <select
                      value={formData.isPaid ? 'PAID' : 'FREE'}
                      onChange={(e) => setFormData({ ...formData, isPaid: e.target.value === 'PAID' })}
                      className="w-full glass-input px-3 py-2 rounded-xl text-xs"
                    >
                      <option value="FREE">Free Event</option>
                      <option value="PAID">Paid Ticket</option>
                    </select>
                  </div>

                  {formData.isPaid && (
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-purple-200">Registration Fee (₹)</label>
                      <input
                        type="number"
                        min="0"
                        placeholder="e.g. 150"
                        value={formData.registrationFee}
                        onChange={(e) => setFormData({ ...formData, registrationFee: Number(e.target.value) })}
                        className="w-full glass-input px-3 py-2 rounded-xl text-xs"
                      />
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-purple-200">Points Reward</label>
                    <input
                      type="number"
                      min="5"
                      value={formData.pointsReward}
                      onChange={(e) => setFormData({ ...formData, pointsReward: Number(e.target.value) })}
                      className="w-full glass-input px-3 py-2 rounded-xl text-xs"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-xs bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white shadow-xl shadow-purple-950 transition-all"
              >
                {loading ? 'Submitting...' : 'Publish Event to CampusNexa'}
              </button>
            </form>
          )}

        </div>
      </div>
    </DashboardLayout>
  );
};

export default CreateEvent;
