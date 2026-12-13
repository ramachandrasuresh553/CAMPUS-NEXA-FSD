import mongoose from 'mongoose';

const teamSchema = new mongoose.Schema({
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true,
  },
  name: {
    type: String,
    required: [true, 'Please provide team name'],
    trim: true,
  },
  code: {
    type: String,
    required: true,
    uppercase: true,
  },
  leader: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  members: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    role: {
      type: String,
      default: 'MEMBER', // 'LEADER' or 'MEMBER'
    },
    joinedAt: {
      type: Date,
      default: Date.now,
    }
  }],
  status: {
    type: String,
    enum: ['OPEN', 'FULL', 'CONFIRMED', 'DISBANDED'],
    default: 'OPEN',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

teamSchema.index({ event: 1, code: 1 }, { unique: true });

export default mongoose.model('Team', teamSchema);
