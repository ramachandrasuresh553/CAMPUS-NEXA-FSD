import Ticket from '../models/Ticket.js';
import Event from '../models/Event.js';
import Registration from '../models/Registration.js';

// @desc    Get current user's digital tickets
// @route   GET /api/tickets/my
// @access  Private
export const getMyTickets = async (req, res, next) => {
  try {
    const tickets = await Ticket.find({ user: req.user.id })
      .populate('event')
      .populate('registration')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: tickets.length,
      data: tickets,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get ticket by ID
// @route   GET /api/tickets/:id
// @access  Private
export const getTicketById = async (req, res, next) => {
  try {
    const ticket = await Ticket.findById(req.params.id)
      .populate('event')
      .populate('registration')
      .populate('user', 'name email phone gender avatarId');

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found.',
      });
    }

    // Only ticket owner, organizer of the event, or admin can view
    if (
      ticket.user._id.toString() !== req.user.id &&
      ticket.event.organizer.toString() !== req.user.id &&
      req.user.role !== 'ADMIN'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this ticket.',
      });
    }

    res.json({
      success: true,
      data: ticket,
    });
  } catch (err) {
    next(err);
  }
};
