import mongoose from 'mongoose';

const registrationSchema = new mongoose.Schema({
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  registrationNumber: {
    type: String,
    required: true,
    unique: true,
  },
  registrationType: {
    type: String,
    enum: ['INDIVIDUAL', 'TEAM'],
    default: 'INDIVIDUAL',
  },
  team: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Team',
  },
  isTeamLeader: {
    type: Boolean,
    default: false,
  },
  status: {
    type: String,
    enum: ['CONFIRMED', 'PENDING_PAYMENT', 'WAITLISTED', 'CANCELLED'],
    default: 'CONFIRMED',
  },
  paymentStatus: {
    type: String,
    enum: ['NOT_REQUIRED', 'PENDING', 'PAID', 'FAILED', 'REFUNDED'],
    default: 'NOT_REQUIRED',
  },
  amountPaid: {
    type: Number,
    default: 0,
  },
  registeredAt: {
    type: Date,
    default: Date.now,
  },
  customAnswers: [{
    question: String,
    answer: String
  }]
});

// Ensure a user cannot register for the same event more than once
registrationSchema.index({ event: 1, user: 1 }, { unique: true });

export default mongoose.model('Registration', registrationSchema);
