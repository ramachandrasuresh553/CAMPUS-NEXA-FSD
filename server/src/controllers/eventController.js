import prisma from '../config/db.js';
import { ROLES } from '../config/constants.js';

// @desc    Get all events with rich filtering, search and sorting
// @route   GET /api/events
// @access  Public
export const getEvents = async (req, res, next) => {
  try {
    const {
      search,
      category,
      department,
      eventType,
      isPaid,
      isFree,
      mode,
      festivalName,
      status,
      sort,
      myEvents,
    } = req.query;

    const where = {};

    if (myEvents && req.user) {
      where.organizerId = req.user.id;
    } else {
      where.approvalStatus = 'APPROVED';
    }

    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } },
        { venue: { contains: search } },
        { festivalName: { contains: search } },
      ];
    }

    if (category && category !== 'All') {
      where.category = { contains: category };
    }

    if (department && department !== 'All') {
      where.department = department;
    }

    if (eventType && eventType !== 'All') {
      where.eventType = eventType;
    }

    if (mode && mode !== 'All') {
      where.mode = mode;
    }

    if (festivalName) {
      where.festivalName = { contains: festivalName };
    }

    if (status && status !== 'All') {
      where.status = status;
    }

    if (isPaid !== undefined && isPaid !== 'All') {
      where.isPaid = isPaid === 'true';
    } else if (isFree !== undefined && isFree !== 'All') {
      where.isFree = isFree === 'true';
    }

    let orderBy = [{ startDate: 'asc' }, { eventDate: 'asc' }];
    if (sort === 'popular') {
      orderBy = { currentRegistrations: 'desc' };
    } else if (sort === 'fee') {
      orderBy = { registrationFee: 'asc' };
    } else if (sort === 'newest') {
      orderBy = { createdAt: 'desc' };
    }

    const events = await prisma.event.findMany({
      where,
      orderBy,
      include: {
        organizer: {
          select: {
            id: true,
            name: true,
            email: true,
            gender: true,
            avatarId: true,
          },
        },
      },
    });

    res.json({
      success: true,
      count: events.length,
      data: events,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single event by ID
// @route   GET /api/events/:id
// @access  Public
export const getEventById = async (req, res, next) => {
  try {
    const event = await prisma.event.findUnique({
      where: { id: req.params.id },
      include: {
        organizer: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            gender: true,
            avatarId: true,
          },
        },
      },
    });

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found.',
      });
    }

    res.json({
      success: true,
      data: event,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create new event
// @route   POST /api/events
// @access  Private (Organizer, Faculty, Admin)
export const createEvent = async (req, res, next) => {
  try {
    const {
      title,
      tagline,
      description,
      category,
      department,
      clubId,
      clubName,
      poster,
      bannerUrl,
      eventDate,
      startDate,
      endDate,
      startTime,
      endTime,
      venue,
      mode,
      onlineLink,
      eventType,
      festivalName,
      participationType,
      minTeamSize,
      maxTeamSize,
      maxRegistrations,
      registrationDeadline,
      allowWaitlist,
      eligibility,
      isPaid,
      isFree,
      feeType,
      registrationFee,
      pointsReward,
      hasCertificate,
      prizes,
      rules,
      contactDetails,
      featured,
    } = req.body;

    if (!title || !description || !category || !venue) {
      return res.status(400).json({
        success: false,
        message: 'Title, description, category, and venue are required.',
      });
    }

    const parsedStart = new Date(startDate || eventDate || Date.now());
    const parsedEnd = new Date(endDate || startDate || eventDate || Date.now());
    const parsedDeadline = new Date(registrationDeadline || parsedStart);
    const feeValue = Number(registrationFee || 0);
    const paidFlag = isPaid !== undefined ? Boolean(isPaid) : isFree !== undefined ? !Boolean(isFree) : feeValue > 0;
    const freeFlag = !paidFlag;

    const isAdmin = req.user.role === ROLES.ADMIN;

    const event = await prisma.event.create({
      data: {
        title: title.trim(),
        tagline: tagline || '',
        description,
        category,
        department: department || 'General',
        organizerId: req.user.id,
        organizerName: req.user.name,
        clubId: clubId || null,
        clubName: clubName || '',
        poster: poster || bannerUrl || '',
        bannerUrl: bannerUrl || poster || '',
        eventDate: parsedStart,
        startDate: parsedStart,
        endDate: parsedEnd,
        startTime: startTime || '09:00 AM',
        endTime: endTime || '05:00 PM',
        venue,
        mode: mode || 'OFFLINE',
        onlineLink: onlineLink || '',
        eventType: eventType || 'OPEN_INTERCOLLEGE',
        festivalName: festivalName || '',
        participationType: participationType || 'INDIVIDUAL',
        minTeamSize: Number(minTeamSize || 1),
        maxTeamSize: Number(maxTeamSize || 1),
        maxRegistrations: Number(maxRegistrations || 100),
        registrationDeadline: parsedDeadline,
        allowWaitlist: allowWaitlist !== undefined ? Boolean(allowWaitlist) : true,
        eligibility: eligibility || 'Open to all students',
        isFree: freeFlag,
        isPaid: paidFlag,
        feeType: feeType || (paidFlag ? 'PER_PERSON' : 'FREE'),
        registrationFee: paidFlag ? feeValue : 0,
        pointsReward: Number(pointsReward || 20),
        hasCertificate: hasCertificate !== undefined ? Boolean(hasCertificate) : true,
        prizes: prizes || null,
        approvalStatus: isAdmin ? 'APPROVED' : 'PENDING_APPROVAL',
        approvedById: isAdmin ? req.user.id : null,
        approvalDate: isAdmin ? new Date() : null,
        rules: rules || [],
        contactDetails: contactDetails || null,
        featured: Boolean(featured),
      },
    });

    res.status(201).json({
      success: true,
      message: 'Event created successfully!',
      data: event,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update event
// @route   PUT /api/events/:id
// @access  Private (Organizer of this event or Admin)
export const updateEvent = async (req, res, next) => {
  try {
    const existing = await prisma.event.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Event not found.' });
    }

    if (existing.organizerId !== req.user.id && req.user.role !== ROLES.ADMIN) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this event.' });
    }

    const data = { ...req.body };
    delete data.id;
    delete data.organizerId;

    if (data.startDate) data.startDate = new Date(data.startDate);
    if (data.endDate) data.endDate = new Date(data.endDate);
    if (data.eventDate) data.eventDate = new Date(data.eventDate);
    if (data.registrationDeadline) data.registrationDeadline = new Date(data.registrationDeadline);
    if (data.isPaid !== undefined) data.isFree = !Boolean(data.isPaid);
    if (data.isFree !== undefined && data.isPaid === undefined) data.isPaid = !Boolean(data.isFree);

    const updated = await prisma.event.update({
      where: { id: req.params.id },
      data,
    });

    res.json({ success: true, message: 'Event updated.', data: updated });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete event
// @route   DELETE /api/events/:id
// @access  Private (Organizer of this event or Admin)
export const deleteEvent = async (req, res, next) => {
  try {
    const existing = await prisma.event.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Event not found.' });
    }

    if (existing.organizerId !== req.user.id && req.user.role !== ROLES.ADMIN) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this event.' });
    }

    await prisma.event.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Event removed.' });
  } catch (err) {
    next(err);
  }
};

// @desc    Approve / Reject event
// @route   PUT /api/events/:id/review
// @access  Private (Admin, Faculty Coordinator)
export const reviewEvent = async (req, res, next) => {
  try {
    const { status, rejectionReason } = req.body;
    const existing = await prisma.event.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Event not found.' });
    }

    const updated = await prisma.event.update({
      where: { id: req.params.id },
      data: {
        approvalStatus: status || 'APPROVED',
        approvedById: req.user.id,
        approvalDate: new Date(),
        rejectionReason: rejectionReason || '',
      },
    });

    await prisma.auditLog.create({
      data: {
        userId: req.user.id,
        action: status === 'REJECTED' ? 'REJECT_EVENT' : 'APPROVE_EVENT',
        resourceType: 'EVENT',
        resourceId: updated.id,
        details: { title: updated.title, status: updated.approvalStatus },
      },
    });

    res.json({
      success: true,
      message: `Event proposal marked as ${updated.approvalStatus}.`,
      data: updated,
    });
  } catch (err) {
    next(err);
  }
};
