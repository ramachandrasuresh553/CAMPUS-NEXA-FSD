import express from 'express';
import {
  getAdminStats,
  getAdminUsers,
  verifyUser,
  createAnnouncement,
  getAnnouncements,
} from '../controllers/adminController.js';
import { protect, authorize } from '../middleware/auth.js';
import { ROLES } from '../config/constants.js';

const router = express.Router();

router.get('/stats', protect, authorize(ROLES.ADMIN), getAdminStats);
router.get('/users', protect, authorize(ROLES.ADMIN), getAdminUsers);
router.put('/users/:id/verify', protect, authorize(ROLES.ADMIN), verifyUser);
router.post('/announcements', protect, authorize(ROLES.ADMIN), createAnnouncement);
router.get('/announcements', getAnnouncements);

export default router;
