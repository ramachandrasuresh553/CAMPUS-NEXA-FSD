import mongoose from 'mongoose';

const ticketSchema = new mongoose.Schema({
  ticketId: {
    type: String,
    required: true,
    unique: true,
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
  registration: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Registration',
    required: true,
  },
  qrToken: {
    type: String, // Secure cryptographic token encoded in QR code
    required: true,
    unique: true,
  },
  qrCodeDataUrl: {
    type: String, // Data URL of the generated QR code image
    required: true,
  },
  status: {
    type: String,
    enum: ['ACTIVE', 'CHECKED_IN', 'CANCELLED', 'EXPIRED'],
    default: 'ACTIVE',
  },
  checkedInAt: {
    type: Date,
  },
  checkedInBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  seatNumber: {
    type: String,
    default: '',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

export default mongoose.model('Ticket', ticketSchema);
