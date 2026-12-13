import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide event title'],
    trim: true,
  },
  tagline: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    required: [true, 'Please provide event description'],
  },
  category: {
    type: String,
    required: [true, 'Please select event category'],
  },
  department: {
    type: String,
    required: [true, 'Please specify organizing department'],
  },
  organizer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  organizerName: {
    type: String,
    default: '',
  },
  clubName: {
    type: String,
    default: '',
  },
  poster: {
    type: String,
    default: '',
  },
  banner: {
    type: String,
    default: '',
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    required: true,
  },
  startTime: {
    type: String,
    required: true,
  },
  endTime: {
    type: String,
    required: true,
  },
  venue: {
    type: String,
    required: true,
  },
  mode: {
    type: String,
    enum: ['OFFLINE', 'ONLINE', 'HYBRID'],
    default: 'OFFLINE',
  },
  onlineLink: {
    type: String,
    default: '',
  },
  eventType: {
    type: String,
    enum: ['INTERNAL', 'OPEN_INTERCOLLEGE'],
    default: 'OPEN_INTERCOLLEGE',
  },
  festivalName: {
    type: String, // e.g., "BMSCE UTSAV", "PhaseShift 2026", "Kreeda"
    default: '',
  },
  
  // Registration Configuration
  participationType: {
    type: String,
    enum: ['INDIVIDUAL', 'TEAM', 'BOTH'],
    default: 'INDIVIDUAL',
  },
  minTeamSize: {
    type: Number,
    default: 1,
  },
  maxTeamSize: {
    type: Number,
    default: 1,
  },
  maxRegistrations: {
    type: Number,
    default: 100,
  },
  currentRegistrations: {
    type: Number,
    default: 0,
  },
  registrationStartDate: {
    type: Date,
    default: Date.now,
  },
  registrationDeadline: {
    type: Date,
    required: true,
  },
  allowWaitlist: {
    type: Boolean,
    default: true,
  },
  eligibility: {
    type: String,
    default: 'Open to all students',
  },

  // Pricing
  isPaid: {
    type: Boolean,
    default: false,
  },
  feeType: {
    type: String,
    enum: ['FREE', 'PER_PERSON', 'PER_TEAM'],
    default: 'FREE',
  },
  registrationFee: {
    type: Number,
    default: 0,
  },
  earlyBirdFee: {
    type: Number,
    default: 0,
  },
  earlyBirdDeadline: {
    type: Date,
  },

  // Gamification & Certificate
  pointsReward: {
    type: Number,
    default: 20,
  },
  hasCertificate: {
    type: Boolean,
    default: true,
  },
  prizes: [{
    position: String,
    reward: String,
    amount: Number
  }],

  // Approval Workflow
  approvalStatus: {
    type: String,
    enum: ['DRAFT', 'PENDING_APPROVAL', 'APPROVED', 'REJECTED'],
    default: 'PENDING_APPROVAL',
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  approvalDate: {
    type: Date,
  },
  rejectionReason: {
    type: String,
    default: '',
  },

  // Lifecycle
  status: {
    type: String,
    enum: ['UPCOMING', 'ONGOING', 'COMPLETED', 'CANCELLED'],
    default: 'UPCOMING',
  },
  rules: [String],
  contactDetails: {
    email: String,
    phone: String,
    coordinator: String,
  },
  featured: {
    type: Boolean,
    default: false,
  },
  viewsCount: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

// Index for search
eventSchema.index({ title: 'text', description: 'text', category: 'text', department: 'text' });

export default mongoose.model('Event', eventSchema);
