import mongoose from 'mongoose';

const departmentSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
  },
  name: {
    type: String,
    required: true,
  },
  headOfDepartment: {
    type: String,
  },
  email: {
    type: String,
  },
  isActive: {
    type: Boolean,
    default: true,
  }
});

export default mongoose.model('Department', departmentSchema);
