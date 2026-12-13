import mongoose from 'mongoose';

const eventCategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  description: {
    type: String,
    default: '',
  },
  icon: {
    type: String,
    default: 'Calendar',
  },
  color: {
    type: String,
    default: '#7c3aed',
  },
  isActive: {
    type: Boolean,
    default: true,
  }
});

export default mongoose.model('EventCategory', eventCategorySchema);
