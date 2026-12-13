import Feedback from '../models/Feedback.js';
import PointsTransaction from '../models/PointsTransaction.js';
import StudentProfile from '../models/StudentProfile.js';
import Notification from '../models/Notification.js';
import Event from '../models/Event.js';
import { POINTS_SYSTEM } from '../config/constants.js';

// @desc    Submit event feedback
// @route   POST /api/feedback
// @access  Private
export const submitFeedback = async (req, res, next) => {
  try {
    const { eventId, rating, organizationRating, contentRating, comments, suggestions } = req.body;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found.' });
    }

    const existing = await Feedback.findOne({ event: eventId, user: req.user.id });
    if (existing) {
      return res.status(400).json({ success: false, message: 'You have already submitted feedback for this event.' });
    }

    const feedback = await Feedback.create({
      event: eventId,
      user: req.user.id,
      rating,
      organizationRating,
      contentRating,
      comments,
      suggestions,
    });

    // Award +5 points for feedback!
    const pointsAwarded = POINTS_SYSTEM.COMPLETE_FEEDBACK;
    const profile = await StudentProfile.findOne({ user: req.user.id });
    if (profile) {
      profile.totalPoints += pointsAwarded;
      await profile.save();

      await PointsTransaction.create({
        user: req.user.id,
        points: pointsAwarded,
        action: 'FEEDBACK_SUBMISSION',
        description: `Completed review for ${event.title}`,
        event: event._id,
        balanceAfter: profile.totalPoints,
      });

      await Notification.create({
        user: req.user.id,
        title: 'Feedback Recorded! (+5 Points)',
        message: `Thank you for reviewing "${event.title}". You earned +5 points.`,
        type: 'POINTS',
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
    const feedbackList = await Feedback.find({ event: req.params.eventId })
      .populate('user', 'name gender avatarId')
      .sort({ submittedAt: -1 });

    const avgRating = feedbackList.length > 0 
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
