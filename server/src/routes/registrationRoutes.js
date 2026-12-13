import express from 'express';
import {
  registerForEvent,
  getMyRegistrations,
  getEventRegistrations,
} from '../controllers/registrationController.js';
import { protect, authorize } from '../middleware/auth.js';
import { ROLES } from '../config/constants.js';

const router = express.Router();

router.post('/', protect, registerForEvent);
router.get('/my', protect, getMyRegistrations);
router.get(
  '/event/:eventId',
  protect,
  authorize(ROLES.ORGANIZER, ROLES.BMSCE_FACULTY, ROLES.FACULTY_COORDINATOR, ROLES.ADMIN),
  getEventRegistrations
);

export default router;
