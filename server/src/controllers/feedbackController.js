import prisma from '../config/db.js';
import { POINTS_SYSTEM } from '../config/constants.js';

// @desc    Submit event feedback
// @route   POST /api/feedback
// @access  Private
export const submitFeedback = async (req, res, next) => {
  try {
    const { eventId, rating, organizationRating, contentRating, comments, suggestions } = req.body;

    const event = await prisma.event.findUnique({ where: { id: eventId } });
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found.' });
    }

    const existing = await prisma.feedback.findUnique({
      where: { eventId_userId: { eventId, userId: req.user.id } },
    });
    if (existing) {
      return res.status(400).json({ success: false, message: 'You have already submitted feedback for this event.' });
    }

    const feedback = await prisma.feedback.create({
      data: {
        eventId,
        userId: req.user.id,
        rating: Number(rating),
        organizationRating: Number(organizationRating || 5),
        contentRating: Number(contentRating || 5),
        comments: comments || '',
        suggestions: suggestions || '',
      },
    });

    const pointsAwarded = POINTS_SYSTEM.COMPLETE_FEEDBACK;
    const profile = await prisma.studentProfile.findUnique({
      where: { userId: req.user.id },
    });

    if (profile) {
      const updatedProfile = await prisma.studentProfile.update({
        where: { userId: req.user.id },
        data: { totalPoints: { increment: pointsAwarded } },
      });

      await prisma.points.create({
        data: {
          userId: req.user.id,
          eventId: event.id,
          points: pointsAwarded,
          action: 'FEEDBACK_SUBMISSION',
          description: `Completed review for ${event.title}`,
          balanceAfter: updatedProfile.totalPoints,
        },
      });

      await prisma.notification.create({
        data: {
          userId: req.user.id,
          title: 'Feedback Recorded! (+5 Points)',
          message: `Thank you for reviewing "${event.title}". You earned +5 points.`,
          type: 'POINTS',
        },
      });
    }

    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully! +5 engagement points awarded.',
      feedback,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get feedback for an event
// @route   GET /api/feedback/event/:eventId
// @access  Private (Organizer, Admin)
export const getEventFeedback = async (req, res, next) => {
  try {
    const feedbackList = await prisma.feedback.findMany({
      where: { eventId: req.params.eventId },
      include: {
        user: {
          select: { id: true, name: true, gender: true, avatarId: true },
        },
      },
      orderBy: { submittedAt: 'desc' },
    });

    const avgRating =
      feedbackList.length > 0
        ? (feedbackList.reduce((acc, f) => acc + f.rating, 0) / feedbackList.length).toFixed(1)
        : 5.0;

    res.json({
      success: true,
      count: feedbackList.length,
      averageRating: Number(avgRating),
      data: feedbackList,
    });
  } catch (err) {
    next(err);
  }
};
