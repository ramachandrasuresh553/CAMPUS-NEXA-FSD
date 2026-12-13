import Registration from '../models/Registration.js';
import Event from '../models/Event.js';
import Ticket from '../models/Ticket.js';
import Team from '../models/Team.js';
import PointsTransaction from '../models/PointsTransaction.js';
import StudentProfile from '../models/StudentProfile.js';
import Notification from '../models/Notification.js';
import { generateTicketQR } from '../utils/generateQR.js';
import { POINTS_SYSTEM } from '../config/constants.js';

// @desc    Register for an event (Individual or Team)
// @route   POST /api/registrations
// @access  Private (Student, External Student)
export const registerForEvent = async (req, res, next) => {
  try {
    const { eventId, registrationType, teamName, teamCode, customAnswers } = req.body;
    const userId = req.user.id;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found.' });
    }

    // Check registration deadline
    if (new Date() > new Date(event.registrationDeadline)) {
      return res.status(400).json({ success: false, message: 'Registration for this event has closed.' });
    }

    // Check event capacity
    if (event.currentRegistrations >= event.maxRegistrations && !event.allowWaitlist) {
      return res.status(400).json({ success: false, message: 'Event registration is full.' });
    }

    // Check if user is already registered
    const existingReg = await Registration.findOne({ event: eventId, user: userId });
    if (existingReg) {
      return res.status(400).json({ success: false, message: 'You have already registered for this event.' });
    }

    // Check eligibility: if INTERNAL, external students cannot register
    if (event.eventType === 'INTERNAL' && req.user.role === 'EXTERNAL_STUDENT') {
      return res.status(403).json({
        success: false,
        message: 'This event is restricted to BMSCE internal students only.',
      });
    }

    let teamId = null;
    let isLeader = false;

    if (registrationType === 'TEAM') {
      if (teamCode) {
        // Joining existing team
        const team = await Team.findOne({ event: eventId, code: teamCode.toUpperCase() });
        if (!team) {
          return res.status(404).json({ success: false, message: 'Invalid team code.' });
        }
        if (team.members.length >= event.maxTeamSize) {
          return res.status(400).json({ success: false, message: 'This team is already full.' });
        }
        team.members.push({ user: userId, role: 'MEMBER' });
        await team.save();
        teamId = team._id;
      } else if (teamName) {
        // Creating new team
        const generatedCode = 'BMS-' + Math.random().toString(36).substring(2, 7).toUpperCase();
        const newTeam = await Team.create({
          event: eventId,
          name: teamName,
          code: generatedCode,
          leader: userId,
          members: [{ user: userId, role: 'LEADER' }],
        });
        teamId = newTeam._id;
        isLeader = true;
      }
    }

    // Generate Registration Number
    const regNum = `REG-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

    const isWaitlisted = event.currentRegistrations >= event.maxRegistrations;
    const status = isWaitlisted ? 'WAITLISTED' : (event.isPaid ? 'PENDING_PAYMENT' : 'CONFIRMED');
    const paymentStatus = event.isPaid ? 'PENDING' : 'NOT_REQUIRED';

    const registration = await Registration.create({
      event: eventId,
      user: userId,
      registrationNumber: regNum,
      registrationType: registrationType || 'INDIVIDUAL',
      team: teamId,
      isTeamLeader: isLeader,
      status,
      paymentStatus,
      amountPaid: event.isPaid ? event.registrationFee : 0,
      customAnswers: customAnswers || [],
    });

    // Update event registration count
    event.currentRegistrations += 1;
    await event.save({ validateBeforeSave: false });

    let ticket = null;
    // If free event, generate digital ticket with QR code immediately
    if (!event.isPaid && status === 'CONFIRMED') {
      const ticketId = `TKT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
      const { token: qrToken, qrDataUrl } = await generateTicketQR(regNum, eventId, userId);

      ticket = await Ticket.create({
        ticketId,
        event: eventId,
        user: userId,
        registration: registration._id,
        qrToken,
        qrCodeDataUrl: qrDataUrl,
        status: 'ACTIVE',
      });

      // Notify user
      await Notification.create({
        user: userId,
        title: 'Registration Confirmed!',
        message: `You have successfully registered for ${event.title}. Your digital ticket is ready.`,
        type: 'REGISTRATION',
        link: '/student/tickets',
      });
    }

    res.status(201).json({
      success: true,
      message: status === 'CONFIRMED' ? 'Registration confirmed!' : 'Registration submitted, please complete payment.',
      registration,
      ticket,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get current user's registrations
// @route   GET /api/registrations/my
// @access  Private
export const getMyRegistrations = async (req, res, next) => {
  try {
    const registrations = await Registration.find({ user: req.user.id })
      .populate('event')
      .populate('team')
      .sort({ registeredAt: -1 });

    res.json({
      success: true,
      count: registrations.length,
      data: registrations,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all participants for a specific event
// @route   GET /api/registrations/event/:eventId
// @access  Private (Organizer, Faculty, Admin)
export const getEventRegistrations = async (req, res, next) => {
  try {
    const registrations = await Registration.find({ event: req.params.eventId })
      .populate('user', 'name email phone role gender avatarId')
      .populate('team')
      .sort({ registeredAt: -1 });

    res.json({
      success: true,
      count: registrations.length,
      data: registrations,
    });
  } catch (err) {
    next(err);
  }
};
