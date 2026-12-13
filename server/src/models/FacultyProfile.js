import mongoose from 'mongoose';

const facultyProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  facultyId: {
    type: String,
    unique: true,
    trim: true,
    sparse: true,
  },
  department: {
    type: String,
    required: true,
  },
  designation: {
    type: String,
    default: 'Assistant Professor',
  },
  specialization: [String],
  isCoordinator: {
    type: Boolean,
    default: false,
  },
  assignedEvents: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

export default mongoose.model('FacultyProfile', facultyProfileSchema);
