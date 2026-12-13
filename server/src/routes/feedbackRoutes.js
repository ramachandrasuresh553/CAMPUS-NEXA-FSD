import express from 'express';
import { submitFeedback, getEventFeedback } from '../controllers/feedbackController.js';
import { protect, authorize } from '../middleware/auth.js';
import { ROLES } from '../config/constants.js';

const router = express.Router();

router.post('/', protect, submitFeedback);
router.get(
  '/event/:eventId',
  protect,
  authorize(ROLES.ORGANIZER, ROLES.BMSCE_FACULTY, ROLES.FACULTY_COORDINATOR, ROLES.ADMIN),
  getEventFeedback
);

export default router;
