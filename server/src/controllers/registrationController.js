import prisma from '../config/db.js';
import { generateTicketQR } from '../utils/generateQR.js';

const formatTicket = (ticket) =>
  ticket ? { ...ticket, ticketId: ticket.ticketCode } : null;

// @desc    Register for an event (Individual or Team)
// @route   POST /api/registrations
// @access  Private (Student, External Student)
export const registerForEvent = async (req, res, next) => {
  try {
    const { eventId, registrationType, teamName, teamCode, customAnswers } = req.body;
    const userId = req.user.id;

    const event = await prisma.event.findUnique({ where: { id: eventId } });
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found.' });
    }

    if (event.registrationDeadline && new Date() > new Date(event.registrationDeadline)) {
      return res.status(400).json({ success: false, message: 'Registration for this event has closed.' });
    }

    if (event.currentRegistrations >= event.maxRegistrations && !event.allowWaitlist) {
      return res.status(400).json({ success: false, message: 'Event registration is full.' });
    }

    const existingReg = await prisma.registration.findUnique({
      where: {
        eventId_userId: { eventId, userId },
      },
    });
    if (existingReg) {
      return res.status(400).json({ success: false, message: 'You have already registered for this event.' });
    }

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
        const team = await prisma.team.findUnique({
          where: {
            eventId_code: { eventId, code: teamCode.toUpperCase() },
          },
        });
        if (!team) {
          return res.status(404).json({ success: false, message: 'Invalid team code.' });
        }
        const members = Array.isArray(team.members) ? team.members : [];
        if (members.length >= event.maxTeamSize) {
          return res.status(400).json({ success: false, message: 'This team is already full.' });
        }
        members.push({ userId, role: 'MEMBER', joinedAt: new Date().toISOString() });
        await prisma.team.update({
          where: { id: team.id },
          data: { members },
        });
        teamId = team.id;
      } else if (teamName) {
        const generatedCode = 'BMS-' + Math.random().toString(36).substring(2, 7).toUpperCase();
        const newTeam = await prisma.team.create({
          data: {
            eventId,
            name: teamName,
            code: generatedCode,
            leaderId: userId,
            members: [{ userId, role: 'LEADER', joinedAt: new Date().toISOString() }],
          },
        });
        teamId = newTeam.id;
        isLeader = true;
      }
    }

    const regNum = `REG-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;
    const isWaitlisted = event.currentRegistrations >= event.maxRegistrations;
    const paidRequired = event.isPaid || !event.isFree;
    const status = isWaitlisted ? 'WAITLISTED' : paidRequired ? 'PENDING_PAYMENT' : 'CONFIRMED';
    const paymentStatus = paidRequired ? 'PENDING' : 'NOT_REQUIRED';

    const registration = await prisma.$transaction(async (tx) => {
      const createdReg = await tx.registration.create({
        data: {
          eventId,
          userId,
          registrationNumber: regNum,
          registrationType: registrationType || 'INDIVIDUAL',
          teamId,
          isTeamLeader: isLeader,
          status,
          paymentStatus,
          amountPaid: paidRequired ? event.registrationFee : 0,
          customAnswers: customAnswers || [],
        },
      });

      await tx.event.update({
        where: { id: eventId },
        data: { currentRegistrations: { increment: 1 } },
      });

      return createdReg;
    });

    let ticket = null;
    if (!paidRequired && status === 'CONFIRMED') {
      const ticketCode = `TKT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
      const { token: qrToken, qrDataUrl } = await generateTicketQR(regNum, eventId, userId);

      const createdTicket = await prisma.ticket.create({
        data: {
          ticketCode,
          eventId,
          userId,
          registrationId: registration.id,
          qrToken,
          qrCodeDataUrl: qrDataUrl,
          status: 'ACTIVE',
        },
        include: {
          event: true,
          user: {
            select: { id: true, name: true, email: true, gender: true, avatarId: true },
          },
        },
      });
      ticket = formatTicket(createdTicket);

      await prisma.notification.create({
        data: {
          userId,
          title: 'Registration Confirmed!',
          message: `You have successfully registered for ${event.title}. Your digital ticket is ready.`,
          type: 'REGISTRATION',
          link: '/student/tickets',
        },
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
    const registrations = await prisma.registration.findMany({
      where: { userId: req.user.id },
      include: {
        event: true,
        team: true,
      },
      orderBy: { registeredAt: 'desc' },
    });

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
    const registrations = await prisma.registration.findMany({
      where: { eventId: req.params.eventId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            role: true,
            gender: true,
            avatarId: true,
          },
        },
        team: true,
      },
      orderBy: { registeredAt: 'desc' },
    });

    res.json({
      success: true,
      count: registrations.length,
      data: registrations,
    });
  } catch (err) {
    next(err);
  }
};
