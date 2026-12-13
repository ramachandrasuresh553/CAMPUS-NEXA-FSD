import mongoose from 'mongoose';

const clubSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  category: {
    type: String,
    enum: ['Technical', 'Cultural', 'Social', 'Sports', 'Literary', 'Entrepreneurship'],
    default: 'Technical',
  },
  description: {
    type: String,
    required: true,
  },
  logo: {
    type: String,
    default: '',
  },
  banner: {
    type: String,
    default: '',
  },
  leadCoordinator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  leadCoordinatorName: {
    type: String,
    default: '',
  },
  facultyAdvisor: {
    type: String,
    default: '',
  },
  membersCount: {
    type: Number,
    default: 0,
  },
  eventsCount: {
    type: Number,
    default: 0,
  },
  socialLinks: {
    instagram: String,
    linkedin: String,
    github: String,
    website: String,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

export default mongoose.model('Club', clubSchema);
