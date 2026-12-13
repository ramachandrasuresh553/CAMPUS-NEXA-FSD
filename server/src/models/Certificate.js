import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema({
  certificateId: {
    type: String,
    required: true,
    unique: true, // e.g., BMSCE-CERT-2026-X892
  },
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
  type: {
    type: String,
    enum: ['PARTICIPATION', 'WINNER', 'RUNNER_UP', 'VOLUNTEER', 'ORGANIZER', 'SPECIAL_MENTION'],
    default: 'PARTICIPATION',
  },
  recipientName: {
    type: String,
    required: true,
  },
  collegeName: {
    type: String,
    default: 'BMS College of Engineering',
  },
  eventName: {
    type: String,
    required: true,
  },
  issuedDate: {
    type: Date,
    default: Date.now,
  },
  signatories: [{
    name: String,
    designation: String,
    signatureUrl: String
  }],
  status: {
    type: String,
    enum: ['VALID', 'REVOKED'],
    default: 'VALID',
  },
  pdfUrl: {
    type: String,
    default: '',
  },
  verificationUrl: {
    type: String,
  },
  qrCodeUrl: {
    type: String,
  }
});

export default mongoose.model('Certificate', certificateSchema);
