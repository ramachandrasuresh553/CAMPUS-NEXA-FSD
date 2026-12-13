import Attendance from '../models/Attendance.js';
import Ticket from '../models/Ticket.js';
import Event from '../models/Event.js';
import Registration from '../models/Registration.js';
import User from '../models/User.js';
import StudentProfile from '../models/StudentProfile.js';
import PointsTransaction from '../models/PointsTransaction.js';
import Notification from '../models/Notification.js';
import Certificate from '../models/Certificate.js';
import AuditLog from '../models/AuditLog.js';
import { POINTS_SYSTEM } from '../config/constants.js';

// @desc    Scan QR Code & mark attendance
// @route   POST /api/attendance/scan
// @access  Private (Organizer, Faculty, Admin)
export const scanAttendance = async (req, res, next) => {
  try {
    const { qrData, eventId } = req.body;
    let regId, token, scannedEventId;

    try {
      const parsed = typeof qrData === 'string' ? JSON.parse(qrData) : qrData;
      regId = parsed.regId;
      token = parsed.token;
      scannedEventId = parsed.eventId;
    } catch (e) {
      return res.status(400).json({
        success: false,
        message: 'Invalid QR Code payload structure.',
      });
    }

    // Verify event matches if scanner is locked to a specific event
    if (eventId && scannedEventId !== eventId) {
      return res.status(400).json({
        success: false,
        message: 'This ticket belongs to a different event!',
      });
    }

    // Find ticket matching registration and token
    const ticket = await Ticket.findOne({ qrToken: token })
      .populate('event')
      .populate('user', 'name email role gender avatarId');

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket verification failed. Invalid or fraudulent QR token.',
      });
    }

    // Check if event organizer or admin is authorized to scan
    const event = ticket.event;
    if (event.organizer.toString() !== req.user.id && req.user.role !== 'ADMIN') {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to mark attendance for this event.',
      });
    }

    // Check if already checked in
    const existingAttendance = await Attendance.findOne({
      event: event._id,
      user: ticket.user._id,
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

    // Mark attendance
    const attendance = await Attendance.create({
      event: event._id,
      user: ticket.user._id,
      ticket: ticket._id,
      registration: ticket.registration,
      scannedBy: req.user.id,
      verificationMethod: 'QR_SCAN',
      status: 'PRESENT',
    });

    // Update ticket status
    ticket.status = 'CHECKED_IN';
    ticket.checkedInAt = new Date();
    ticket.checkedInBy = req.user.id;
    await ticket.save();

    // Award Engagement Points to student
    const pointsToAward = event.pointsReward || POINTS_SYSTEM.PARTICIPATE_TECHNICAL;
    const studentProfile = await StudentProfile.findOne({ user: ticket.user._id });
    
    if (studentProfile) {
      studentProfile.totalPoints += pointsToAward;
      studentProfile.streak = (studentProfile.streak || 1) + 1;
      
      // Award special badge if eligible
      if (studentProfile.totalPoints >= 100 && !studentProfile.badges.some(b => b.id === 'century_club')) {
        studentProfile.badges.push({
          id: 'century_club',
          name: '100 Club Champion',
          icon: 'Award',
        });
      }
      await studentProfile.save();

      await PointsTransaction.create({
        user: ticket.user._id,
        points: pointsToAward,
        action: 'ATTEND_EVENT',
        description: `Verified attendance at ${event.title}`,
        event: event._id,
        balanceAfter: studentProfile.totalPoints,
      });
    }

    // Push notification to student
    await Notification.create({
      user: ticket.user._id,
      title: 'Attendance Confirmed! 🎉',
      message: `Your attendance at "${event.title}" has been verified! You earned +${pointsToAward} Campus Points.`,
      type: 'ATTENDANCE',
      link: '/student/points',
    });

    // Check if certificate can be auto-generated
    if (event.hasCertificate) {
      const existingCert = await Certificate.findOne({ event: event._id, user: ticket.user._id });
      if (!existingCert) {
        const certId = `BMSCE-CERT-${Date.now().toString().slice(-4)}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
        await Certificate.create({
          certificateId: certId,
          event: event._id,
          user: ticket.user._id,
          type: 'PARTICIPATION',
          recipientName: ticket.user.name,
          eventName: event.title,
          signatories: [
            { name: 'Dr. Principal', designation: 'Principal, BMSCE' },
            { name: req.user.name, designation: 'Event Coordinator' }
          ],
          verificationUrl: `/verify-certificate?id=${certId}`
        });
      }
    }

    // Audit log
    await AuditLog.create({
      user: req.user.id,
      action: 'QR_CHECKIN',
      resourceType: 'ATTENDANCE',
      resourceId: attendance._id.toString(),
      details: { eventTitle: event.title, participantName: ticket.user.name }
    });

    res.json({
      success: true,
      message: `Attendance marked successfully for ${ticket.user.name}! +${pointsToAward} points awarded.`,
      participant: {
        id: ticket.user._id,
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
    const attendance = await Attendance.find({ event: req.params.eventId })
      .populate('user', 'name email phone gender avatarId')
      .populate('ticket', 'ticketId')
      .populate('scannedBy', 'name email')
      .sort({ scannedAt: -1 });

    res.json({
      success: true,
      count: attendance.length,
      data: attendance,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Manual attendance override (e.g., student phone out of battery)
// @route   POST /api/attendance/manual
// @access  Private (Organizer, Admin)
export const manualAttendance = async (req, res, next) => {
  try {
    const { eventId, userId, remarks } = req.body;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    const ticket = await Ticket.findOne({ event: eventId, user: userId });
    const user = await User.findById(userId);

    const existing = await Attendance.findOne({ event: eventId, user: userId });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Attendance already recorded for this student.' });
    }

    const attendance = await Attendance.create({
      event: eventId,
      user: userId,
      ticket: ticket ? ticket._id : undefined,
      scannedBy: req.user.id,
      verificationMethod: 'MANUAL_OVERRIDE',
      status: 'PRESENT',
      remarks: remarks || 'Manual verification by coordinator',
    });

    if (ticket) {
      ticket.status = 'CHECKED_IN';
      ticket.checkedInAt = new Date();
      ticket.checkedInBy = req.user.id;
      await ticket.save();
    }

    // Award Points
    const pointsToAward = event.pointsReward || POINTS_SYSTEM.PARTICIPATE_TECHNICAL;
    const profile = await StudentProfile.findOne({ user: userId });
    if (profile) {
      profile.totalPoints += pointsToAward;
      await profile.save();
      await PointsTransaction.create({
        user: userId,
        points: pointsToAward,
        action: 'ATTEND_EVENT',
        description: `Manual verified attendance at ${event.title}`,
        event: event._id,
        balanceAfter: profile.totalPoints,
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
