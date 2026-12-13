import mongoose from 'mongoose';

const announcementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  priority: {
    type: String,
    enum: ['LOW', 'NORMAL', 'HIGH', 'URGENT'],
    default: 'NORMAL',
  },
  targetAudience: {
    type: String,
    enum: ['ALL', 'BMSCE_STUDENTS', 'FACULTY', 'EXTERNAL', 'ORGANIZERS'],
    default: 'ALL',
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdByUser: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

export default mongoose.model('Announcement', announcementSchema);
