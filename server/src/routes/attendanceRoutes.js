import express from 'express';
import {
  scanAttendance,
  getEventAttendance,
  manualAttendance,
} from '../controllers/attendanceController.js';
import { protect, authorize } from '../middleware/auth.js';
import { ROLES } from '../config/constants.js';

const router = express.Router();

router.post(
  '/scan',
  protect,
  authorize(ROLES.ORGANIZER, ROLES.BMSCE_FACULTY, ROLES.FACULTY_COORDINATOR, ROLES.ADMIN),
  scanAttendance
);

router.post(
  '/manual',
  protect,
  authorize(ROLES.ORGANIZER, ROLES.BMSCE_FACULTY, ROLES.FACULTY_COORDINATOR, ROLES.ADMIN),
  manualAttendance
);

router.get(
  '/event/:eventId',
  protect,
  authorize(ROLES.ORGANIZER, ROLES.BMSCE_FACULTY, ROLES.FACULTY_COORDINATOR, ROLES.ADMIN),
  getEventAttendance
);

export default router;
