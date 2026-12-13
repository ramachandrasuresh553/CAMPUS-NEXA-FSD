import prisma from '../config/db.js';
import { ROLES } from '../config/constants.js';

// @desc    Get administrator platform dashboard statistics
// @route   GET /api/admin/stats
// @access  Private (Admin)
export const getAdminStats = async (req, res, next) => {
  try {
    const [
      totalUsers,
      totalStudents,
      totalFaculty,
      totalOrganizers,
      totalEvents,
      pendingEvents,
      approvedEvents,
      totalRegistrations,
      totalAttendance,
      paymentAgg,
      auditLogs,
      deptGroups,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { role: { in: [ROLES.BMSCE_STUDENT, ROLES.EXTERNAL_STUDENT] } } }),
      prisma.user.count({ where: { role: { in: [ROLES.BMSCE_FACULTY, ROLES.FACULTY_COORDINATOR] } } }),
      prisma.user.count({ where: { role: ROLES.ORGANIZER } }),
      prisma.event.count(),
      prisma.event.count({ where: { approvalStatus: 'PENDING_APPROVAL' } }),
      prisma.event.count({ where: { approvalStatus: 'APPROVED' } }),
      prisma.registration.count(),
      prisma.attendance.count(),
      prisma.payment.aggregate({
        where: { status: 'SUCCESS' },
        _sum: { amount: true },
      }),
      prisma.auditLog.findMany({
        orderBy: { timestamp: 'desc' },
        take: 10,
        include: {
          user: {
            select: { id: true, name: true, role: true, email: true },
          },
        },
      }),
      prisma.studentProfile.groupBy({
        by: ['department'],
        _count: { _all: true },
        _sum: { totalPoints: true },
      }),
    ]);

    const departmentStats = deptGroups
      .map((g) => ({
        id: g.department,
        department: g.department,
        studentCount: g._count._all,
        totalPoints: g._sum.totalPoints || 0,
      }))
      .sort((a, b) => b.studentCount - a.studentCount);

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
        totalRevenue: paymentAgg._sum.amount || 0,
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
    const where = {};
    if (role && role !== 'All') where.role = role;
    if (status && status !== 'All') where.verificationStatus = status;
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { email: { contains: search } },
      ];
    }

    const users = await prisma.user.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        usn: true,
        department: true,
        semester: true,
        collegeName: true,
        gender: true,
        avatarId: true,
        isVerified: true,
        verificationStatus: true,
        createdAt: true,
      },
    });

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
    const existing = await prisma.user.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const updated = await prisma.user.update({
      where: { id: req.params.id },
      data: {
        verificationStatus: status || existing.verificationStatus,
        isVerified: status ? status === 'VERIFIED' : existing.isVerified,
        role: role || existing.role,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        gender: true,
        avatarId: true,
        verificationStatus: true,
        isVerified: true,
      },
    });

    await prisma.auditLog.create({
      data: {
        userId: req.user.id,
        action: 'UPDATE_USER_STATUS',
        resourceType: 'USER',
        resourceId: updated.id,
        details: { email: updated.email, status, role },
      },
    });

    res.json({
      success: true,
      message: `User ${updated.name} status updated to ${updated.verificationStatus}.`,
      data: updated,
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
    const announcement = await prisma.announcement.create({
      data: {
        title,
        content,
        priority: priority || 'NORMAL',
        targetAudience: targetAudience || 'ALL',
        createdByUserId: req.user.id,
      },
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
    const announcements = await prisma.announcement.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' },
    });
    res.json({
      success: true,
      count: announcements.length,
      data: announcements,
    });
  } catch (err) {
    next(err);
  }
};
