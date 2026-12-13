import express from 'express';
import { getMyPointsSummary, getLeaderboard } from '../controllers/pointsController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/my', protect, getMyPointsSummary);
router.get('/leaderboard', getLeaderboard);

export default router;
