import prisma from '../config/db.js';

const formatTicket = (ticket) => ({
  ...ticket,
  ticketId: ticket.ticketCode,
});

// @desc    Get current user's digital tickets
// @route   GET /api/tickets/my
// @access  Private
export const getMyTickets = async (req, res, next) => {
  try {
    const tickets = await prisma.ticket.findMany({
      where: { userId: req.user.id },
      include: {
        event: true,
        registration: true,
        user: {
          select: { id: true, name: true, email: true, gender: true, avatarId: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({
      success: true,
      count: tickets.length,
      data: tickets.map(formatTicket),
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get ticket by ID or ticketCode
// @route   GET /api/tickets/:id
// @access  Private
export const getTicketById = async (req, res, next) => {
  try {
    const ticket = await prisma.ticket.findFirst({
      where: {
        OR: [{ id: req.params.id }, { ticketCode: req.params.id }],
      },
      include: {
        event: true,
        registration: true,
        user: {
          select: { id: true, name: true, email: true, phone: true, gender: true, avatarId: true },
        },
      },
    });

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found.',
      });
    }

    if (
      ticket.userId !== req.user.id &&
      ticket.event.organizerId !== req.user.id &&
      req.user.role !== 'ADMIN'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this ticket.',
      });
    }

    res.json({
      success: true,
      data: formatTicket(ticket),
    });
  } catch (err) {
    next(err);
  }
};
