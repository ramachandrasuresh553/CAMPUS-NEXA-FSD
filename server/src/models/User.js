import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { ROLES, GENDERS, VALID_AVATAR_IDS } from '../config/constants.js';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide full name'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Please provide email'],
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: [true, 'Please provide password'],
    minlength: 6,
    select: false,
  },
  role: {
    type: String,
    enum: Object.values(ROLES),
    default: ROLES.BMSCE_STUDENT,
  },
  phone: {
    type: String,
    trim: true,
  },
  gender: {
    type: String,
    enum: Object.values(GENDERS),
    default: GENDERS.MALE,
  },
  avatarId: {
    type: String,
    enum: VALID_AVATAR_IDS,
    default: 'male-1',
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  verificationStatus: {
    type: String,
    enum: ['PENDING', 'VERIFIED', 'REJECTED'],
    default: 'PENDING',
  },
  collegeIdProof: {
    type: String, // URL/path for external college ID card upload
    default: '',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model('User', userSchema);
