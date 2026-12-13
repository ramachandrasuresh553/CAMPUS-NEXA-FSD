import express from 'express';
import {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  reviewEvent,
} from '../controllers/eventController.js';
import { protect, authorize } from '../middleware/auth.js';
import { ROLES } from '../config/constants.js';

const router = express.Router();

router.get('/', getEvents);
router.get('/:id', getEventById);
router.post(
  '/',
  protect,
  authorize(ROLES.ORGANIZER, ROLES.BMSCE_FACULTY, ROLES.FACULTY_COORDINATOR, ROLES.ADMIN),
  createEvent
);
router.put('/:id', protect, updateEvent);
router.delete('/:id', protect, deleteEvent);
router.put(
  '/:id/review',
  protect,
  authorize(ROLES.FACULTY_COORDINATOR, ROLES.ADMIN),
  reviewEvent
);

export default router;
