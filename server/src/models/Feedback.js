import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema({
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
  rating: {
    type: Number,
    min: 1,
    max: 5,
    required: true,
  },
  organizationRating: {
    type: Number,
    min: 1,
    max: 5,
    default: 5,
  },
  contentRating: {
    type: Number,
    min: 1,
    max: 5,
    default: 5,
  },
  comments: {
    type: String,
    trim: true,
  },
  suggestions: {
    type: String,
    trim: true,
  },
  pointsAwarded: {
    type: Boolean,
    default: true,
  },
  submittedAt: {
    type: Date,
    default: Date.now,
  }
});

feedbackSchema.index({ event: 1, user: 1 }, { unique: true });

export default mongoose.model('Feedback', feedbackSchema);
