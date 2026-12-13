import mongoose from 'mongoose';

const pointsTransactionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  points: {
    type: Number,
    required: true,
  },
  action: {
    type: String,
    required: true, // e.g. 'ATTEND_WORKSHOP', 'PARTICIPATE_HACKATHON', 'WIN_COMPETITION'
  },
  description: {
    type: String,
    required: true,
  },
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
  },
  balanceAfter: {
    type: Number,
  },
  awardedAt: {
    type: Date,
    default: Date.now,
  }
});

export default mongoose.model('PointsTransaction', pointsTransactionSchema);
