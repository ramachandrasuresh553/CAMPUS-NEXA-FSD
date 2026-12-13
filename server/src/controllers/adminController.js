import User from '../models/User.js';
import Event from '../models/Event.js';
import Registration from '../models/Registration.js';
import Attendance from '../models/Attendance.js';
import Payment from '../models/Payment.js';
import AuditLog from '../models/AuditLog.js';
import Announcement from '../models/Announcement.js';
import StudentProfile from '../models/StudentProfile.js';
import { ROLES } from '../config/constants.js';

// @desc    Get administrator platform dashboard statistics
// @route   GET /api/admin/stats
// @access  Private (Admin)
export const getAdminStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalStudents = await User.countDocuments({ role: { $in: [ROLES.BMSCE_STUDENT, ROLES.EXTERNAL_STUDENT] } });
    const totalFaculty = await User.countDocuments({ role: { $in: [ROLES.BMSCE_FACULTY, ROLES.FACULTY_COORDINATOR] } });
    const totalOrganizers = await User.countDocuments({ role: ROLES.ORGANIZER });
    
    const totalEvents = await Event.countDocuments();
    const pendingEvents = await Event.countDocuments({ approvalStatus: 'PENDING_APPROVAL' });
    const approvedEvents = await Event.countDocuments({ approvalStatus: 'APPROVED' });
    
    const totalRegistrations = await Registration.countDocuments();
    const totalAttendance = await Attendance.countDocuments();

    const payments = await Payment.find({ status: 'SUCCESS' });
    const totalRevenue = payments.reduce((sum, p) => sum + (p.amount || 0), 0);

    // Recent activity audit logs
    const auditLogs = await AuditLog.find().sort({ timestamp: -1 }).limit(10).populate('user', 'name role email');

    // Department-wise distribution
    const departmentStats = await StudentProfile.aggregate([
      { $group: { _id: '$department', studentCount: { $sum: 1 }, totalPoints: { $sum: '$totalPoints' } } },
      { $sort: { studentCount: -1 } }
    ]);

    res.json({
      success: true,
      data: {
        totalUsers,
        totalStudents,
        totalFaculty,
        totalOrganizers,
        totalEvents,
        pendingEvents,
        approvedEvents,
        totalRegistrations,
        totalAttendance,
        totalRevenue,
        auditLogs,
        departmentStats,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all users with filtering
// @route   GET /api/admin/users
// @access  Private (Admin)
export const getAdminUsers = async (req, res, next) => {
  try {
    const { role, status, search } = req.query;
    let query = {};
    if (role && role !== 'All') query.role = role;
    if (status && status !== 'All') query.verificationStatus = status;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const users = await User.find(query).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update user status / verification
// @route   PUT /api/admin/users/:id/verify
// @access  Private (Admin)
export const verifyUser = async (req, res, next) => {
  try {
    const { status, role } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (status) {
      user.verificationStatus = status;
      user.isVerified = status === 'VERIFIED';
    }
    if (role) {
      user.role = role;
    }
    await user.save();

    await AuditLog.create({
      user: req.user.id,
      action: 'UPDATE_USER_STATUS',
      resourceType: 'USER',
      resourceId: user._id.toString(),
      details: { email: user.email, status, role }
    });

    res.json({
      success: true,
      message: `User ${user.name} status updated to ${status || user.verificationStatus}.`,
      data: user,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Broadcast platform announcement
// @route   POST /api/admin/announcements
// @access  Private (Admin)
export const createAnnouncement = async (req, res, next) => {
  try {
    const { title, content, priority, targetAudience } = req.body;
    const announcement = await Announcement.create({
      title,
      content,
      priority: priority || 'NORMAL',
      targetAudience: targetAudience || 'ALL',
      createdByUser: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: 'Announcement broadcasted successfully.',
      data: announcement,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get active announcements
// @route   GET /api/admin/announcements
// @access  Public
export const getAnnouncements = async (req, res, next) => {
  try {
    const announcements = await Announcement.find({ isActive: true }).sort({ createdAt: -1 });
    res.json({
      success: true,
      count: announcements.length,
      data: announcements,
    });
  } catch (err) {
    next(err);
  }
};
