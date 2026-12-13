import prisma from '../config/db.js';
import { POINTS_SYSTEM } from '../config/constants.js';

// @desc    Scan QR Code & mark attendance
// @route   POST /api/attendance/scan
// @access  Private (Organizer, Faculty, Admin)
export const scanAttendance = async (req, res, next) => {
  try {
    const { qrData, eventId } = req.body;
    let token, scannedEventId;

    try {
      const parsed = typeof qrData === 'string' ? JSON.parse(qrData) : qrData;
      token = parsed.token;
      scannedEventId = parsed.eventId;
    } catch (e) {
      return res.status(400).json({
        success: false,
        message: 'Invalid QR Code payload structure.',
      });
    }

    if (eventId && scannedEventId !== eventId) {
      return res.status(400).json({
        success: false,
        message: 'This ticket belongs to a different event!',
      });
    }

    const ticket = await prisma.ticket.findUnique({
      where: { qrToken: token },
      include: {
        event: true,
        user: {
          select: { id: true, name: true, email: true, role: true, gender: true, avatarId: true },
        },
      },
    });

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket verification failed. Invalid or fraudulent QR token.',
      });
    }

    const event = ticket.event;
    if (event.organizerId !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to mark attendance for this event.',
      });
    }

    const existingAttendance = await prisma.attendance.findUnique({
      where: {
        eventId_userId: { eventId: event.id, userId: ticket.user.id },
      },
    });

    if (existingAttendance) {
      return res.status(400).json({
        success: false,
        message: `Attendance already recorded on ${new Date(existingAttendance.scannedAt).toLocaleTimeString()}!`,
        alreadyCheckedIn: true,
        participant: ticket.user,
        timestamp: existingAttendance.scannedAt,
      });
    }

    const attendance = await prisma.attendance.create({
      data: {
        eventId: event.id,
        userId: ticket.user.id,
        ticketId: ticket.id,
        registrationId: ticket.registrationId,
        scannedById: req.user.id,
        verificationMethod: 'QR_SCAN',
        status: 'PRESENT',
      },
    });

    await prisma.ticket.update({
      where: { id: ticket.id },
      data: {
        status: 'CHECKED_IN',
        checkedInAt: new Date(),
        checkedInById: req.user.id,
      },
    });

    const pointsToAward = event.pointsReward || POINTS_SYSTEM.PARTICIPATE_TECHNICAL;
    const studentProfile = await prisma.studentProfile.findUnique({
      where: { userId: ticket.user.id },
    });

    if (studentProfile) {
      const nextPoints = studentProfile.totalPoints + pointsToAward;
      const existingBadges = Array.isArray(studentProfile.badges) ? [...studentProfile.badges] : [];
      if (nextPoints >= 100 && !existingBadges.some((b) => b.id === 'century_club')) {
        existingBadges.push({
          id: 'century_club',
          name: '100 Club Champion',
          icon: 'Award',
        });
      }

      await prisma.studentProfile.update({
        where: { userId: ticket.user.id },
        data: {
          totalPoints: nextPoints,
          streak: (studentProfile.streak || 1) + 1,
          badges: existingBadges,
        },
      });

      await prisma.points.create({
        data: {
          userId: ticket.user.id,
          eventId: event.id,
          points: pointsToAward,
          action: 'ATTEND_EVENT',
          description: `Verified attendance at ${event.title}`,
          balanceAfter: nextPoints,
        },
      });
    }

    await prisma.notification.create({
      data: {
        userId: ticket.user.id,
        title: 'Attendance Confirmed! 🎉',
        message: `Your attendance at "${event.title}" has been verified! You earned +${pointsToAward} Campus Points.`,
        type: 'ATTENDANCE',
        link: '/student/points',
      },
    });

    if (event.hasCertificate) {
      const existingCert = await prisma.certificate.findFirst({
        where: { eventId: event.id, userId: ticket.user.id },
      });
      if (!existingCert) {
        const certId = `BMSCE-CERT-${Date.now().toString().slice(-4)}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
        await prisma.certificate.create({
          data: {
            certificateId: certId,
            eventId: event.id,
            userId: ticket.user.id,
            type: 'PARTICIPATION',
            recipientName: ticket.user.name,
            eventName: event.title,
            signatories: [
              { name: 'Dr. Principal', designation: 'Principal, BMSCE' },
              { name: req.user.name, designation: 'Event Coordinator' },
            ],
            verificationUrl: `/verify-certificate?id=${certId}`,
          },
        });
      }
    }

    await prisma.auditLog.create({
      data: {
        userId: req.user.id,
        action: 'QR_CHECKIN',
        resourceType: 'ATTENDANCE',
        resourceId: attendance.id,
        details: { eventTitle: event.title, participantName: ticket.user.name },
      },
    });

    res.json({
      success: true,
      message: `Attendance marked successfully for ${ticket.user.name}! +${pointsToAward} points awarded.`,
      participant: {
        id: ticket.user.id,
        name: ticket.user.name,
        email: ticket.user.email,
        gender: ticket.user.gender,
        avatarId: ticket.user.avatarId,
      },
      pointsAwarded: pointsToAward,
      scannedAt: attendance.scannedAt,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get attendance list for an event
// @route   GET /api/attendance/event/:eventId
// @access  Private (Organizer, Faculty, Admin)
export const getEventAttendance = async (req, res, next) => {
  try {
    const attendance = await prisma.attendance.findMany({
      where: { eventId: req.params.eventId },
      include: {
        user: {
          select: { id: true, name: true, email: true, phone: true, gender: true, avatarId: true },
        },
        ticket: {
          select: { id: true, ticketCode: true },
        },
        scannedBy: {
          select: { id: true, name: true, email: true },
        },
      },
      orderBy: { scannedAt: 'desc' },
    });

    res.json({
      success: true,
      count: attendance.length,
      data: attendance.map((a) => ({
        ...a,
        ticket: a.ticket ? { ...a.ticket, ticketId: a.ticket.ticketCode } : null,
      })),
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Manual attendance override
// @route   POST /api/attendance/manual
// @access  Private (Organizer, Admin)
export const manualAttendance = async (req, res, next) => {
  try {
    const { eventId, userId, remarks } = req.body;

    const event = await prisma.event.findUnique({ where: { id: eventId } });
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    const ticket = await prisma.ticket.findFirst({ where: { eventId, userId } });
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      return res.status(404).json({ success: false, message: 'Student user not found' });
    }

    const existing = await prisma.attendance.findUnique({
      where: { eventId_userId: { eventId, userId } },
    });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Attendance already recorded for this student.' });
    }

    const attendance = await prisma.attendance.create({
      data: {
        eventId,
        userId,
        ticketId: ticket ? ticket.id : null,
        registrationId: ticket ? ticket.registrationId : null,
        scannedById: req.user.id,
        verificationMethod: 'MANUAL_OVERRIDE',
        status: 'PRESENT',
        remarks: remarks || 'Manual verification by coordinator',
      },
    });

    if (ticket) {
      await prisma.ticket.update({
        where: { id: ticket.id },
        data: {
          status: 'CHECKED_IN',
          checkedInAt: new Date(),
          checkedInById: req.user.id,
        },
      });
    }

    const pointsToAward = event.pointsReward || POINTS_SYSTEM.PARTICIPATE_TECHNICAL;
    const profile = await prisma.studentProfile.findUnique({ where: { userId } });
    if (profile) {
      const nextPoints = profile.totalPoints + pointsToAward;
      await prisma.studentProfile.update({
        where: { userId },
        data: { totalPoints: nextPoints },
      });
      await prisma.points.create({
        data: {
          userId,
          eventId: event.id,
          points: pointsToAward,
          action: 'ATTEND_EVENT',
          description: `Manual verified attendance at ${event.title}`,
          balanceAfter: nextPoints,
        },
      });
    }

    res.json({
      success: true,
      message: `Manual attendance recorded for ${user.name}.`,
      attendance,
    });
  } catch (err) {
    next(err);
  }
};
