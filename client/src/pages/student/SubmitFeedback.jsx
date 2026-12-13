import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Star, Send, CheckCircle2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const SubmitFeedback = () => {
  const [rating, setRating] = useState(5);
  const [orgRating, setOrgRating] = useState(5);
  const [contentRating, setContentRating] = useState(5);
  const [comments, setComments] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  return (
    <DashboardLayout title="Event Feedback & Review" subtitle="Submit your review to earn +5 Campus Engagement Points">
      <div className="max-w-2xl mx-auto space-y-6">
        
        <div className="p-4 rounded-2xl bg-fuchsia-950/50 border border-fuchsia-600/40 text-xs text-fuchsia-200 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-fuchsia-400" />
            <span>Earn <strong>+5 Engagement Points</strong> automatically for verified feedback.</span>
          </span>
          <span className="font-extrabold text-sm text-fuchsia-400">+5 pts</span>
        </div>

        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-purple-600/40">
          {submitted ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
              <h3 className="text-xl font-bold text-white">Feedback Recorded!</h3>
              <p className="text-xs text-purple-300">Thank you for helping us improve BMSCE events. +5 points have been added to your ledger.</p>
              <button onClick={() => setSubmitted(false)} className="text-xs text-fuchsia-400 underline font-semibold">Submit feedback for another event</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1">
                <label className="text-xs font-bold text-purple-200">Select Attended Event</label>
                <select className="w-full glass-input px-3 py-2.5 rounded-xl text-xs">
                  <option>BMSCE PhaseShift 2026: National Tech Fest</option>
                  <option>Generative AI & LLM Systems Hands-on Masterclass</option>
                  <option>BMSCE Annual Blood Donation Camp</option>
                </select>
              </div>

              {/* Star Rating Inputs */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-purple-200">Overall Event Rating:</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="text-amber-400 focus:outline-none"
                      >
                        <Star className={`w-5 h-5 ${rating >= star ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-purple-200">Organization & Logistics:</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setOrgRating(star)}
                        className="text-amber-400 focus:outline-none"
                      >
                        <Star className={`w-5 h-5 ${orgRating >= star ? 'fill-amber-400 text-amber-400' : 'text-slate-600'}`} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-1 pt-2">
                <label className="text-xs font-bold text-purple-200">Comments & Suggestions</label>
                <textarea
                  rows="4"
                  required
                  placeholder="Share what went well or what could be improved for next year..."
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  className="w-full glass-input px-3 py-2 rounded-xl text-xs"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white shadow-lg shadow-purple-950 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Review & Claim 5 Points</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SubmitFeedback;
