import express from 'express';
import { getMyNotifications, markNotificationsRead } from '../controllers/notificationController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getMyNotifications);
router.put('/mark-read', protect, markNotificationsRead);

export default router;
