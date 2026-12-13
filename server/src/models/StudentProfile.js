import mongoose from 'mongoose';

const studentProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  usn: {
    type: String,
    uppercase: true,
    trim: true,
    sparse: true, // Unique if set (for BMSCE students: e.g., 1BM22CS001)
  },
  collegeName: {
    type: String,
    default: 'BMS College of Engineering',
  },
  department: {
    type: String,
    required: true,
  },
  semester: {
    type: Number,
    min: 1,
    max: 8,
    default: 5,
  },
  academicYear: {
    type: String,
    default: '2025-2026',
  },
  totalPoints: {
    type: Number,
    default: 0,
  },
  badges: [{
    id: String,
    name: String,
    icon: String,
    unlockedAt: { type: Date, default: Date.now }
  }],
  bio: {
    type: String,
    default: '',
  },
  skills: [String],
  interests: [String],
  streak: {
    type: Number,
    default: 1,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  }
});

export default mongoose.model('StudentProfile', studentProfileSchema);
