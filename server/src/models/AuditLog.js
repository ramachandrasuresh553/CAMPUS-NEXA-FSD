import mongoose from 'mongoose';

const auditLogSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  action: {
    type: String,
    required: true, // e.g. 'APPROVE_EVENT', 'REJECT_EVENT', 'VERIFY_USER', 'MANUAL_ATTENDANCE'
  },
  resourceType: {
    type: String,
    required: true, // 'EVENT', 'USER', 'ATTENDANCE', 'CERTIFICATE', 'SETTINGS'
  },
  resourceId: {
    type: String,
  },
  details: {
    type: Object,
  },
  ipAddress: {
    type: String,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  }
});

export default mongoose.model('AuditLog', auditLogSchema);
